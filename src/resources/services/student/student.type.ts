export interface ICreateStudentInput {
  name: string;
  email: string;
  password: string;
  cpf: string;
  desiredCategory: string;
}

export type IUpdateStudentInput = Partial<Omit<ICreateStudentInput, 'password' | 'cpf'>>;
