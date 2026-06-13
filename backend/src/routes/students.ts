import { Router } from 'express';
import {
  createStudent,
  listStudents,
  getStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/studentController';
import { authGuard, roleGuard } from '../middleware/auth';

const router = Router();

router.use(authGuard);

router.get('/', roleGuard(['ADMIN','TEACHER']), listStudents);
router.post('/', roleGuard(['ADMIN']), createStudent);
router.get('/:id', roleGuard(['ADMIN','TEACHER']), getStudent);
router.put('/:id', roleGuard(['ADMIN']), updateStudent);
router.delete('/:id', roleGuard(['ADMIN']), deleteStudent);

export default router;
