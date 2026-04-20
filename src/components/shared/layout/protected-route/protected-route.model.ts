import type { IUserRole } from '@/types/user-role.type';

export interface IProtectedRouteProps {
  allowedRoles?: IUserRole[];
  children: React.ReactNode;
}
