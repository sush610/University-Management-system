import { Router } from 'express';
import { getAdminDashboard, getAllStudents, getAllTeachers, updateAdmissionStatus, createNotice } from '../controllers/admin.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticateToken, authorizeRoles('ADMIN'));

router.get('/dashboard', getAdminDashboard);
router.get('/students', getAllStudents);
router.get('/teachers', getAllTeachers);
router.patch('/admissions/:id', updateAdmissionStatus);
router.post('/notices', createNotice);

export default router;
