import { instructorService } from '@/resources/services/instructor';
import { vehicleService } from '@/resources/services/vehicle';
import { useInstructorVehiclesViewModel } from './instructor-vehicles.view-model';
import { InstructorVehiclesView } from './instructor-vehicles.view';

export function InstructorVehiclesPage() {
  const viewModel = useInstructorVehiclesViewModel({
    instructorService,
    vehicleService,
  });

  return <InstructorVehiclesView {...viewModel} />;
}
