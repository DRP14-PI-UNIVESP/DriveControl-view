import type { IVehicleDomainDTO, IVehicleOwnerType, IVehicleStatus } from './dtos/vehicle.domain.dto';
import type { IVehiclePersistenceDTO } from './dtos/vehicle.persistence.dto';

class VehicleMapper {
  toDomain(persistence: IVehiclePersistenceDTO): IVehicleDomainDTO {
    return {
      id: persistence.id,
      plate: persistence.plate,
      renavam: persistence.renavam,
      brand: persistence.brand,
      model: persistence.model,
      manufactureYear: persistence.manufacture_year,
      color: persistence.color,
      categories: persistence.categories,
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
      renavam: domain.renavam,
      brand: domain.brand,
      model: domain.model,
      manufacture_year: domain.manufactureYear,
      color: domain.color,
      categories: domain.categories,
      owner_type: domain.ownerType,
      owner_id: domain.ownerId,
      has_dual_control: domain.hasDualControl,
      is_regular: domain.isRegular,
      status: domain.status,
    };
  }
}

export const vehicleMapper = new VehicleMapper();
