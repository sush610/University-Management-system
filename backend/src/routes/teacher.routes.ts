import { Router } from 'express';
import { getTeacherDashboard, markAttendance, submitResult, createAssignment, uploadStudyMaterial } from '../controllers/teacher.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticateToken, authorizeRoles('TEACHER'));

router.get('/dashboard', getTeacherDashboard);
router.post('/attendance', markAttendance);
router.post('/results', submitResult);
router.post('/assignments', createAssignment);
router.post('/materials', uploadStudyMaterial);

export default router;
