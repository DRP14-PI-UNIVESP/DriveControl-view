export type IVehicleOwnerType = 'INSTRUCTOR' | 'STUDENT';
export type IVehicleStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface IVehicleDomainDTO {
  id: string;
  plate: string;
  category: string;
  ownerType: IVehicleOwnerType;
  ownerId: string;
  hasDualControl: boolean;
  isRegular: boolean;
  status: IVehicleStatus;
}
