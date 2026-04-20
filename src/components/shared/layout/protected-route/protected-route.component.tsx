import type { IProtectedRouteProps } from './protected-route.model';
import { useProtectedRouteViewModel } from './protected-route.view-model';
import { ProtectedRouteView } from './protected-route.view';

export function ProtectedRoute({ allowedRoles, children }: IProtectedRouteProps) {
  const { isLoading, isAuthenticated } = useProtectedRouteViewModel({ allowedRoles });

  return (
    <ProtectedRouteView isLoading={isLoading} isAuthenticated={isAuthenticated}>
      {children}
    </ProtectedRouteView>
  );
}
