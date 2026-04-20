import { createContext } from 'react';
import type { IAuthDomainDTO } from '@/resources/services/auth';
import type { ISigninInput } from '@/resources/services/auth';

export interface IAuthContext {
  user: IAuthDomainDTO | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signin(data: ISigninInput): Promise<IAuthDomainDTO>;
  signout(): void;
}

export const AuthContext = createContext<IAuthContext | null>(null);
