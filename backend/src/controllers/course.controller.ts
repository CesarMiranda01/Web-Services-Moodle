import { Request, Response } from 'express';
import { MoodleService } from '../services/moodle.service';
import { GradeService } from '../services/grade.service';

export class CourseController {
  static async listAllCourses(req: Request, res: Response) {
    try {
      const moodleData = await MoodleService.getCourses();

      if (Array.isArray(moodleData) && moodleData.length > 0) {
        const coursesWithIdNumber = moodleData
          .filter((course: any) => course.idnumber && course.idnumber.trim() !== '')
          .map((course: any) => ({
            id: course.id,
            idnumber: course.idnumber,
            fullname: course.fullname,
            shortname: course.shortname
          }));

        return res.json({
          success: true,
          message: `Se encontraron ${coursesWithIdNumber.length} cursos con idnumber`,
          courses: coursesWithIdNumber
        });
      } else {
        return res.json({
          success: true,
          message: 'No se encontraron cursos',
          courses: []
        });
      }
    } catch (error) {
      console.error('Error listando cursos:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor al listar cursos'
      });
    }
  }

  static async searchCourse(req: Request, res: Response) {
    try {
      const { idnumber } = req.body;

      if (!idnumber) {
        return res.status(400).json({
          success: false,
          message: 'El idnumber es requerido'
        });
      }

      const moodleData = await MoodleService.searchCourseByIdNumber(idnumber);

      if (moodleData.courses && moodleData.courses.length > 0) {
        const course = moodleData.courses[0];
        const courseInfo = {
          id: course.id,
          fullname: course.fullname,
          displayname: course.displayname,
          shortname: course.shortname,
          courseimage: course.courseimage,
          categoryid: course.categoryid,
          categoryname: course.categoryname,
          idnumber: course.idnumber
        };

        return res.json({
          success: true,
          message: 'Curso encontrado',
          course: courseInfo
        });
      } else {
        return res.json({
          success: false,
          message: 'Curso no encontrado',
          course: null
        });
      }
    } catch (error) {
      console.error('Error buscando curso:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  static async updateGrades(req: Request, res: Response) {
    try {
      const { courseId, idNumber } = req.body;

      if (!courseId || !idNumber) {
        return res.json({
          success: false,
          message: 'Id del curso o idnumber no recibido'
        });
      }

      const result = await GradeService.processAndSaveGrades(courseId, idNumber);

      return res.json({
        success: true,
        message: `Proceso completado: ${result.insertedCount} registros insertados (${result.usersWithCI} con CI)`,
        summary: {
          courseId,
          totalUsers: result.totalUsers,
          usersWithCI: result.usersWithCI,
          idNumberParts: result.idNumberParts
        }
      });

    } catch (error: any) {
      console.error('Error actualizando notas:', error);
      return res.status(500).json({
        success: false,
        message: error.message || 'Error interno del servidor'
      });
    }
  }
}