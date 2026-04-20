import type { IListVehiclesByOwnerParams } from './vehicle.type';

class VehicleQueryKeys {
  all() {
    return ['vehicles'] as const;
  }

  listByOwner(params: IListVehiclesByOwnerParams) {
    return [...this.all(), 'owner', params.ownerType, params.ownerId] as const;
  }

  detail(id: string) {
    return [...this.all(), 'detail', id] as const;
  }
}

export const vehicleQueryKeys = new VehicleQueryKeys();
