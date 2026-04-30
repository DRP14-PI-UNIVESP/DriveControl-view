import type { StudentService } from '@/resources/services/student';
import type { LessonService } from '@/resources/services/lesson';
import type { InstructorService } from '@/resources/services/instructor';
import type { VehicleService } from '@/resources/services/vehicle';
import type { useStudentProfileViewModel } from './student-profile.view-model';

export interface IStudentProfilePageProps {
  studentService: StudentService;
  lessonService: LessonService;
  instructorService: InstructorService;
  vehicleService: VehicleService;
}

export type IStudentProfileViewProps = ReturnType<typeof useStudentProfileViewModel>;
