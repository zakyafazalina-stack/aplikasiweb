import { Router } from 'express';
import authRoutes from './auth';
import studentRoutes from './students';

const router = Router();

router.use('/auth', authRoutes);
router.use('/students', studentRoutes);

export default router;
