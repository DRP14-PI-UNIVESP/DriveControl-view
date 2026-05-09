import { useState } from 'react';
import { useForm } from '@mantine/form';
import { signupInstructorValidationSchema } from './signup-instructor.model';
import type { ISignupInstructorFormValues, ISignupInstructorPageProps } from './signup-instructor.model';

export function useSignupInstructorViewModel({ onSubmit }: ISignupInstructorPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateValues = (values: ISignupInstructorFormValues) => {
    const parsed = signupInstructorValidationSchema.safeParse(values);
    if (parsed.success) return {};

    const errors: Record<string, string> = {};
    parsed.error.issues.forEach((issue) => {
      const field = String(issue.path[0] ?? '');
      if (field && !errors[field]) {
        errors[field] = issue.message;
      }
    });
    return errors;
  };

  const form = useForm<ISignupInstructorFormValues>({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      licenseNumber: '',
      categories: [],
      phone: '',
      zipCode: '',
      street: '',
    },
    validate: validateValues,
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
