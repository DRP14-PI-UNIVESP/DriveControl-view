import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './auth.context';
import type { IAuthContext } from './auth.context';
import { authService } from '@/resources/services/auth';
import type { IAuthDomainDTO } from '@/resources/services/auth';
import type { ISigninInput } from '@/resources/services/auth';
import { TOKEN_KEY } from '@/lib/http-client';
import type { IUserRole } from '@/types/user-role.type';

interface IAuthProviderProps {
  children: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Dev-only mock: set VITE_DEV_MOCK_ROLE=STUDENT or INSTRUCTOR in .env to
// bypass the real auth flow and preview protected screens without a backend.
// ---------------------------------------------------------------------------
const DEV_MOCK_ROLE = import.meta.env.VITE_DEV_MOCK_ROLE as string | undefined;

function buildMockUser(role: string): IAuthDomainDTO {
  return {
    id: 'dev-mock-id',
    name: role === 'INSTRUCTOR' ? 'Instrutor Dev' : 'Aluno Dev',
    email: `dev-${role.toLowerCase()}@drivecontrol.dev`,
    role: role as IUserRole,
    token: 'dev-mock-token',
  };
}

export function AuthProvider({ children }: IAuthProviderProps) {
  const [user, setUser] = useState<IAuthDomainDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // On mount: check token and restore session
  useEffect(() => {
    // Dev mock bypass — active only when VITE_DEV_MOCK_ROLE is set
    if (import.meta.env.DEV && DEV_MOCK_ROLE) {
      setUser(buildMockUser(DEV_MOCK_ROLE));
      setIsLoading(false);
      return;
    }

    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setIsLoading(false);
      return;
    }

    authService
      .getMe()
      .then((data) => {
        setUser(data);
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const signin = useCallback(async (data: ISigninInput): Promise<IAuthDomainDTO> => {
    const auth = await authService.signin(data);
    localStorage.setItem(TOKEN_KEY, auth.token);
    setUser(auth);
    return auth;
  }, []);

  const signout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const value: IAuthContext = {
    user,
    isAuthenticated: !!user,
    isLoading,
    signin,
    signout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
