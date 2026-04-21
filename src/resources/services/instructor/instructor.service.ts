import type { IHttpClient } from '@/lib/http-client';
import { instructorMapper } from './instructor.mapper';
import type { IInstructorDomainDTO } from './dtos/instructor.domain.dto';
import type { IInstructorPersistenceDTO } from './dtos/instructor.persistence.dto';
import type { ICreateInstructorInput, IListInstructorsParams, IUpdateInstructorInput } from './instructor.type';

type InstructorListResponse = IInstructorPersistenceDTO[] | { data?: IInstructorPersistenceDTO[]; items?: IInstructorPersistenceDTO[] };

export class InstructorService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async list(params?: IListInstructorsParams): Promise<IInstructorDomainDTO[]> {
    const response = await this.httpClient.get<InstructorListResponse>('/instructors', { params });
    const items = Array.isArray(response.data) ? response.data : (response.data.data ?? response.data.items ?? []);
    return items.map((item) => instructorMapper.toDomain(item));
  }

  async getMe(): Promise<IInstructorDomainDTO> {
    const response = await this.httpClient.get<IInstructorPersistenceDTO>('/instructors/me');
    return instructorMapper.toDomain(response.data);
  }

  async getById(id: string): Promise<IInstructorDomainDTO> {
    const response = await this.httpClient.get<IInstructorPersistenceDTO>(`/instructors/${id}`);
    return instructorMapper.toDomain(response.data);
  }

  async create(input: ICreateInstructorInput): Promise<IInstructorDomainDTO> {
    const response = await this.httpClient.post<IInstructorPersistenceDTO>('/instructors', input);
    return instructorMapper.toDomain(response.data);
  }

  async update(id: string, input: IUpdateInstructorInput): Promise<IInstructorDomainDTO> {
    const response = await this.httpClient.put<IInstructorPersistenceDTO>(`/instructors/${id}`, input);
    return instructorMapper.toDomain(response.data);
  }

  async getStats(id: string): Promise<Record<string, unknown>> {
    const response = await this.httpClient.get<Record<string, unknown>>(`/instructors/${id}/stats`);
    return response.data;
  }
}
