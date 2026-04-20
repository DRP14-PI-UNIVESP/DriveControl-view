import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { ROUTES } from '@/constants/routes.constant';
import type { IProtectedRouteProps } from './protected-route.model';

export function useProtectedRouteViewModel({ allowedRoles }: Pick<IProtectedRouteProps, 'allowedRoles'>) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      void navigate(ROUTES.SIGNIN, { replace: true });
      return;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      void navigate(ROUTES.LANDING, { replace: true });
    }
  }, [isLoading, isAuthenticated, allowedRoles, user, navigate]);

  return { isLoading, isAuthenticated };
}
