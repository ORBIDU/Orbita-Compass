import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth';
import { generateQuestions, getBlueprintTaxonomy } from '../services/aiQuestionService';
import { drawPracticeQuestions, soalLayak } from '../services/practiceDrawService';

export const getUniversities = async (req: Request, res: Response) => {
  try {
    const { city, type, page = 1, limit = 30 } = req.query;
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 30));
    const skip = (pageNum - 1) * limitNum;

    const where: any = {};
    if (city) where.city = { contains: String(city), mode: 'insensitive' };
    if (type) where.type = String(type);

    const [universities, totalCount] = await Promise.all([
      prisma.university.findMany({
        where,
        include: { majors: true },
        orderBy: { name: 'asc' },
        skip,
        take: limitNum
      }),
      prisma.university.count({ where })
    ]);

    const totalPages = Math.ceil(totalCount / limitNum);

    return res.json({
      universities,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalCount,
        totalPages,
        hasMore: pageNum < totalPages
      }
    });
  } catch (error) {
    console.error('getUniversities error:', error);
    return res.status(500).json({ error: 'Failed to fetch universities' });
  }
};

export const getMajors = async (req: Request, res: Response) => {
  try {
    const { category, search, page = 1, limit = 25 } = req.query;
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 25));
    const skip = (pageNum - 1) * limitNum;

    const where: any = {};
    if (category) where.category = String(category);
    if (search) where.name = { contains: String(search), mode: 'insensitive' };

    const [majors, totalCount] = await Promise.all([
      prisma.major.findMany({
        where,
        include: { university: true },
        orderBy: { name: 'asc' },
        skip,
        take: limitNum
      }),
      prisma.major.count({ where })
    ]);

    const totalPages = Math.ceil(totalCount / limitNum);

    return res.json({
      majors,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalCount,
        totalPages,
        hasMore: pageNum < totalPages
      }
    });
  } catch (error) {
    console.error('getMajors error:', error);
    return res.status(500).json({ error: 'Failed to fetch majors' });
  }
};

export const getRationalization = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id },
      include: { academicRecords: true, achievements: true, targetPtn: true, targetMajor: true }
    });

    if (!profile || profile.academicRecords.length === 0) {
      return res.status(400).json({ error: 'Incomplete academic records for rationalization' });
    }

    const avgScore = profile.academicRecords.reduce((acc: number, curr: any) => acc + curr.score, 0) / profile.academicRecords.length;
    const achievementBonus = profile.achievements.length * 2.5;
    const totalSNBPScore = Math.min(100, Math.round((avgScore * 0.85 + achievementBonus) * 10) / 10);

    let chanceCategory = 'Tinggi';
    if (totalSNBPScore < 75) chanceCategory = 'Sedang';
    if (totalSNBPScore < 65) chanceCategory = 'Tantangan';

    return res.json({
      averageScore: Math.round(avgScore * 100) / 100,
      achievementBonus,
      totalSNBPScore,
      chanceCategory,
      targetPtn: profile.targetPtn?.name || 'Universitas Indonesia (UI)',
      targetMajor: profile.targetMajor?.name || 'Ilmu Komputer / Teknik Informatika',
      advice: `Peluang Anda masuk di jalur SNBP dikategori ${chanceCategory}. Nilai rata-rata ${Math.round(avgScore * 10) / 10} didukung ${profile.achievements.length} sertifikat prestasi.`
    });
  } catch (error) {
    console.error('getRationalization error:', error);
    return res.status(500).json({ error: 'Failed to calculate SNBP rationalization' });
  }
};

export const getQuestionBlueprints = async (req: Request, res: Response) => {
  try {
    const taxonomy = getBlueprintTaxonomy();
    return res.json({
      success: true,
      totalSubtests: taxonomy.length,
      blueprints: taxonomy
    });
  } catch (error) {
    console.error('getQuestionBlueprints error:', error);
    return res.status(500).json({ error: 'Failed to retrieve question blueprints' });
  }
};

