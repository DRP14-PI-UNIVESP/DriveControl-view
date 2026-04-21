export type IVehicleOwnerType = 'INSTRUCTOR' | 'STUDENT';
export type IVehicleStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface IVehicleDomainDTO {
  id: string;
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
  isRegular: boolean;
  status: IVehicleStatus;
}
