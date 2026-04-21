import type { InstructorService } from '@/resources/services/instructor';
import type { LessonService } from '@/resources/services/lesson';
import type { VehicleService } from '@/resources/services/vehicle';
import type { AvailabilityService } from '@/resources/services/availability';
import type { useInstructorDashboardViewModel } from './instructor-dashboard.view-model';

export interface IInstructorDashboardPageProps {
  instructorService: InstructorService;
  lessonService: LessonService;
  vehicleService: VehicleService;
  availabilityService: AvailabilityService;
}

export type IInstructorDashboardViewProps = ReturnType<typeof useInstructorDashboardViewModel>;
