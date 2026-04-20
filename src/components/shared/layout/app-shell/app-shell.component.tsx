import type { IAppShellProps } from './app-shell.model';
import { useAppShellViewModel } from './app-shell.view-model';
import { AppShellView } from './app-shell.view';

export function DriveControlAppShell({ children }: IAppShellProps) {
  const viewModel = useAppShellViewModel();

  return <AppShellView {...viewModel}>{children}</AppShellView>;
}
