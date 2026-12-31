import { Router } from 'express';
import { deleteStudentState, getStudentState, putStudentState } from '../controllers/studentStateController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/:key', authenticateToken, getStudentState);
router.put('/:key', authenticateToken, putStudentState);
router.delete('/:key', authenticateToken, deleteStudentState);

export default router;
