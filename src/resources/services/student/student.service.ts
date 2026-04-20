import type { IHttpClient } from '@/lib/http-client';
import { studentMapper } from './student.mapper';
import type { IStudentDomainDTO } from './dtos/student.domain.dto';
import type { IStudentPersistenceDTO } from './dtos/student.persistence.dto';
import type { ICreateStudentInput, IUpdateStudentInput } from './student.type';

export class StudentService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async getMe(): Promise<IStudentDomainDTO> {
    const response = await this.httpClient.get<IStudentPersistenceDTO>('/students/me');
    return studentMapper.toDomain(response.data);
  }

  async getById(id: string): Promise<IStudentDomainDTO> {
    const response = await this.httpClient.get<IStudentPersistenceDTO>(`/students/${id}`);
    return studentMapper.toDomain(response.data);
  }

  async create(input: ICreateStudentInput): Promise<IStudentDomainDTO> {
    const response = await this.httpClient.post<IStudentPersistenceDTO>('/students', input);
    return studentMapper.toDomain(response.data);
  }

  async update(id: string, input: IUpdateStudentInput): Promise<IStudentDomainDTO> {
    const response = await this.httpClient.put<IStudentPersistenceDTO>(`/students/${id}`, input);
    return studentMapper.toDomain(response.data);
  }

  async getStats(id: string): Promise<Record<string, unknown>> {
    const response = await this.httpClient.get<Record<string, unknown>>(`/students/${id}/stats`);
    return response.data;
  }
}
