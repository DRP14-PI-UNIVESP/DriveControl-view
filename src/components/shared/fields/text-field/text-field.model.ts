import type { TextInputProps } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';

export interface ITextFieldProps extends Omit<TextInputProps, 'form'> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturnType<any>;
  name: string;
}
