import type { IHttpClient } from '@/lib/http-client';
import { vehicleMapper } from './vehicle.mapper';
import type { IVehicleDomainDTO } from './dtos/vehicle.domain.dto';
import type { IVehiclePersistenceDTO } from './dtos/vehicle.persistence.dto';
import type { ICreateVehicleInput, IListVehiclesByOwnerParams, IUpdateVehicleStatusInput } from './vehicle.type';

export class VehicleService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async listByOwner(params: IListVehiclesByOwnerParams): Promise<IVehicleDomainDTO[]> {
    const response = await this.httpClient.get<IVehiclePersistenceDTO[]>('/vehicles', { params });
    return response.data.map((item) => vehicleMapper.toDomain(item));
  }

  async getById(id: string): Promise<IVehicleDomainDTO> {
    const response = await this.httpClient.get<IVehiclePersistenceDTO>(`/vehicles/${id}`);
    return vehicleMapper.toDomain(response.data);
  }

  async create(input: ICreateVehicleInput): Promise<IVehicleDomainDTO> {
    const response = await this.httpClient.post<IVehiclePersistenceDTO>('/vehicles', input);
    return vehicleMapper.toDomain(response.data);
  }

  async updateStatus(id: string, input: IUpdateVehicleStatusInput): Promise<IVehicleDomainDTO> {
    const response = await this.httpClient.patch<IVehiclePersistenceDTO>(`/vehicles/${id}/status`, input);
    return vehicleMapper.toDomain(response.data);
  }
}
