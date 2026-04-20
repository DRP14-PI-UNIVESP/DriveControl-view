import type { useAppShellViewModel } from './app-shell.view-model';

export interface IAppShellProps {
  children: React.ReactNode;
}

export type IAppShellViewProps = ReturnType<typeof useAppShellViewModel> & {
  children: React.ReactNode;
};
