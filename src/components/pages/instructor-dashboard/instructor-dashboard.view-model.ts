import { useMemo, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import dayjs from 'dayjs';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { instructorQueryKeys } from '@/resources/services/instructor';
import { lessonQueryKeys } from '@/resources/services/lesson';
import { availabilityQueryKeys } from '@/resources/services/availability';
import { vehicleQueryKeys } from '@/resources/services/vehicle';
import type { ICompleteLessonInput, ICreateLessonByInstructorInput } from '@/resources/services/lesson';
import type { ICreateAvailabilityInput, IAvailabilityDomainDTO } from '@/resources/services/availability';
import type { IInstructorDashboardPageProps } from './instructor-dashboard.model';

export function useInstructorDashboardViewModel({
  instructorService,
  lessonService,
  vehicleService,
  availabilityService,
}: IInstructorDashboardPageProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [isEditModalOpen, { open: openEditModal, close: closeEditModal }] = useDisclosure(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [isCompleteModalOpen, { open: openCompleteModal, close: closeCompleteModal }] = useDisclosure(false);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<string>(dayjs().format('YYYY-MM-DD'));
  const [selectedAvailability, setSelectedAvailability] = useState<IAvailabilityDomainDTO | null>(null);
  const [isOpenSlotModalOpen, { open: openOpenSlotModal, close: closeOpenSlotModal }] = useDisclosure(false);
  const [isScheduleLessonModalOpen, { open: openScheduleLessonModal, close: closeScheduleLessonModal }] = useDisclosure(false);

  const { data: instructor, isPending: isInstructorLoading } = useQuery({
    queryKey: instructorQueryKeys.me(),
    queryFn: () => instructorService.getMe(),
    enabled: !!user?.id,
  });

  const { data: lessons = [], isPending: isLessonsLoading } = useQuery({
    queryKey: lessonQueryKeys.byInstructor(user?.id ?? ''),
    queryFn: () => lessonService.listByInstructor(user?.id ?? ''),
    enabled: !!user?.id,
  });

  const { data: availabilities = [], isPending: isAvailabilitiesLoading } = useQuery({
    queryKey: availabilityQueryKeys.byInstructor(instructor?.id ?? ''),
    queryFn: () => availabilityService.listByInstructor(instructor?.id ?? ''),
    enabled: !!instructor?.id,
  });

  const { data: vehicles = [] } = useQuery({
    queryKey: vehicleQueryKeys.listByOwner({ ownerType: 'INSTRUCTOR', ownerId: instructor?.id ?? '' }),
    queryFn: () => vehicleService.listByOwner({ ownerType: 'INSTRUCTOR', ownerId: instructor?.id ?? '' }),
    enabled: !!instructor?.id,
  });

  const updateMutation = useMutation({
    mutationFn: (input: { name?: string; categories?: string[] }) =>
      instructorService.update(instructor?.id ?? '', input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: instructorQueryKeys.detail(user?.id ?? '') });
      notifications.show({ title: 'Perfil atualizado', message: 'Seus dados foram salvos.', color: 'green' });
      closeEditModal();
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível atualizar o perfil.', color: 'red' });
    },
  });

  const completeMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: ICompleteLessonInput }) =>
      lessonService.complete(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.byInstructor(user?.id ?? '') });
      notifications.show({ title: 'Aula registrada', message: 'A aula foi concluída com sucesso.', color: 'green' });
      closeCompleteModal();
      setSelectedLessonId(null);
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível registrar a aula.', color: 'red' });
    },
  });

  const createAvailabilityMutation = useMutation({
    mutationFn: (input: ICreateAvailabilityInput) => availabilityService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: availabilityQueryKeys.byInstructor(instructor?.id ?? '') });
      notifications.show({ title: 'Horário aberto', message: 'Disponibilidade criada com sucesso.', color: 'green' });
      closeOpenSlotModal();
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível criar a disponibilidade.', color: 'red' });
    },
  });

  const deleteAvailabilityMutation = useMutation({
    mutationFn: (id: string) => availabilityService.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: availabilityQueryKeys.byInstructor(instructor?.id ?? '') });
      notifications.show({ title: 'Horário removido', message: 'Disponibilidade removida.', color: 'blue' });
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível remover a disponibilidade.', color: 'red' });
    },
  });

  const createLessonByInstructorMutation = useMutation({
    mutationFn: (input: ICreateLessonByInstructorInput) => lessonService.createByInstructor(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.byInstructor(user?.id ?? '') });
      void queryClient.invalidateQueries({ queryKey: availabilityQueryKeys.byInstructor(instructor?.id ?? '') });
      notifications.show({ title: 'Aula agendada', message: 'A aula foi agendada com sucesso.', color: 'green' });
      closeScheduleLessonModal();
      setSelectedAvailability(null);
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível agendar a aula.', color: 'red' });
    },
  });

  const handleOpenCompleteModal = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    openCompleteModal();
  };

  const handleOpenScheduleLessonModal = (availability: IAvailabilityDomainDTO) => {
    setSelectedAvailability(availability);
    openScheduleLessonModal();
  };

  const datesWithAvailability = useMemo(
    () => new Set(availabilities.map((a) => a.date)),
    [availabilities],
  );

  const selectedDateAvailabilities = useMemo(
    () => (selectedDate ? availabilities.filter((a) => a.date === selectedDate) : []),
    [availabilities, selectedDate],
  );

  const completedLessons = lessons.filter((l) => l.status === 'COMPLETED');
  const averageRating =
    completedLessons.length > 0
      ? completedLessons.reduce((sum, l) => sum + (l.rating ?? 0), 0) / completedLessons.length
      : 0;
  const totalDriveMinutes = completedLessons.reduce((sum, l) => sum + l.durationMinutes, 0);
  const upcomingLessons = lessons.filter((l) => l.status === 'SCHEDULED');

  return {
    instructor,
    lessons,
    isInstructorLoading,
    isLessonsLoading,
    isEditModalOpen,
    openEditModal,
    closeEditModal,
    updateInstructor: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    isCompleteModalOpen,
    openCompleteModal: handleOpenCompleteModal,
    closeCompleteModal,
    selectedLessonId,
    completeLesson: completeMutation.mutate,
    isCompleting: completeMutation.isPending,
    stats: {
      totalLessons: lessons.length,
      completedLessons: completedLessons.length,
      averageRating,
      totalDriveMinutes,
      upcomingLessons: upcomingLessons.length,
    },
    selectedDate,
    setSelectedDate,
    calendarMonth,
    setCalendarMonth,
    availabilities,
    isAvailabilitiesLoading,
    vehicles,
    datesWithAvailability,
    selectedDateAvailabilities,
    selectedAvailability,
    isOpenSlotModalOpen,
    openOpenSlotModal,
    closeOpenSlotModal,
    isScheduleLessonModalOpen,
    openScheduleLessonModal: handleOpenScheduleLessonModal,
    closeScheduleLessonModal,
    createAvailability: createAvailabilityMutation.mutate,
    isCreatingAvailability: createAvailabilityMutation.isPending,
    deleteAvailability: deleteAvailabilityMutation.mutate,
    isDeletingAvailability: deleteAvailabilityMutation.isPending,
    createLessonByInstructor: createLessonByInstructorMutation.mutate,
    isCreatingLesson: createLessonByInstructorMutation.isPending,
  };
}
