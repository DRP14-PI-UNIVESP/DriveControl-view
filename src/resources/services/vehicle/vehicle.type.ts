import type { IVehicleOwnerType } from './dtos/vehicle.domain.dto';

export interface ICreateVehicleInput {
  plate: string;
  category: string;
  ownerType: IVehicleOwnerType;
  ownerId: string;
  hasDualControl: boolean;
}

export interface IListVehiclesByOwnerParams {
  ownerId: string;
  ownerType: IVehicleOwnerType;
}

export interface IUpdateVehicleStatusInput {
  status: 'APPROVED' | 'REJECTED';
}
