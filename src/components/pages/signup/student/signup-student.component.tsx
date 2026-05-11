import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { studentService } from '@/resources/services/student';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { ROUTES } from '@/constants/routes.constant';
import { onlyDigits } from '@/lib/masks';
import { useSignupStudentViewModel } from './signup-student.view-model';
import { SignupStudentView } from './signup-student.view';
import type { ISignupStudentFormValues } from './signup-student.model';

export function SignupStudentPage() {
  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values: ISignupStudentFormValues) => {
    try {
      await studentService.create({
        name: values.name,
        email: values.email,
        password: values.password,
        cpf: onlyDigits(values.cpf),
        desiredCategory: values.desiredCategory,
      });
      await signin({ email: values.email, password: values.password });
      void navigate(ROUTES.STUDENT_PROFILE, { replace: true });
    } catch {
      notifications.show({
        title: 'Erro no cadastro',
        message: 'Não foi possível criar sua conta. Tente novamente.',
        color: 'red',
      });
    }
  };

  const viewModel = useSignupStudentViewModel({ onSubmit: handleSubmit });
  return <SignupStudentView {...viewModel} />;
}
