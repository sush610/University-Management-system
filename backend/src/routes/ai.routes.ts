import { Router } from 'express';
import { askAiAssistant } from '../controllers/ai.controller';

const router = Router();

router.post('/chat', askAiAssistant);

export default router;
