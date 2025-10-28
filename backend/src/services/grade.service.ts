import { Grade } from '../database/grade-sequelize';
import { MoodleService } from './moodle.service';

interface ProcessedGrade {
  userid: number | null;
  ci: string | null;
  userfullname: string;
  GestionAcademica: string;
  CodigoModalidadCurso: string;
  CodigoCarrera: string;
  NumeroPlanEstudios: string;
  SiglaMateria: string;
  CodigoTipoGrupoMateria: string;
  Grupo: string;
  Practica1: string | null;
  Practica2: string | null;
  Practica3: string | null;
  Practica4: string | null;
  Practica5: string | null;
  Practica6: string | null;
  Practica7: string | null;
  Practica8: string | null;
  TotalPracticas: string | null;
  ExamenPrimerParcial: string | null;
  TotalExamenPrimerParcial: string | null;
  ExamenSegundoParcial: string | null;
  TotalExamenSegundoParcial: string | null;
  TotalExamenesParciales: string | null;
  NotaDePresentacionAlExamenFinal: string | null;
  ExamenFinal: string | null;
  TotalExamenFinal: string | null;
  ExamenSegundaInstancia: string | null;
  TotalExamenSegundaInstancia: string | null;
}

export class GradeService {
  static async processAndSaveGrades(courseId: number, idNumber: string) {
    // Dividir idnumber
    const partes = idNumber.split('-');
    if (partes.length !== 7) {
      throw new Error(`El idnumber no tiene el formato correcto. Partes: ${partes.length}`);
    }

    // CORRECCIÓN: Asignar valores por defecto para evitar undefined
    const [
      GestionAcademica = '',
      CodigoModalidadCurso = '',
      CodigoCarrera = '',
      NumeroPlanEstudios = '',
      SiglaMateria = '',
      CodigoTipoGrupoMateria = '',
      Grupo = ''
    ] = partes;

    // Obtener notas de Moodle
    const gradesData = await MoodleService.getCourseGrades(courseId);
    if (!gradesData.usergrades || !Array.isArray(gradesData.usergrades)) {
      throw new Error('Estructura de datos de Moodle inesperada');
    }

    // Obtener usuarios para CI
    let usersMap = new Map();
    try {
      const usersData = await MoodleService.getUsers();
      if (usersData?.users) {
        usersData.users.forEach((user: any) => {
          if (user.id && user.username) {
            usersMap.set(user.id, user.username);
          }
        });
      }
    } catch (error) {
      console.warn('Error al obtener usuarios de Moodle');
    }

    // Procesar notas
    const notesForDB: ProcessedGrade[] = gradesData.usergrades.map((user: any) => {
      const gradeItems = user.gradeitems?.map((item: any) => ({
        idnumber: item.idnumber || '',
        graderaw: item.graderaw !== null && item.graderaw !== undefined ? item.graderaw.toString() : null,
      })) || [];

      const dbRecord: ProcessedGrade = {
        userid: user.userid,
        ci: usersMap.get(user.userid) || null,
        userfullname: user.userfullname || '',
        GestionAcademica, 
        CodigoModalidadCurso, 
        CodigoCarrera, 
        NumeroPlanEstudios,
        SiglaMateria, 
        CodigoTipoGrupoMateria, 
        Grupo,
        Practica1: null, 
        Practica2: null, 
        Practica3: null, 
        Practica4: null,
        Practica5: null, 
        Practica6: null, 
        Practica7: null, 
        Practica8: null,
        TotalPracticas: null, 
        ExamenPrimerParcial: null, 
        TotalExamenPrimerParcial: null,
        ExamenSegundoParcial: null, 
        TotalExamenSegundoParcial: null, 
        TotalExamenesParciales: null,
        NotaDePresentacionAlExamenFinal: null, 
        ExamenFinal: null, 
        TotalExamenFinal: null,
        ExamenSegundaInstancia: null, 
        TotalExamenSegundaInstancia: null
      };

      // Asignar notas según idnumber
      gradeItems.forEach((item: any) => {
        const gradeValue = item.graderaw;
        const idnumberMap: { [key: string]: keyof ProcessedGrade } = {
          'P1': 'Practica1', 'P2': 'Practica2', 'P3': 'Practica3', 'P4': 'Practica4',
          'P5': 'Practica5', 'P6': 'Practica6', 'P7': 'Practica7', 'P8': 'Practica8',
          'TP': 'TotalPracticas', 'EPP': 'ExamenPrimerParcial', 'TEPP': 'TotalExamenPrimerParcial',
          'ESP': 'ExamenSegundoParcial', 'TESP': 'TotalExamenSegundoParcial', 'TEP': 'TotalExamenesParciales',
          'NPRE': 'NotaDePresentacionAlExamenFinal', 'EF': 'ExamenFinal', 'TEF': 'TotalExamenFinal',
          'ESI': 'ExamenSegundaInstancia', 'TESI': 'TotalExamenSegundaInstancia'
        };

        const idnumberKey = String(item.idnumber || '');
        const fieldName = idnumberMap[idnumberKey];

        if (fieldName) {
          (dbRecord as any)[fieldName] = gradeValue;
        }
      });

      return dbRecord;
    });

    // Guardar en base de datos usando Sequelize
    let insertedCount = 0;
    let usersWithCI = 0;

    for (const record of notesForDB) {
      await Grade.create(record);
      insertedCount++;
      if (record.ci) usersWithCI++;
    }

    return {
      insertedCount,
      usersWithCI,
      totalUsers: notesForDB.length,
      idNumberParts: {
        GestionAcademica, 
        CodigoModalidadCurso, 
        CodigoCarrera, 
        NumeroPlanEstudios,
        SiglaMateria, 
        CodigoTipoGrupoMateria, 
        Grupo
      }
    };
  }
}