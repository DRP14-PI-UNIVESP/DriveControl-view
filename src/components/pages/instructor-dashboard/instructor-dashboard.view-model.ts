import { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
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

  const { data: instructor, isPending: isInstructorLoading } = useQuery({
    queryKey: instructorQueryKeys.detail(user?.id ?? ''),
    queryFn: () => instructorService.getById(user?.id ?? ''),
    enabled: !!user?.id,
  });

  const { data: lessons = [], isPending: isLessonsLoading } = useQuery({
    queryKey: lessonQueryKeys.byInstructor(user?.id ?? ''),
    queryFn: () => lessonService.listByInstructor(user?.id ?? ''),
    enabled: !!user?.id,
  });

  const updateMutation = useMutation({
    mutationFn: (input: { name?: string; category?: string }) =>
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

  const handleOpenCompleteModal = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    openCompleteModal();
  };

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
  };
}