export const generateAIQuestions = async (req: Request, res: Response) => {
  try {
    const { category = 'snbt', subtest, topic, count = 5, difficulty = 'medium', saveToBank = false } = req.body;
    const result = await generateQuestions({
      category: String(category),
      subtest: subtest ? String(subtest) : undefined,
      topic: topic ? String(topic) : undefined,
      count: Number(count),
      difficulty: difficulty as 'easy' | 'medium' | 'hard',
      saveToBank: Boolean(saveToBank)
    });

    return res.json(result);
  } catch (error) {
    console.error('generateAIQuestions error:', error);
    return res.status(500).json({ error: 'Failed to generate questions with AI' });
  }
};

export const getPracticeQuestions = async (req: Request, res: Response) => {
  try {
    const { category, campus, subtest, limit = 10 } = req.query;
    const catLower = String(category || 'snbt').toLowerCase();
    const campusStr = campus ? String(campus).trim() : null;
    const subtestStr = subtest ? String(subtest).trim() : null;
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 10));

    const whereCondition: any = {};
    if (catLower === 'snbt' || catLower === 'utbk') {
      whereCondition.category = { in: ['snbt', 'utbk'] };
    } else {
      whereCondition.category = catLower;
    }

    if (catLower === 'mandiri' && campusStr) {
      whereCondition.subtest = { contains: campusStr, mode: 'insensitive' };
    } else if (subtestStr) {
      whereCondition.subtest = { contains: subtestStr, mode: 'insensitive' };
    }

    // Diacak dan disaring soalLayak() supaya soal PDF rusak tidak ikut keluar.
    const candidates = await prisma.questionBank.findMany({
      where: whereCondition,
      select: { id: true, question: true, optionsJson: true }
    });
    const ids = candidates
      .filter((q) => soalLayak(q.question, q.optionsJson))
      .map((q) => q.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, limitNum);
    let dbQuestions = await prisma.questionBank.findMany({ where: { id: { in: ids } } });

    // Fallback if specific subtest or category not yet in DB
    if (dbQuestions.length === 0) {
      const fallback = await prisma.questionBank.findMany({
        where: { category: { in: ['snbt', 'utbk'] } },
        take: limitNum * 2
      });
      dbQuestions = fallback.filter((q) => soalLayak(q.question, q.optionsJson)).slice(0, limitNum);
    }

    // Questions returned WITHOUT answerIndex and explanation (Contract 1.5)
    const formattedQuestions = dbQuestions.map(q => ({
      id: q.id,
      category: q.category,
      subtest: q.subtest,
      topic: q.topic || undefined,
      question: q.question,
      options: typeof q.optionsJson === 'string' ? JSON.parse(q.optionsJson) : q.optionsJson,
      difficultyWeight: q.difficultyWeight
    }));

    return res.json({
      category: catLower,
      subtest: subtestStr || 'Semua Subtes',
      campus: campusStr || 'Semua Kampus',
      total: formattedQuestions.length,
      questions: formattedQuestions
    });
  } catch (error) {
    console.error('getPracticeQuestions error:', error);
    return res.status(500).json({ error: 'Failed to fetch practice questions' });
  }
};

