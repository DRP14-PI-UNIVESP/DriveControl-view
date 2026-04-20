import { TextInput } from '@mantine/core';
import type { ITextFieldProps } from './text-field.model';

export function TextFieldView({ form, name, ...rest }: ITextFieldProps) {
  return <TextInput {...form.getInputProps(name)} {...rest} />;
}
