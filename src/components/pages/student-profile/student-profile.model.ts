import type { StudentService } from '@/resources/services/student';
import type { LessonService } from '@/resources/services/lesson';
import type { useStudentProfileViewModel } from './student-profile.view-model';

export interface IStudentProfilePageProps {
  studentService: StudentService;
  lessonService: LessonService;
}

export type IStudentProfileViewProps = ReturnType<typeof useStudentProfileViewModel>;
