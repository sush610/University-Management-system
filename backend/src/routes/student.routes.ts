import { Router } from 'express';
import { getStudentDashboard, getStudentResults, getStudentAttendance, getDigitalIDCard } from '../controllers/student.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticateToken, authorizeRoles('STUDENT'));

router.get('/dashboard', getStudentDashboard);
router.get('/results', getStudentResults);
router.get('/attendance', getStudentAttendance);
router.get('/digital-id', getDigitalIDCard);

export default router;
