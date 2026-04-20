import { instructorService } from '@/resources/services/instructor';
import { lessonService } from '@/resources/services/lesson';
import { useInstructorDashboardViewModel } from './instructor-dashboard.view-model';
import { InstructorDashboardView } from './instructor-dashboard.view';

export function InstructorDashboardPage() {
  const viewModel = useInstructorDashboardViewModel({ instructorService, lessonService });
  return <InstructorDashboardView {...viewModel} />;
}
