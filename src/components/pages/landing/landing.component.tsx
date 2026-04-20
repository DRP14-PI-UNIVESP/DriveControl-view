import { useLandingViewModel } from './landing.view-model';
import { LandingView } from './landing.view';

export function LandingPage() {
  const viewModel = useLandingViewModel();
  return <LandingView {...viewModel} />;
}
