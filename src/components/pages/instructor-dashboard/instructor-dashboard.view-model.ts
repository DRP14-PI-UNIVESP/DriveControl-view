import { useMemo, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import dayjs from 'dayjs';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { instructorQueryKeys } from '@/resources/services/instructor';
import { lessonQueryKeys } from '@/resources/services/lesson';
import type { ICompleteLessonInput } from '@/resources/services/lesson';
import type { IInstructorDashboardPageProps } from './instructor-dashboard.model';

export function useInstructorDashboardViewModel({
  instructorService,
  lessonService,
}: IInstructorDashboardPageProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [isEditModalOpen, { open: openEditModal, close: closeEditModal }] = useDisclosure(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [isCompleteModalOpen, { open: openCompleteModal, close: closeCompleteModal }] = useDisclosure(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<string>(dayjs().format('YYYY-MM-DD'));

  const { data: instructor, isPending: isInstructorLoading } = useQuery({
    queryKey: instructorQueryKeys.me(),
    queryFn: () => instructorService.getMe(),
    enabled: !!user?.id,
  });

  const { data: lessons = [], isPending: isLessonsLoading } = useQuery({
    queryKey: lessonQueryKeys.byInstructor(instructor?.id ?? ''),
    queryFn: () => lessonService.listByInstructor(instructor?.id ?? ''),
    enabled: !!instructor?.id,
  });

  const updateMutation = useMutation({
    mutationFn: (input: { name?: string; categories?: string[]; phone?: string; location?: string }) =>
      instructorService.update(instructor?.id ?? '', input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: instructorQueryKeys.me() });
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
      void queryClient.invalidateQueries({ queryKey: lessonQueryKeys.byInstructor(instructor?.id ?? '') });
      notifications.show({ title: 'Aula registrada', message: 'A aula foi concluída com sucesso.', color: 'green' });
      closeCompleteModal();
      setSelectedLessonId(null);
    },
    onError: () => {
      notifications.show({ title: 'Erro', message: 'Não foi possível registrar a aula.', color: 'red' });
    },
  });

  const handleOpenCompleteModal = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    openCompleteModal();
  };

  const datesWithLessons = useMemo(
    () => new Set(
      lessons
        .filter((l) => l.status === 'SCHEDULED' || l.status === 'IN_PROGRESS')
        .map((l) => l.date),
    ),
    [lessons],
  );

  const selectedDateLessons = useMemo(
    () => (selectedDate ? lessons.filter((l) => l.date === selectedDate) : []),
    [lessons, selectedDate],
  );

  const completedLessons = lessons.filter((l) => l.status === 'COMPLETED');
  const cancelledLessons = lessons.filter((l) => l.status === 'CANCELLED');
  const upcomingLessons = lessons.filter((l) => l.status === 'SCHEDULED');
  const uniqueStudents = new Set(
    lessons.filter((l) => l.status !== 'CANCELLED').map((l) => l.studentId),
  ).size;
  const averageRating =
    completedLessons.length > 0
      ? completedLessons.reduce((sum, l) => sum + (l.rating ?? 0), 0) / completedLessons.length
      : 0;
  const totalDriveMinutes = completedLessons.reduce((sum, l) => sum + l.durationMinutes, 0);

  // ── Análise de dados ──

  // Aulas por mês (concluídas vs canceladas)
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

  // Horários mais procurados
  const popularTimes = useMemo(() => {
    const map: Record<string, number> = {};
    lessons.filter((l) => l.status !== 'CANCELLED').forEach((l) => {
      const hour = l.startTime.slice(0, 5);
      map[hour] = (map[hour] ?? 0) + 1;
    });
    return Object.entries(map)
      .map(([horario, aulas]) => ({ horario, aulas }))
      .sort((a, b) => a.horario.localeCompare(b.horario));
  }, [lessons]);

  // Evolução da avaliação (média por mês)
  const ratingOverTime = useMemo(() => {
    const map: Record<string, { sum: number; count: number }> = {};
    completedLessons.forEach((l) => {
      if (l.studentRating == null) return;
      const month = dayjs(l.date).format('MMM/YY');
      if (!map[month]) map[month] = { sum: 0, count: 0 };
      map[month].sum += l.studentRating;
      map[month].count++;
    });
    return Object.entries(map)
      .map(([month, v]) => ({ month, media: Number((v.sum / v.count).toFixed(1)) }))
      .sort((a, b) => dayjs(a.month, 'MMM/YY').valueOf() - dayjs(b.month, 'MMM/YY').valueOf());
  }, [completedLessons]);

  // Taxa de cancelamento
  const cancellationRate = lessons.length > 0
    ? Number(((cancelledLessons.length / lessons.length) * 100).toFixed(1))
    : 0;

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
      totalLessons: upcomingLessons.length + completedLessons.length,
      completedLessons: completedLessons.length,
      cancelledLessons: cancelledLessons.length,
      uniqueStudents,
      averageRating,
      totalDriveMinutes,
      upcomingLessons: upcomingLessons.length,
      cancellationRate,
    },
    analytics: {
      lessonsByMonth,
      popularTimes,
      ratingOverTime,
    },
    selectedDate,
    setSelectedDate,
    calendarMonth,
    setCalendarMonth,
    datesWithLessons,
    selectedDateLessons,
  };
}
