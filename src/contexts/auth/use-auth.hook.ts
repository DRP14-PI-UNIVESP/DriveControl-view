import { useContext } from 'react';
import { AuthContext } from './auth.context';
import type { IAuthContext } from './auth.context';

export function useAuth(): IAuthContext {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
