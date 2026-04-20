import { studentService } from '@/resources/services/student';
import { lessonService } from '@/resources/services/lesson';
import { useStudentProfileViewModel } from './student-profile.view-model';
import { StudentProfileView } from './student-profile.view';

export function StudentProfilePage() {
  const viewModel = useStudentProfileViewModel({ studentService, lessonService });
  return <StudentProfileView {...viewModel} />;
}
