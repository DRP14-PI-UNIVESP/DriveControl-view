import { Center, Loader } from '@mantine/core';

interface IProtectedRouteViewProps {
  isLoading: boolean;
  isAuthenticated: boolean;
  children: React.ReactNode;
}

export function ProtectedRouteView({ isLoading, isAuthenticated, children }: IProtectedRouteViewProps) {
  if (isLoading) {
    return (
      <Center h="100vh">
        <Loader />
      </Center>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
