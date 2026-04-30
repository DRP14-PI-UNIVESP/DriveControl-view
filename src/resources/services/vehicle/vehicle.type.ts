import type { IVehicleOwnerType } from './dtos/vehicle.domain.dto';

export interface ICreateVehicleInput {
  plate: string;
  renavam: string;
  brand: string;
  model: string;
  manufactureYear: number;
  color: string;
  categories: string[];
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
