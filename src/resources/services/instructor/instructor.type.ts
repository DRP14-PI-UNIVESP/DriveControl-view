import type { IBaseRequestParams } from '@/types/http.type';

export interface IListInstructorsParams extends IBaseRequestParams {
  category?: string;
}

export interface ICreateInstructorInput {
  name: string;
  email: string;
  password: string;
  licenseNumber: string;
  category: string;
}

export type IUpdateInstructorInput = Partial<Omit<ICreateInstructorInput, 'password'>>;
