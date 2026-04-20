import type { InstructorService } from '@/resources/services/instructor';
import type { LessonService } from '@/resources/services/lesson';
import type { useInstructorDashboardViewModel } from './instructor-dashboard.view-model';

export interface IInstructorDashboardPageProps {
  instructorService: InstructorService;
  lessonService: LessonService;
}

export type IInstructorDashboardViewProps = ReturnType<typeof useInstructorDashboardViewModel>;
