import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/dates/styles.css';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from '@/contexts/auth/auth.provider';
import { AccessibilityProvider } from '@/contexts/accessibility/accessibility.provider';
import { queryClient } from '@/configs/query-client';
import { router } from '@/routes';
import { theme } from '@/configs/theme';

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <Notifications />
      <AccessibilityProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <RouterProvider router={router} />
          </AuthProvider>
        </QueryClientProvider>
      </AccessibilityProvider>
    </MantineProvider>
  );
}
