import { useDisclosure } from '@mantine/hooks';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { ROUTES } from '@/constants/routes.constant';

export function useAppShellViewModel() {
  const { user, signout } = useAuth();
  const navigate = useNavigate();
  const [mobileNavOpened, { toggle: toggleMobileNav }] = useDisclosure(false);

  const handleSignout = () => {
    signout();
    void navigate(ROUTES.LANDING);
  };

  const navLinks = user?.role === 'INSTRUCTOR'
    ? [
        { label: 'Dashboard', href: ROUTES.INSTRUCTOR_DASHBOARD },
        { label: 'Meus Veículos', href: ROUTES.INSTRUCTOR_VEHICLES },
      ]
    : [
        { label: 'Instrutores', href: ROUTES.INSTRUCTOR_SEARCH },
        { label: 'Meu Perfil', href: ROUTES.STUDENT_PROFILE },
      ];

  return {
    user,
    navLinks,
    mobileNavOpened,
    toggleMobileNav,
    handleSignout,
  };
}
