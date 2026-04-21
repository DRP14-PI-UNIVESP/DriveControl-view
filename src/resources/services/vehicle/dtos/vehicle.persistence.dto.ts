export interface IVehiclePersistenceDTO {
  id: string;
  plate: string;
  renavam: string;
  brand: string;
  model: string;
  manufacture_year: number;
  color: string;
  categories: string[];
  owner_type: string;
  owner_id: string;
  has_dual_control: boolean;
  is_regular: boolean;
  status: string;
}
