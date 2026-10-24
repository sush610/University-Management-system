import { Router } from 'express';
import {
  getPublicStats,
  getPublicCourses,
  lookupResultBySymbol,
  submitAdmission,
  submitEnquiry,
  getPublicNotices,
  getPublicDownloads
} from '../controllers/public.controller';

const router = Router();

router.get('/stats', getPublicStats);
router.get('/courses', getPublicCourses);
router.get('/results/lookup', lookupResultBySymbol);
router.post('/admissions', submitAdmission);
router.post('/enquiry', submitEnquiry);
router.get('/notices', getPublicNotices);
router.get('/downloads', getPublicDownloads);

export default router;
