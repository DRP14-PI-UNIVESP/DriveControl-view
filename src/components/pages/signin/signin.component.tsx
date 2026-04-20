import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { ROUTES } from '@/constants/routes.constant';
import { useSigninViewModel } from './signin.view-model';
import { SigninView } from './signin.view';
import type { ISigninFormValues } from './signin.model';

export function SigninPage() {
  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values: ISigninFormValues) => {
    try {
      const auth = await signin(values);
      if (auth.role === 'INSTRUCTOR') {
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
