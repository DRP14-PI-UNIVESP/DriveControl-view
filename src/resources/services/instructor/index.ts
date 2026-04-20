import { httpClient } from '@/lib/http-client';
import { InstructorService } from './instructor.service';

export const instructorService = new InstructorService(httpClient);

export { InstructorService } from './instructor.service';
export { instructorMapper } from './instructor.mapper';
export { instructorQueryKeys } from './instructor.query-key';
export type { ICreateInstructorInput, IListInstructorsParams, IUpdateInstructorInput } from './instructor.type';
export type { IInstructorDomainDTO } from './dtos/instructor.domain.dto';
export type { IInstructorPersistenceDTO } from './dtos/instructor.persistence.dto';
