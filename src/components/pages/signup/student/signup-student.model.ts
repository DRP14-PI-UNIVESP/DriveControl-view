import * as z from 'zod';
import { isValidCPF } from '@/lib/masks';
import type { useSignupStudentViewModel } from './signup-student.view-model';

export const signupStudentValidationSchema = z
  .object({
    name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
    email: z.string().email('E-mail inválido'),
    password: z.string().min(6, 'Mínimo de 6 caracteres'),
    confirmPassword: z.string(),
    cpf: z.string().min(14, 'CPF deve ter 11 dígitos').max(14),
    desiredCategory: z.string().min(1, 'Selecione uma categoria'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })
  .refine((data) => isValidCPF(data.cpf), {
    message: 'CPF inválido',
    path: ['cpf'],
  });

export type ISignupStudentFormValues = z.infer<typeof signupStudentValidationSchema>;

export interface ISignupStudentPageProps {
  onSubmit(values: ISignupStudentFormValues): Promise<void>;
}

export type ISignupStudentViewProps = ReturnType<typeof useSignupStudentViewModel>;

export const CATEGORY_OPTIONS = [
  { value: 'A', label: 'A — Motocicleta' },
  { value: 'B', label: 'B — Automóvel' },
  { value: 'AB', label: 'AB — Moto e Automóvel' },
  { value: 'C', label: 'C — Veículo de carga' },
  { value: 'D', label: 'D — Passageiros' },
  { value: 'E', label: 'E — Combinação veículos' },
];
