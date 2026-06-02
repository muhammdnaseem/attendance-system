/**
 * API Configuration
 * 
 * This file manages the backend API base URL.
 * For local development, use: http://localhost:5000
 * For production, update the .env file with REACT_APP_API_BASE_URL
 */

// Get API base URL from environment variable, fallback to localhost for development
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

// Remove trailing slash if present
const cleanBaseURL = API_BASE_URL.replace(/\/$/, '');

export default cleanBaseURL;

// Export for use in other files
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/login',
  STUDENT_SESSION: '/student/getdetailsfromsession',
  LECTURER_SESSION: '/lecturer/getdetailsfromsession',
  
  // User Registration
  REGISTER_STUDENT: '/admin/registration/student',
  REGISTER_LECTURER: '/admin/registration/lecturer',
  REGISTER_ADMIN: '/admin/registration/admin',
  
  // Courses
  COURSES_ALL: '/courses/all',
  COURSES_BY_STUDENT: '/courses/findcoursesbystudentid',
  COURSES_BY_ID: '/courses/find',
  COURSES_ADD: '/courses/add',
  COURSES_UPDATE: '/courses/update',
  COURSES_DELETE: '/courses/delete',
  COURSE_REGISTRATION: '/courses/registration/add',
  
  // Attendance
  ATTENDANCE_ALL: '/attendance/all',
  ATTENDANCE_BY_STUDENT_COURSE: '/attendance/findattendancebystudentidandcourseid',
  ATTENDANCE_BY_COURSE: '/courses/findattendancesbycourseid',
  ATTENDANCE_ADD_LOG: '/attendance/addlog',
  ATTENDANCE_ADD_RECORD: '/attendance/addcompleterecord',
  
  // Schedule/Timetable
  SCHEDULE_ALL: '/schedule/find/all',
  SCHEDULE_ADD: '/schedule/add',
  SCHEDULE_ADD_ALL: '/schedule/add/all',
  SCHEDULE_BY_COURSE: '/schedule/findbycourse',
  SCHEDULE_BY_LECTURER: '/schedule/findbylecturer',
  SCHEDULE_BY_STUDENT: '/schedule/findbystudent',
  SCHEDULE_DETAILS_STUDENT: '/schedule/findscheduledetailsbystudent',
  SCHEDULE_DETAILS_LECTURER: '/schedule/findscheduledetailsbylecturer',
  SCHEDULE_UPDATE: '/schedule/updatescheduledetails',
  SCHEDULE_DELETE: '/schedule/delete',
  
  // Departments
  DEPARTMENT_ALL: '/department/all',
  DEPARTMENT_BY_ID: '/department/find',
  DEPARTMENT_ADD: '/department/add',
  DEPARTMENT_UPDATE: '/department/update',
  DEPARTMENT_DELETE: '/department/delete',
  
  // Lecture Rooms
  LECTURE_ROOMS_ALL: '/lecturerooms/all',
  LECTURE_ROOMS_BY_ID: '/lecturerooms/find',
  LECTURE_ROOMS_ADD: '/lecturerooms/add',
  LECTURE_ROOMS_UPDATE: '/lecturerooms/update',
  LECTURE_ROOMS_DELETE: '/lecturerooms/delete',
  
  // Groups
  GROUPS_ALL: '/groups/all',
  GROUPS_CREATE: '/groups/create',
  GROUPS_STUDENTS: '/groups/all/students',
  GROUPS_COURSES: '/groups/all/courses',
  GROUPS_ADD_STUDENTS: '/groups/add/students',
  GROUPS_REMOVE_STUDENTS: '/groups/remove/students',
  GROUPS_DELETE: '/groups/delete',
  
  // Lecturers
  LECTURER_ALL: '/lec/find/all',
  LECTURER_BY_ID: '/lec/find',
  LECTURER_COURSES: '/lec/find/allcourses',
  LECTURER_COURSES_BY_ID: '/lec/findallcoursesbylectureid',
  
  // Notifications
  NOTIFICATION_ALL: '/notification/find/all',
  NOTIFICATION_ADD_ALL: '/notification/add/all',
  
  // Hardware
  HARDWARE_ALL: '/hardware/get/all',
  HARDWARE_ADD: '/hardware/add/device',
};
