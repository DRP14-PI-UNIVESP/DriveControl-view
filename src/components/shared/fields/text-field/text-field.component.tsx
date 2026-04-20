import type { ITextFieldProps } from './text-field.model';
import { TextFieldView } from './text-field.view';

export function TextField(props: ITextFieldProps) {
  return <TextFieldView {...props} />;
}
