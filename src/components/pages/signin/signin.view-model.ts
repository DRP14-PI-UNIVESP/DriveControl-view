import { useState } from 'react';
import { useForm } from '@mantine/form';
import { zod4Resolver as zodResolver } from 'mantine-form-zod-resolver';
import { signinValidationSchema } from './signin.model';
import type { ISigninFormValues, ISigninPageProps } from './signin.model';

export function useSigninViewModel({ onSubmit }: ISigninPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<ISigninFormValues>({
    initialValues: { email: '', password: '' },
    validate: zodResolver(signinValidationSchema),
  });

  const handleSubmit = form.onSubmit(async (values) => {
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      await onSubmit(values);
    } catch {
      setErrorMessage('E-mail ou senha incorretos. Verifique os dados e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  });

  return { form, isSubmitting, handleSubmit, errorMessage };
}
