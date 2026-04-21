import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { instructorQueryKeys } from '@/resources/services/instructor';
import { vehicleQueryKeys } from '@/resources/services/vehicle';
import type { ICreateVehicleInput } from '@/resources/services/vehicle';
import type { IInstructorVehiclesPageProps } from './instructor-vehicles.model';

type ICreateInstructorVehicleFormInput = Pick<ICreateVehicleInput, 'plate' | 'renavam' | 'brand' | 'model' | 'manufactureYear' | 'color' | 'categories' | 'hasDualControl'>;

export function useInstructorVehiclesViewModel({
  vehicleService,
  instructorService,
}: IInstructorVehiclesPageProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: instructor } = useQuery({
    queryKey: instructorQueryKeys.detail(user?.id ?? ''),
    queryFn: () => instructorService.getById(user?.id ?? ''),
    enabled: !!user?.id,
  });

  const ownerId = instructor?.id ?? user?.id ?? '';

  const { data: vehicles = [], isPending: isVehiclesLoading } = useQuery({
    queryKey: vehicleQueryKeys.listByOwner({ ownerId, ownerType: 'INSTRUCTOR' }),
    queryFn: () =>
      vehicleService.listByOwner({
        ownerId,
        ownerType: 'INSTRUCTOR',
      }),
    enabled: !!ownerId,
  });

  const createVehicleMutation = useMutation({
    mutationFn: (input: ICreateInstructorVehicleFormInput) =>
      vehicleService.create({
        ...input,
        ownerId,
        ownerType: 'INSTRUCTOR',
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: vehicleQueryKeys.listByOwner({ ownerId, ownerType: 'INSTRUCTOR' }),
      });
      notifications.show({
        title: 'Veículo cadastrado',
        message: 'Seu veículo foi enviado para validação com sucesso.',
        color: 'green',
      });
    },
    onError: () => {
      notifications.show({
        title: 'Erro ao cadastrar',
        message: 'Não foi possível cadastrar o veículo. Tente novamente.',
        color: 'red',
      });
    },
  });

  const statusLabels = useMemo<Record<string, string>>(
    () => ({
      PENDING: 'Pendente',
      APPROVED: 'Aprovado',
      REJECTED: 'Rejeitado',
    }),
    [],
  );

  const statusColors = useMemo<Record<string, string>>(
    () => ({
      PENDING: 'yellow',
      APPROVED: 'green',
      REJECTED: 'red',
    }),
    [],
  );

  return {
    ownerId,
    vehicles,
    isVehiclesLoading,
    createVehicle: createVehicleMutation.mutate,
    isCreatingVehicle: createVehicleMutation.isPending,
    statusLabels,
    statusColors,
  };
}
