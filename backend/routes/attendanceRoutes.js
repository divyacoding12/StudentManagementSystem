import express from 'express';
import { markAttendance, getAttendance } from '../controllers/attendanceController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply authentication middleware
router.use(authMiddleware);

router.post('/attendance', markAttendance);
router.get('/attendance/:studentId', getAttendance);

export default router;
