import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constant';

export function useLandingViewModel() {
  const navigate = useNavigate();

  const handleGoToSignin = () => void navigate(ROUTES.SIGNIN);
  const handleGoToSignupStudent = () => void navigate(ROUTES.SIGNUP_STUDENT);
  const handleGoToSignupInstructor = () => void navigate(ROUTES.SIGNUP_INSTRUCTOR);

  return {
    handleGoToSignin,
    handleGoToSignupStudent,
    handleGoToSignupInstructor,
  };
}
