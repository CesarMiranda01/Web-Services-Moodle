import { Router } from 'express';
import { CourseController } from '../controllers/course.controller';

const router = Router();

router.post('/courses/list-all', CourseController.listAllCourses);
router.post('/courses/search', CourseController.searchCourse);
router.post('/courses/update-grades', CourseController.updateGrades);

export default router;