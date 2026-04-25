import { studentService } from '@/resources/services/student';
import { lessonService } from '@/resources/services/lesson';
import { instructorService } from '@/resources/services/instructor';
import { vehicleService } from '@/resources/services/vehicle';
import { useStudentProfileViewModel } from './student-profile.view-model';
import { StudentProfileView } from './student-profile.view';

export function StudentProfilePage() {
  const viewModel = useStudentProfileViewModel({ studentService, lessonService, instructorService, vehicleService });
  return <StudentProfileView {...viewModel} />;
}
