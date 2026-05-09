import type { IBaseRequestParams } from '@/types/http.type';

export interface IListInstructorsParams extends IBaseRequestParams {
  category?: string;
  region?: string;
  radiusKm?: number;
}

export interface ICreateInstructorInput {
  name: string;
  email: string;
  password: string;
  licenseNumber: string;
  categories: string[];
  phone?: string;
  location?: string;
}

export type IUpdateInstructorInput = Partial<Omit<ICreateInstructorInput, 'password'>>;
