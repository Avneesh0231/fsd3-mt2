import { Router } from 'express';
import { registerStudent, getRegistrations } from '../controllers/registration.controller.js';

const router = Router();

router.post('/', registerStudent);
router.get('/', getRegistrations);

export default router;
