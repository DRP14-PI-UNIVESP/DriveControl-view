import { instructorService } from '@/resources/services/instructor';
import { lessonService } from '@/resources/services/lesson';
import { vehicleService } from '@/resources/services/vehicle';
import { availabilityService } from '@/resources/services/availability';
import { useInstructorDashboardViewModel } from './instructor-dashboard.view-model';
import { InstructorDashboardView } from './instructor-dashboard.view';

export function InstructorDashboardPage() {
  const viewModel = useInstructorDashboardViewModel({
    instructorService,
    lessonService,
    vehicleService,
    availabilityService,
  });
  return <InstructorDashboardView {...viewModel} />;
}
