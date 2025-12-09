import express from 'express';
import { addGrade, getGrades } from '../controllers/gradeController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply authentication middleware
router.use(authMiddleware);

router.post('/grades', addGrade);
router.get('/grades/:studentId', getGrades);

export default router;
