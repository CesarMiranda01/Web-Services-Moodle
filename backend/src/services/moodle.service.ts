import axios from 'axios';

const MOODLE_URL = 'http://localhost/moodle/webservice/rest/server.php';
const MOODLE_TOKEN = 'Cd913b3c559102dd14e4e9389fd9227b';

export class MoodleService {
  static async getCourses() {
    const response = await axios.post(MOODLE_URL, null, {
      params: {
        wstoken: MOODLE_TOKEN,
        wsfunction: 'core_course_get_courses',
        moodlewsrestformat: 'json'
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  }

  static async searchCourseByIdNumber(idnumber: string) {
    const response = await axios.post(MOODLE_URL, null, {
      params: {
        wstoken: MOODLE_TOKEN,
        wsfunction: 'core_course_get_courses_by_field',
        moodlewsrestformat: 'json',
        field: 'idnumber',
        value: idnumber
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  }

  static async getCourseGrades(courseId: number) {
    const response = await axios.post(MOODLE_URL, null, {
      params: {
        wstoken: MOODLE_TOKEN,
        wsfunction: 'gradereport_user_get_grade_items',
        moodlewsrestformat: 'json',
        courseid: courseId
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  }

  static async getUsers() {
    const response = await axios.post(MOODLE_URL, null, {
      params: {
        wstoken: MOODLE_TOKEN,
        wsfunction: 'core_user_get_users',
        moodlewsrestformat: 'json',
        'criteria[0][key]': 'all',
        'criteria[0][value]': ''
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  }
}