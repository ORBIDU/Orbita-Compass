import { Router } from 'express';
import { register, registerPublic, login, logout, getMe, setFirstPassword, saveConsent, changePassword, unlinkGoogle } from '../controllers/authController';
import { authenticateToken, rateLimit, requireRole } from '../middleware/auth';

const router = Router();

// Public Authentication
// Sesi Better Auth (cookie httpOnly). Percobaan login/daftar dibatasi per IP.
router.post('/login', rateLimit('login', 20, 15 * 60 * 1000), login);
router.post('/signup', rateLimit('signup', 10, 60 * 60 * 1000), registerPublic);
router.post('/logout', logout);

// Admin-only registration (Contract 1.2 & 14)
router.post('/register', authenticateToken, requireRole('ADMIN'), register);

// Authenticated Student & User Endpoints
router.get('/me', authenticateToken, getMe);
router.post('/first-password', authenticateToken, setFirstPassword);
router.post('/consent', authenticateToken, saveConsent);
router.put('/password', authenticateToken, changePassword);
router.delete('/google', authenticateToken, unlinkGoogle);

export default router;
