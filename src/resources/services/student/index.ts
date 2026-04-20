import { httpClient } from '@/lib/http-client';
import { StudentService } from './student.service';

export const studentService = new StudentService(httpClient);

export { StudentService } from './student.service';
export { studentMapper } from './student.mapper';
export { studentQueryKeys } from './student.query-key';
export type { ICreateStudentInput, IUpdateStudentInput } from './student.type';
export type { IStudentDomainDTO } from './dtos/student.domain.dto';
export type { IStudentPersistenceDTO } from './dtos/student.persistence.dto';
