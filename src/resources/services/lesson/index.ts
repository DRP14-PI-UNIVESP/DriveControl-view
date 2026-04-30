import { httpClient } from '@/lib/http-client';
import { LessonService } from './lesson.service';

export const lessonService = new LessonService(httpClient);

export { LessonService } from './lesson.service';
export { lessonMapper } from './lesson.mapper';
export { lessonQueryKeys } from './lesson.query-key';
export type { IBookedTime, ICreateLessonInput, ICompleteLessonInput, ICreateLessonByInstructorInput, IRescheduleLessonInput } from './lesson.type';
export type { ILessonDomainDTO, ILessonStatus } from './dtos/lesson.domain.dto';
export type { ILessonPersistenceDTO } from './dtos/lesson.persistence.dto';