export const submitPracticeAnswers = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { type, userAnswers } = req.body;

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id }
    });

    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const testType = String(type || 'UTBK').toUpperCase();
    const isSkd = testType === 'SKD';
    const maxScore = isSkd ? 550 : 1000;

    // Fetch questions from DB to evaluate server-side
    const answersObj = typeof userAnswers === 'object' && userAnswers !== null ? userAnswers : {};
    const questionIds = Object.keys(answersObj);

    let correctCount = 0;
    let validQuestionCount = 0;
    const reviewItems: any[] = [];

    if (questionIds.length > 0) {
      const questions = await prisma.questionBank.findMany({
        where: { id: { in: questionIds } }
      });
      validQuestionCount = questions.length;

      for (const q of questions) {
        const raw = answersObj[q.id];
        // null/undefined/bukan angka = tidak dijawab (sebelumnya null terbaca 0 dan bisa dihitung benar).
        const chosen = raw === null || raw === undefined || raw === '' || !Number.isInteger(Number(raw)) ? undefined : Number(raw);
        const isCorrect = chosen !== undefined && chosen === q.answerIndex;
        if (isCorrect) correctCount++;

        reviewItems.push({
          questionId: q.id,
          subtest: q.subtest,
          topic: q.topic || undefined,
          chosenIndex: chosen !== undefined ? chosen : null,
          answerIndex: q.answerIndex,
          isCorrect,
          explanation: q.explanation || `Jawaban benar: pilihan ke-${q.answerIndex + 1}.`
        });
      }
    }

    const totalQuestions = validQuestionCount;
    const calculatedScore = totalQuestions > 0 ? Math.min(maxScore, Math.round((correctCount / totalQuestions) * maxScore)) : 0;

    const session = await prisma.tryoutSession.create({
      data: {
        profileId: profile.id,
        type: testType,
        totalScore: calculatedScore,
        answersJson: JSON.stringify(userAnswers || {})
      }
    });

    return res.status(201).json({
      message: 'Tryout submitted and score calculated successfully',
      result: {
        sessionId: session.id,
        totalScore: calculatedScore,
        maxScore,
        correctCount,
        totalQuestions,
        answers: reviewItems
      }
    });
  } catch (error) {
    console.error('submitPracticeAnswers error:', error);
    return res.status(500).json({ error: 'Failed to process tryout submission' });
  }
};


/**
 * POST /ptn/practice/start (login): soal latihan acak yang belum pernah dikerjakan siswa,
 * ditambah soal baru dari AI kalau stok habis. Tanpa kunci jawaban.
 * Body: { category: "snbt"|"tka"|"skd", subtest: string, count?: number }
 */
export const startPracticeSession = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { category, subtest, count = 5 } = req.body || {};
    if (!category || !subtest) return res.status(400).json({ error: 'category dan subtest wajib diisi' });

    const profile = await prisma.studentProfile.findUnique({ where: { userId: req.user.id }, select: { id: true } });
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const result = await drawPracticeQuestions({
      profileId: profile.id,
      category: String(category),
      subtest: String(subtest),
      count: Number(count)
    });
    if (!result || result.questions.length === 0) {
      return res.status(404).json({ error: 'Soal untuk subtes ini belum tersedia', code: 'NO_QUESTIONS' });
    }
    return res.json({ category: String(category).toLowerCase(), ...result });
  } catch (error) {
    console.error('startPracticeSession error:', error);
    return res.status(500).json({ error: 'Failed to start practice' });
  }
};

/**
 * POST /ptn/practice/check (login): periksa satu jawaban latihan di server.
 * Kunci dan pembahasan hanya untuk soal ini, setelah siswa memilih jawaban.
 * Body: { questionId: string, choice: number }
 */
export const checkPracticeAnswer = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { questionId, choice } = req.body || {};
    const q = questionId ? await prisma.questionBank.findUnique({ where: { id: String(questionId) } }) : null;
    if (!q) return res.status(404).json({ error: 'Soal tidak ditemukan' });
    const options: unknown[] = typeof q.optionsJson === 'string' ? JSON.parse(q.optionsJson) : (q.optionsJson as any);
    const picked = Number(choice);
    if (!Number.isInteger(picked) || picked < 0 || picked >= options.length) {
      return res.status(400).json({ error: 'Pilihan jawaban tidak valid' });
    }
    return res.json({
      questionId: q.id,
      choice: picked,
      correct: picked === q.answerIndex,
      answerIndex: q.answerIndex,
      explanation: q.explanation || `Jawaban benar: pilihan ke-${q.answerIndex + 1}.`
    });
  } catch (error) {
    console.error('checkPracticeAnswer error:', error);
    return res.status(500).json({ error: 'Failed to check answer' });
  }
};
