import type { IHttpClient } from '@/lib/http-client';
import { availabilityMapper } from './availability.mapper';
import type { IAvailabilityDomainDTO } from './dtos/availability.domain.dto';
import type { IAvailabilityPersistenceDTO } from './dtos/availability.persistence.dto';
import type { ICreateAvailabilityInput } from './availability.type';

export class AvailabilityService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async listByInstructor(instructorId: string): Promise<IAvailabilityDomainDTO[]> {
    const response = await this.httpClient.get<IAvailabilityPersistenceDTO[]>('/availabilities', {
      params: { instructorId },
    });
    return response.data.map((item) => availabilityMapper.toDomain(item));
  }

  async create(input: ICreateAvailabilityInput): Promise<IAvailabilityDomainDTO> {
    const response = await this.httpClient.post<IAvailabilityPersistenceDTO>('/availabilities', input);
    return availabilityMapper.toDomain(response.data);
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/availabilities/${id}`);
  }
}
