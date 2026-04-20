import type { IUserRole } from '@/types/user-role.type';

export interface IAuthDomainDTO {
  id: string;
  name: string;
  email: string;
  role: IUserRole;
  token: string;
}
