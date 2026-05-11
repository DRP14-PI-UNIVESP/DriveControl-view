import * as z from 'zod';
import type { useSignupInstructorViewModel } from './signup-instructor.view-model';

export const signupInstructorValidationSchema = z
  .object({
    name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
    email: z.string().email('E-mail inválido'),
    password: z.string().min(6, 'Mínimo de 6 caracteres'),
    confirmPassword: z.string(),
    licenseNumber: z.string().min(9, 'Número de CNH inválido'),
    categories: z.array(z.string()).min(1, 'Selecione ao menos uma categoria'),
    phone: z.string().optional(),
    zipCode: z.string().optional(),
    street: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })
  .refine((data) => !data.phone || data.phone.replace(/\D/g, '').length === 11, {
    message: 'Telefone deve ter 11 dígitos (DDD + número)',
    path: ['phone'],
  })
  .refine((data) => !data.zipCode || data.zipCode.replace(/\D/g, '').length === 8, {
    message: 'CEP deve ter 8 dígitos',
    path: ['zipCode'],
  });

export type ISignupInstructorFormValues = z.infer<typeof signupInstructorValidationSchema>;

export interface ISignupInstructorPageProps {
  onSubmit(values: ISignupInstructorFormValues): Promise<void>;
}

export type ISignupInstructorViewProps = ReturnType<typeof useSignupInstructorViewModel>;

export const INSTRUCTOR_CATEGORY_OPTIONS = [
  { value: 'A', label: 'A — Motocicleta' },
  { value: 'B', label: 'B — Automóvel' },
  { value: 'AB', label: 'AB — Moto e Automóvel' },
  { value: 'C', label: 'C — Veículo de carga' },
  { value: 'D', label: 'D — Passageiros' },
  { value: 'E', label: 'E — Combinação veículos' },
];
