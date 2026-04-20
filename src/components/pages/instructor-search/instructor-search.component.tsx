import { instructorService } from '@/resources/services/instructor';
import { useInstructorSearchViewModel } from './instructor-search.view-model';
import { InstructorSearchView } from './instructor-search.view';

export function InstructorSearchPage() {
  const viewModel = useInstructorSearchViewModel({ instructorService });
  return <InstructorSearchView {...viewModel} />;
}
