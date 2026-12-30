import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  updateNickname,
  updateAvatar,
  deleteAvatar,
  getRapor,
  saveRapor,
  saveRaporSemester,
  saveAchievement,
  deleteAchievement,
  saveAssessment
} from '../controllers/profileController';
import { importExcelRapor, uploadPdfRapor } from '../controllers/raporImportController';
import { scanRapor } from '../controllers/raporScanController';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Profile (pasang authenticateToken per-route agar tidak memblokir router lain di /api/v1/*)
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfile);
router.put('/profile/nickname', authenticateToken, updateNickname);
router.post('/profile/avatar', authenticateToken, updateAvatar);
router.delete('/profile/avatar', authenticateToken, deleteAvatar);

// Rapor
router.get('/rapor', authenticateToken, getRapor);
router.post('/rapor', authenticateToken, saveRapor);
router.put('/rapor/semesters/:semester', authenticateToken, saveRaporSemester);
router.post('/rapor/scan', authenticateToken, scanRapor);

// Bulk & OCR Rapor Import Endpoints (Admin & Teacher Only, Contract 13.2)
router.post('/rapor/import-excel', authenticateToken, requireRole('ADMIN', 'BK_TEACHER'), importExcelRapor);
router.post('/rapor/upload-pdf', authenticateToken, requireRole('ADMIN', 'BK_TEACHER'), uploadPdfRapor);

// Achievements CRUD Endpoints
router.post('/achievements', authenticateToken, saveAchievement);
router.delete('/achievements/:id', authenticateToken, deleteAchievement);

// Assessment CRUD Endpoint
router.post('/assessment', authenticateToken, saveAssessment);

export default router;
