import { useMemo, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { notifications } from '@mantine/notifications';
import dayjs from 'dayjs';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { studentQueryKeys } from '@/resources/services/student';
import { lessonQueryKeys } from '@/resources/services/lesson';
import { instructorQueryKeys } from '@/resources/services/instructor';
import { vehicleQueryKeys } from '@/resources/services/vehicle';
import type { ICreateLessonInput, IRescheduleLessonInput } from '@/resources/services/lesson';
import type { IRateLessonInput } from '@/resources/services/lesson/lesson.type';
import type { ICreateVehicleInput } from '@/resources/services/vehicle';
import type { IVehicleDomainDTO } from '@/resources/services/vehicle/dtos/vehicle.domain.dto';
import type { IStudentProfilePageProps } from './student-profile.model';

export function useStudentProfileViewModel({
  studentService,
  lessonService,
  instructorService,
  vehicleService,
}: IStudentProfilePageProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [isEditModalOpen, { open: openEditModal, close: closeEditModal }] = useDisclosure(false);
  const [selectedBookingInstructorId, setSelectedBookingInstructorId] = useState<string | null>(null);
  const [bookingDate, setBookingDate] = useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<string>(dayjs().format('YYYY-MM-DD'));
  const [vehicleOwnerType, setVehicleOwnerType] = useState<'INSTRUCTOR' | 'STUDENT'>('INSTRUCTOR');
  const [isRegisterVehicleModalOpen, { open: openRegisterVehicleModal, close: closeRegisterVehicleModal }] = useDisclosure(false);
  const [isRescheduleModalOpen, { open: openRescheduleModal, close: closeRescheduleModal }] = useDisclosure(false);
  const [reschedulingLessonId, setReschedulingLessonId] = useState<string | null>(null);
  const [isCancelModalOpen, { open: openCancelModal, close: closeCancelModal }] = useDisclosure(false);
  const [cancellingLessonId, setCancellingLessonId] = useState<string | null>(null);
  const [isRateModalOpen, { open: openRateModal, close: closeRateModal }] = useDisclosure(false);
  const [ratingLessonId, setRatingLessonId] = useState<string | null>(null);

  const { data: student, isPending: isStudentLoading } = useQuery({
    queryKey: studentQueryKeys.me(),
    queryFn: () => studentService.getMe(),
    enabled: !!user,
  });

  const { data: lessons = [], isPending: isLessonsLoading } = useQuery({
    queryKey: lessonQueryKeys.byStudent(student?.id ?? ''),
    queryFn: () => lessonService.listByStudent(student!.id),
    enabled: !!student?.id,
  });

  const { data: instructors = [] } = useQuery({
    queryKey: instructorQueryKeys.list({ category: student?.desiredCategory }),
    queryFn: () => instructorService.list({ category: student?.desiredCategory }),
    enabled: !!student?.desiredCategory,
  });

  const { data: bookedTimes = [] } = useQuery({
    queryKey: lessonQueryKeys.bookedTimes(selectedBookingInstructorId ?? '', bookingDate ?? ''),
    queryFn: () => lessonService.getBookedTimes(selectedBookingInstructorId!, bookingDate!),
    enabled: !!selectedBookingInstructorId && !!bookingDate,
  });

  const { data: instructorVehicles = [] } = useQuery({
    queryKey: vehicleQueryKeys.listByOwner({ ownerType: 'INSTRUCTOR', ownerId: selectedBookingInstructorId ?? '' }),
    queryFn: () => vehicleService.listByOwner({ ownerType: 'INSTRUCTOR', ownerId: selectedBookingInstructorId! }),
    enabled: !!selectedBookingInstructorId,
  });

  const { data: studentVehicles = [], refetch: refetchStudentVehicles } = useQuery({
    queryKey: vehicleQueryKeys.listByOwner({ ownerType: 'STUDENT', ownerId: student?.id ?? '' }),
    queryFn: () => vehicleService.listByOwner({ ownerType: 'STUDENT', ownerId: student!.id }),
    enabled: !!student?.id,
    staleTime: 0,
  });

  const updateMutation = useMutation({
    mutationFn: (input: { name?: string; desiredCategory?: string }) =>
      studentService.update(student?.id ?? '', input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentQueryKeys.me() });
      notifications.show({ title: 'Perfil atualizado', message: 'Seus dados foram salvos.', color: 'green' });
      closeEditModal();
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível atualizar o perfil.', color: 'red' });
    },
  });

  const registerVehicleMutation = useMutation({
    mutationFn: (input: ICreateVehicleInput) => vehicleService.create(input),
    onSuccess: (newVehicle) => {
      const studentVehiclesKey = vehicleQueryKeys.listByOwner({ ownerType: 'STUDENT', ownerId: student?.id ?? '' });
      queryClient.setQueryData<IVehicleDomainDTO[]>(studentVehiclesKey, (old) => [...(old ?? []), newVehicle]);
      void queryClient.refetchQueries({ queryKey: studentVehiclesKey });
      notifications.show({ title: 'Veículo cadastrado!', message: 'Veículo registrado e aprovado para uso.', color: 'green' });
      closeRegisterVehicleModal();
    },
    onError: (error) => {
      if (!axios.isAxiosError(error)) {
        notifications.show({ title: 'Erro', message: 'Não foi possível cadastrar o veículo.', color: 'red' });
        return;
      }
      const data = error.response?.data as { message?: string; errors?: { field: string; message: string }[] } | undefined;
      if (data?.errors?.length) {
        const detail = data.errors.map((e) => `${e.field}: ${e.message}`).join(' | ');
        notifications.show({ title: 'Erro de validação', message: detail, color: 'red' });
        return;
      }
      const backendMsg = data?.message ?? '';
      const ptMessage = backendMsg.includes('Plate')
        ? 'Esta placa já está cadastrada no sistema.'
        : backendMsg.includes('RENAVAM')
          ? 'Este RENAVAM já está cadastrado no sistema.'
          : 'Não foi possível cadastrar o veículo.';
      notifications.show({ title: 'Erro', message: ptMessage, color: 'red' });
    },
  });

  const cancelLessonMutation = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => lessonService.cancel(id, reason),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.byStudent(student?.id ?? '') });
      notifications.show({ title: 'Aula cancelada', message: 'Sua aula foi cancelada.', color: 'orange' });
      closeCancelModal();
      setCancellingLessonId(null);
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível cancelar a aula.', color: 'red' });
    },
  });

  const rescheduleLessonMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: IRescheduleLessonInput }) =>
      lessonService.reschedule(id, input),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.all() });
      // Refetch booked times for the new date (from the reschedule) and for the current booking form date
      const rescheduledLesson = lessons.find((l) => l.id === reschedulingLessonId);
      if (rescheduledLesson && selectedBookingInstructorId) {
        void queryClient.refetchQueries({
          queryKey: lessonQueryKeys.bookedTimes(rescheduledLesson.instructorId, variables.input.date),
        });
        if (bookingDate) {
          void queryClient.refetchQueries({
            queryKey: lessonQueryKeys.bookedTimes(selectedBookingInstructorId, bookingDate),
          });
        }
      }
      notifications.show({ title: 'Aula reagendada!', message: 'Sua aula foi reagendada com sucesso.', color: 'green' });
      closeRescheduleModal();
      setReschedulingLessonId(null);
    },
    onError: (error) => {
      const msg = axios.isAxiosError(error) ? (error.response?.data?.message as string | undefined) : undefined;
      notifications.show({ title: 'Erro', message: msg ?? 'Não foi possível reagendar a aula.', color: 'red' });
    },
  });

  const rateLessonMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: IRateLessonInput }) => lessonService.rate(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.byStudent(student?.id ?? '') });
      notifications.show({ title: 'Avaliação enviada!', message: 'Obrigado por avaliar o instrutor.', color: 'green' });
      closeRateModal();
      setRatingLessonId(null);
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível enviar a avaliação.', color: 'red' });
    },
  });

  const bookLessonMutation = useMutation({
    mutationFn: (input: ICreateLessonInput) => lessonService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.all() });
      void queryClient.refetchQueries({
        queryKey: lessonQueryKeys.bookedTimes(selectedBookingInstructorId ?? '', bookingDate ?? ''),
      });
      notifications.show({ title: 'Aula agendada!', message: 'Sua aula foi agendada com sucesso.', color: 'green' });
    },
    onError: (error) => {
      const msg = axios.isAxiosError(error) ? (error.response?.data?.message as string | undefined) : undefined;
      notifications.show({ title: 'Erro', message: msg ?? 'Não foi possível agendar a aula.', color: 'red' });
    },
  });

  const datesWithMyLessons = useMemo(
    () => new Set(lessons.filter((l) => l.status === 'SCHEDULED').map((l) => l.date)),
    [lessons],
  );

  const scheduledLessons = lessons.filter((l) => l.status === 'SCHEDULED' || l.status === 'IN_PROGRESS');
  const completedLessons = lessons.filter((l) => l.status === 'COMPLETED');
  const cancelledLessons = lessons.filter((l) => l.status === 'CANCELLED');
  const averageRating =
    completedLessons.length > 0
      ? completedLessons.reduce((sum, l) => sum + (l.rating ?? 0), 0) / completedLessons.length
      : 0;
  const totalDriveMinutes = completedLessons.reduce((sum, l) => sum + l.durationMinutes, 0);

  // ── Análise de dados do aluno ──

  // Aulas por mês
  const lessonsByMonth = useMemo(() => {
    const map: Record<string, { month: string; concluidas: number; canceladas: number }> = {};
    lessons.forEach((l) => {
      const month = dayjs(l.date).format('MMM/YY');
      if (!map[month]) map[month] = { month, concluidas: 0, canceladas: 0 };
      if (l.status === 'COMPLETED') map[month].concluidas++;
      else if (l.status === 'CANCELLED') map[month].canceladas++;
    });
    return Object.values(map).sort((a, b) =>
      dayjs(a.month, 'MMM/YY').valueOf() - dayjs(b.month, 'MMM/YY').valueOf(),
    );
  }, [lessons]);

  // Evolução das notas recebidas do instrutor
  const ratingHistory = useMemo(() => {
    return completedLessons
      .filter((l) => l.rating != null)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((l) => ({
        data: dayjs(l.date).format('DD/MM'),
        nota: l.rating!,
        instrutor: l.instructorName,
      }));
  }, [completedLessons]);

  return {
    student,
    lessons,
    isStudentLoading,
    isLessonsLoading,
    isEditModalOpen,
    openEditModal,
    closeEditModal,
    updateStudent: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    stats: { scheduledLessons: scheduledLessons.length, completedLessons: completedLessons.length, cancelledLessons: cancelledLessons.length, averageRating, totalDriveMinutes },
    analytics: { lessonsByMonth, ratingHistory },
    instructors,
    bookedTimes,
    instructorVehicles,
    studentVehicles,
    selectedBookingInstructorId,
    setSelectedBookingInstructorId,
    vehicleOwnerType,
    setVehicleOwnerType,
    isRegisterVehicleModalOpen,
    openRegisterVehicleModal,
    closeRegisterVehicleModal,
    registerVehicle: registerVehicleMutation.mutate,
    isRegisteringVehicle: registerVehicleMutation.isPending,
    refetchStudentVehicles,
    bookingDate,
    setBookingDate,
    calendarMonth,
    setCalendarMonth,
    datesWithMyLessons,
    cancelLesson: cancelLessonMutation.mutate,
    isCancelling: cancelLessonMutation.isPending,
    isCancelModalOpen,
    openCancelModal,
    closeCancelModal,
    cancellingLessonId,
    setCancellingLessonId,
    isRescheduleModalOpen,
    openRescheduleModal,
    closeRescheduleModal,
    reschedulingLessonId,
    setReschedulingLessonId,
    rescheduleLesson: rescheduleLessonMutation.mutate,
    isRescheduling: rescheduleLessonMutation.isPending,
    bookLesson: bookLessonMutation.mutate,
    isBooking: bookLessonMutation.isPending,
    rateLesson: rateLessonMutation.mutate,
    isRating: rateLessonMutation.isPending,
    isRateModalOpen,
    openRateModal,
    closeRateModal,
    ratingLessonId,
    setRatingLessonId,
  };
}
