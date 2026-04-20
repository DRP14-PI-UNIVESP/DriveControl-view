import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constant';
import { ProtectedRoute } from '@/components/shared/layout/protected-route/protected-route.component';
import { DriveControlAppShell } from '@/components/shared/layout/app-shell/app-shell.component';
import { LandingPage } from '@/components/pages/landing/landing.component';
import { SigninPage } from '@/components/pages/signin/signin.component';
import { SignupStudentPage } from '@/components/pages/signup/student/signup-student.component';
import { SignupInstructorPage } from '@/components/pages/signup/instructor/signup-instructor.component';
import { InstructorSearchPage } from '@/components/pages/instructor-search/instructor-search.component';
import { StudentProfilePage } from '@/components/pages/student-profile/student-profile.component';
import { InstructorDashboardPage } from '@/components/pages/instructor-dashboard/instructor-dashboard.component';
import { InstructorVehiclesPage } from '@/components/pages/instructor-vehicles/instructor-vehicles.component';

export const router = createBrowserRouter([
  // Public routes
  {
    path: ROUTES.LANDING,
    element: <LandingPage />,
  },
  {
    path: ROUTES.SIGNIN,
    element: <SigninPage />,
  },
  {
    path: ROUTES.SIGNUP_STUDENT,
    element: <SignupStudentPage />,
  },
  {
    path: ROUTES.SIGNUP_INSTRUCTOR,
    element: <SignupInstructorPage />,
  },

  // Protected routes (STUDENT)
  {
    path: ROUTES.INSTRUCTOR_SEARCH,
    element: (
      <ProtectedRoute allowedRoles={['STUDENT']}>
        <DriveControlAppShell>
          <InstructorSearchPage />
        </DriveControlAppShell>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.STUDENT_PROFILE,
    element: (
      <ProtectedRoute allowedRoles={['STUDENT']}>
        <DriveControlAppShell>
          <StudentProfilePage />
        </DriveControlAppShell>
      </ProtectedRoute>
    ),
  },

  // Protected routes (INSTRUCTOR)
  {
    path: ROUTES.INSTRUCTOR_DASHBOARD,
    element: (
      <ProtectedRoute allowedRoles={['INSTRUCTOR']}>
        <DriveControlAppShell>
          <InstructorDashboardPage />
        </DriveControlAppShell>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.INSTRUCTOR_VEHICLES,
    element: (
      <ProtectedRoute allowedRoles={['INSTRUCTOR']}>
        <DriveControlAppShell>
          <InstructorVehiclesPage />
        </DriveControlAppShell>
      </ProtectedRoute>
    ),
  },
]);
