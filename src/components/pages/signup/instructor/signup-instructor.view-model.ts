import { useState } from 'react';
import { useForm } from '@mantine/form';
import { zodResolver } from 'mantine-form-zod-resolver';
import { signupInstructorValidationSchema } from './signup-instructor.model';
import type { ISignupInstructorFormValues, ISignupInstructorPageProps } from './signup-instructor.model';

export function useSignupInstructorViewModel({ onSubmit }: ISignupInstructorPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ISignupInstructorFormValues>({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      licenseNumber: '',
      categories: [],
      phone: '',
      location: '',
    },
    validate: zodResolver(signupInstructorValidationSchema),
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
