import type { IVehicleDomainDTO, IVehicleOwnerType, IVehicleStatus } from './dtos/vehicle.domain.dto';
import type { IVehiclePersistenceDTO } from './dtos/vehicle.persistence.dto';

class VehicleMapper {
  toDomain(persistence: IVehiclePersistenceDTO): IVehicleDomainDTO {
    return {
      id: persistence.id,
      plate: persistence.plate,
      category: persistence.category,
      ownerType: persistence.owner_type as IVehicleOwnerType,
      ownerId: persistence.owner_id,
      hasDualControl: persistence.has_dual_control,
      isRegular: persistence.is_regular,
      status: persistence.status as IVehicleStatus,
    };
  }

  toPersistence(domain: IVehicleDomainDTO): IVehiclePersistenceDTO {
    return {
      id: domain.id,
      plate: domain.plate,
      category: domain.category,
      owner_type: domain.ownerType,
      owner_id: domain.ownerId,
      has_dual_control: domain.hasDualControl,
      is_regular: domain.isRegular,
      status: domain.status,
    };
  }
}

export const vehicleMapper = new VehicleMapper();
