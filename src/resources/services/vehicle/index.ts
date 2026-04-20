import { httpClient } from '@/lib/http-client';
import { VehicleService } from './vehicle.service';

export const vehicleService = new VehicleService(httpClient);

export { VehicleService } from './vehicle.service';
export { vehicleMapper } from './vehicle.mapper';
export { vehicleQueryKeys } from './vehicle.query-key';
export type { ICreateVehicleInput, IListVehiclesByOwnerParams } from './vehicle.type';
export type { IVehicleDomainDTO, IVehicleOwnerType, IVehicleStatus } from './dtos/vehicle.domain.dto';
export type { IVehiclePersistenceDTO } from './dtos/vehicle.persistence.dto';
