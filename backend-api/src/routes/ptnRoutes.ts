import { Router } from 'express';
import {
  getUniversities,
  getMajors,
  getRationalization,
  getPracticeQuestions,
  submitPracticeAnswers,
  getQuestionBlueprints,
  generateAIQuestions,
  startPracticeSession,
  checkPracticeAnswer
} from '../controllers/ptnController';
import { authenticateToken, rateLimit, requireRole } from '../middleware/auth';

const router = Router();

router.get('/universities', getUniversities);
router.get('/majors', getMajors);
router.get('/rationalization', authenticateToken, getRationalization);
router.get('/practice/blueprints', getQuestionBlueprints);
router.get('/practice/questions', getPracticeQuestions);
// Membuat soal AI memakai kuota Gemini dan mengirim kunci jawaban: khusus admin.
router.post('/practice/generate-ai', authenticateToken, requireRole('ADMIN'), generateAIQuestions);
router.post('/practice/start', authenticateToken, startPracticeSession);
router.post('/practice/check', authenticateToken, rateLimit('practice-check', 60, 15 * 60 * 1000), checkPracticeAnswer);
router.post('/practice/submit', authenticateToken, submitPracticeAnswers);

export default router;
