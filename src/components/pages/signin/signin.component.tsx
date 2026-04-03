import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { ROUTES } from '@/constants/routes.constant';
import { useSigninViewModel } from './signin.view-model';
import { SigninView } from './signin.view';
import type { ISigninFormValues } from './signin.model';

export function SigninPage() {
  const { signin, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values: ISigninFormValues) => {
    try {
      await signin(values);
      // Redirect based on role after signin updates user context
      // We read from the updated user in the next tick via navigation
      const role = user?.role;
      if (role === 'INSTRUCTOR') {
        void navigate(ROUTES.INSTRUCTOR_DASHBOARD, { replace: true });
      } else {
        void navigate(ROUTES.STUDENT_PROFILE, { replace: true });
      }
    } catch {
      notifications.show({
        title: 'Erro ao entrar',
        message: 'E-mail ou senha incorretos. Tente novamente.',
        color: 'red',
      });
    }
  };

  const viewModel = useSigninViewModel({ onSubmit: handleSubmit });

  return <SigninView {...viewModel} />;
}
