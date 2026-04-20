import * as z from 'zod';
import type { useSigninViewModel } from './signin.view-model';

export const signinValidationSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo de 6 caracteres'),
});

export type ISigninFormValues = z.infer<typeof signinValidationSchema>;

export interface ISigninPageProps {
  onSubmit(values: ISigninFormValues): Promise<void>;
}

export type ISigninPageViewProps = ReturnType<typeof useSigninViewModel>;
