import { useState } from 'react';
import { useForm } from '@mantine/form';
import { zodResolver } from 'mantine-form-zod-resolver';
import { signinValidationSchema } from './signin.model';
import type { ISigninFormValues, ISigninPageProps } from './signin.model';

export function useSigninViewModel({ onSubmit }: ISigninPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ISigninFormValues>({
    initialValues: { email: '', password: '' },
    validate: zodResolver(signinValidationSchema),
  });

  const handleSubmit = form.onSubmit(async (values) => {
    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  });

  return { form, isSubmitting, handleSubmit };
}
