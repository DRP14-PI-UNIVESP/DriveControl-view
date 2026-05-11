/**
 * Utilitários de máscara e formatação de inputs.
 * Uso: onChange={(e) => form.setFieldValue('cpf', maskCPF(e.target.value))}
 */

/** Remove tudo que não é dígito */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * CPF: 000.000.000-00 (11 dígitos)
 */
export function maskCPF(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

/**
 * Telefone celular: (00) 00000-0000 (11 dígitos)
 */
export function maskPhone(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  return digits
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

/**
 * CEP: 00000-000 (8 dígitos)
 */
export function maskCEP(value: string): string {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.replace(/(\d{5})(\d{1,3})$/, '$1-$2');
}

/**
 * RENAVAM: 00000000000 (9 a 11 dígitos, sem formatação visual mas limita a dígitos)
 */
export function maskRENAVAM(value: string): string {
  return onlyDigits(value).slice(0, 11);
}

/**
 * Placa veicular: ABC1D23 (7 caracteres alfanuméricos, uppercase)
 */
export function maskPlate(value: string): string {
  return value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 7);
}

/**
 * CNH: 00000000000 (11 dígitos)
 */
export function maskCNH(value: string): string {
  return onlyDigits(value).slice(0, 11);
}

/** Valida CPF (algoritmo dos dígitos verificadores) */
export function isValidCPF(cpf: string): boolean {
  const digits = onlyDigits(cpf);
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(digits[i]) * (10 - i);
  let rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== Number(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(digits[i]) * (11 - i);
  rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  return rest === Number(digits[10]);
}
