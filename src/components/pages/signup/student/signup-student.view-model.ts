import { useState } from 'react';
import { useForm } from '@mantine/form';
import { zod4Resolver as zodResolver } from 'mantine-form-zod-resolver';
import { signupStudentValidationSchema } from './signup-student.model';
import type { ISignupStudentFormValues, ISignupStudentPageProps } from './signup-student.model';

export function useSignupStudentViewModel({ onSubmit }: ISignupStudentPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ISignupStudentFormValues>({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      cpf: '',
      desiredCategory: '',
    },
    validate: zodResolver(signupStudentValidationSchema),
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
