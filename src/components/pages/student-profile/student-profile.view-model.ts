import { useDisclosure } from '@mantine/hooks';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import { useAuth } from '@/contexts/auth/use-auth.hook';
import { studentQueryKeys } from '@/resources/services/student';
import { lessonQueryKeys } from '@/resources/services/lesson';
import type { IStudentProfilePageProps } from './student-profile.model';

export function useStudentProfileViewModel({ studentService, lessonService }: IStudentProfilePageProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isEditModalOpen, { open: openEditModal, close: closeEditModal }] = useDisclosure(false);

  const { data: student, isPending: isStudentLoading } = useQuery({
    queryKey: studentQueryKeys.me(),
    queryFn: () => studentService.getMe(),
    enabled: !!user,
  });

  const { data: lessons = [], isPending: isLessonsLoading } = useQuery({
    queryKey: lessonQueryKeys.byStudent(user?.id ?? ''),
    queryFn: () => lessonService.listByStudent(user?.id ?? ''),
    enabled: !!user?.id,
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

  const totalLessons = lessons.length;
  const completedLessons = lessons.filter((l) => l.status === 'COMPLETED');
  const averageRating =
    completedLessons.length > 0
      ? completedLessons.reduce((sum, l) => sum + (l.rating ?? 0), 0) / completedLessons.length
      : 0;
  const totalDriveMinutes = completedLessons.reduce((sum, l) => sum + l.durationMinutes, 0);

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
    stats: { totalLessons, completedLessons: completedLessons.length, averageRating, totalDriveMinutes },
  };
}
