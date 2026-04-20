import type { InstructorService } from '@/resources/services/instructor';
import type { useInstructorSearchViewModel } from './instructor-search.view-model';

export interface IInstructorSearchPageProps {
  instructorService: InstructorService;
}

export type IInstructorSearchViewProps = ReturnType<typeof useInstructorSearchViewModel>;
