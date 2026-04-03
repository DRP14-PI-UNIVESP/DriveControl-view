export const ROUTES = {
  LANDING: '/',
  SIGNIN: '/signin',
  SIGNUP_STUDENT: '/signup/student',
  SIGNUP_INSTRUCTOR: '/signup/instructor',
  INSTRUCTOR_SEARCH: '/instructors',
  STUDENT_PROFILE: '/profile/student',
  INSTRUCTOR_DASHBOARD: '/dashboard/instructor',
} as const;

export type IRoute = (typeof ROUTES)[keyof typeof ROUTES];
