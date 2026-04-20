import type { InstructorService } from '@/resources/services/instructor';
import type { VehicleService } from '@/resources/services/vehicle';
import type { useInstructorVehiclesViewModel } from './instructor-vehicles.view-model';

export interface IInstructorVehiclesPageProps {
  vehicleService: VehicleService;
  instructorService: InstructorService;
}

export type IInstructorVehiclesViewProps = ReturnType<typeof useInstructorVehiclesViewModel>;
