import type { IHttpClient } from '@/lib/http-client';
import { lessonMapper } from './lesson.mapper';
import type { ILessonDomainDTO } from './dtos/lesson.domain.dto';
import type { ILessonPersistenceDTO } from './dtos/lesson.persistence.dto';
import type { IBookedTime, ICompleteLessonInput, ICreateLessonInput, ICreateLessonByInstructorInput, IListLessonsParams, IRateLessonInput, IRescheduleLessonInput } from './lesson.type';

export class LessonService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async list(params?: IListLessonsParams): Promise<ILessonDomainDTO[]> {
    const response = await this.httpClient.get<ILessonPersistenceDTO[]>('/lessons', { params });
    return response.data.map((item) => lessonMapper.toDomain(item));
  }

  async listByStudent(studentId: string): Promise<ILessonDomainDTO[]> {
    return this.list({ studentId });
  }

  async listByInstructor(instructorId: string): Promise<ILessonDomainDTO[]> {
    return this.list({ instructorId });
  }

  async create(input: ICreateLessonInput): Promise<ILessonDomainDTO> {
    const response = await this.httpClient.post<ILessonPersistenceDTO>('/lessons', input);
    return lessonMapper.toDomain(response.data);
  }

  async createByInstructor(input: ICreateLessonByInstructorInput): Promise<ILessonDomainDTO> {
    const response = await this.httpClient.post<ILessonPersistenceDTO>('/lessons/instructor', input);
    return lessonMapper.toDomain(response.data);
  }

  async complete(id: string, input: ICompleteLessonInput): Promise<ILessonDomainDTO> {
    const response = await this.httpClient.patch<ILessonPersistenceDTO>(`/lessons/${id}/complete`, input);
    return lessonMapper.toDomain(response.data);
  }

  async getBookedTimes(instructorId: string, date: string): Promise<IBookedTime[]> {
    const response = await this.httpClient.get<{ start_time: string; duration_minutes: number }[]>(
      '/lessons/booked-times',
      { params: { instructorId, date } },
    );
    return response.data.map((item) => ({ startTime: item.start_time, durationMinutes: item.duration_minutes }));
  }

  async reschedule(id: string, input: IRescheduleLessonInput): Promise<ILessonDomainDTO> {
    const response = await this.httpClient.patch<ILessonPersistenceDTO>(`/lessons/${id}/reschedule`, input);
    return lessonMapper.toDomain(response.data);
  }

  async cancel(id: string, reason?: string): Promise<ILessonDomainDTO> {
    const response = await this.httpClient.patch<ILessonPersistenceDTO>(`/lessons/${id}/cancel`, { reason });
    return lessonMapper.toDomain(response.data);
  }

  async rate(id: string, input: IRateLessonInput): Promise<ILessonDomainDTO> {
    const response = await this.httpClient.patch<ILessonPersistenceDTO>(`/lessons/${id}/rate`, input);
    return lessonMapper.toDomain(response.data);
  }
}
