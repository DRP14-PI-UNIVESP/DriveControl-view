import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { instructorService } from '@/resources/services/instructor';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { ROUTES } from '@/constants/routes.constant';
import { useSignupInstructorViewModel } from './signup-instructor.view-model';
import { SignupInstructorView } from './signup-instructor.view';
import type { ISignupInstructorFormValues } from './signup-instructor.model';

export function SignupInstructorPage() {
  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values: ISignupInstructorFormValues) => {
    const zipCode = values.zipCode?.trim();
    const street = values.street?.trim();
    const location = zipCode || street
      ? `CEP: ${zipCode || '—'} | Rua: ${street || '—'}`
      : undefined;

    try {
      await instructorService.create({
        name: values.name,
        email: values.email,
        password: values.password,
        licenseNumber: values.licenseNumber,
        categories: values.categories,
        phone: values.phone || undefined,
        location,
      });
      await signin({ email: values.email, password: values.password });
      void navigate(ROUTES.INSTRUCTOR_DASHBOARD, { replace: true });
    } catch {
      notifications.show({
        title: 'Erro no cadastro',
        message: 'Não foi possível criar sua conta. Tente novamente.',
        color: 'red',
      });
    }
  };

  const viewModel = useSignupInstructorViewModel({ onSubmit: handleSubmit });
  return <SignupInstructorView {...viewModel} />;
}
