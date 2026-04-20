import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Group,
  Modal,
  Paper,
  Select,
  SimpleGrid,
  Skeleton,
  Stack,
  Tabs,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconBook, IconChartBar, IconUser } from '@tabler/icons-react';
import type { IStudentProfileViewProps } from './student-profile.model';

const CATEGORY_OPTIONS = [
  { value: 'A', label: 'A — Motocicleta' },
  { value: 'B', label: 'B — Automóvel' },
  { value: 'AB', label: 'AB — Moto e Automóvel' },
  { value: 'C', label: 'C — Veículo de carga' },
  { value: 'D', label: 'D — Passageiros' },
  { value: 'E', label: 'E — Combinação veículos' },
];

const STATUS_COLOR: Record<string, string> = {
  SCHEDULED: 'blue',
  IN_PROGRESS: 'yellow',
  COMPLETED: 'green',
  CANCELLED: 'red',
};

const STATUS_LABEL: Record<string, string> = {
  SCHEDULED: 'Agendada',
  IN_PROGRESS: 'Em andamento',
  COMPLETED: 'Concluída',
  CANCELLED: 'Cancelada',
};

function EditProfileModal({
  opened,
  onClose,
  student,
  onSave,
  isSaving,
}: {
  opened: boolean;
  onClose: () => void;
  student: IStudentProfileViewProps['student'];
  onSave: IStudentProfileViewProps['updateStudent'];
  isSaving: boolean;
}) {
  const form = useForm({
    initialValues: {
      name: student?.name ?? '',
      desiredCategory: student?.desiredCategory ?? '',
    },
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Editar Perfil" centered>
      <form onSubmit={form.onSubmit((values) => onSave(values))}>
        <Flex direction="column" gap="md">
          <TextInput label="Nome" {...form.getInputProps('name')} />
          <Select
            label="Categoria desejada"
            data={CATEGORY_OPTIONS}
            {...form.getInputProps('desiredCategory')}
          />
          <Button type="submit" loading={isSaving}>
            Salvar alterações
          </Button>
        </Flex>
      </form>
    </Modal>
  );
}

export function StudentProfileView({
  student,
  lessons,
  isStudentLoading,
  isLessonsLoading,
  isEditModalOpen,
  openEditModal,
  closeEditModal,
  updateStudent,
  isUpdating,
  stats,
}: IStudentProfileViewProps) {
  return (
    <Container size="lg" py="xl">
      <EditProfileModal
        opened={isEditModalOpen}
        onClose={closeEditModal}
        student={student}
        onSave={updateStudent}
        isSaving={isUpdating}
      />

      <Tabs defaultValue="profile">
        <Tabs.List mb="xl">
          <Tabs.Tab value="profile" leftSection={<IconUser size={16} />}>
            Perfil
          </Tabs.Tab>
          <Tabs.Tab value="lessons" leftSection={<IconBook size={16} />}>
            Aulas
          </Tabs.Tab>
          <Tabs.Tab value="progress" leftSection={<IconChartBar size={16} />}>
            Progresso
          </Tabs.Tab>
        </Tabs.List>

        {/* Profile Tab */}
        <Tabs.Panel value="profile">
          {isStudentLoading ? (
            <Skeleton h={200} radius="md" />
          ) : (
            <Paper shadow="xs" radius="md" p="xl">
              <Group justify="space-between" mb="lg">
                <Title order={3}>Dados Pessoais</Title>
                <Button variant="outline" size="sm" onClick={openEditModal}>
                  Editar
                </Button>
              </Group>
              <Stack gap="sm">
                <Group>
                  <Text fw={600} w={160}>Nome:</Text>
                  <Text>{student?.name}</Text>
                </Group>
                <Group>
                  <Text fw={600} w={160}>E-mail:</Text>
                  <Text>{student?.email}</Text>
                </Group>
                <Group>
                  <Text fw={600} w={160}>CPF:</Text>
                  <Text>{student?.cpf}</Text>
                </Group>
                <Group>
                  <Text fw={600} w={160}>Categoria desejada:</Text>
                  <Badge>{student?.desiredCategory}</Badge>
                </Group>
              </Stack>
            </Paper>
          )}
        </Tabs.Panel>

        {/* Lessons Tab */}
        <Tabs.Panel value="lessons">
          <Stack gap="md">
            <Title order={3}>Histórico de Aulas</Title>
            {isLessonsLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} h={80} radius="md" />)
            ) : lessons.length === 0 ? (
              <Box ta="center" py={40}>
                <Text c="dimmed">Você ainda não possui aulas registradas.</Text>
              </Box>
            ) : (
              lessons.map((lesson) => (
                <Paper key={lesson.id} shadow="xs" radius="md" p="md" withBorder>
                  <Group justify="space-between">
                    <Stack gap={4}>
                      <Text fw={600}>{lesson.date} — {lesson.startTime}</Text>
                      <Text size="sm" c="dimmed">Instrutor: {lesson.instructorName}</Text>
                    </Stack>
                    <Group gap="sm">
                      {lesson.rating && <Text size="sm">⭐ {lesson.rating}/10</Text>}
                      <Badge color={STATUS_COLOR[lesson.status] ?? 'gray'}>
                        {STATUS_LABEL[lesson.status] ?? lesson.status}
                      </Badge>
                    </Group>
                  </Group>
                </Paper>
              ))
            )}
          </Stack>
        </Tabs.Panel>

        {/* Progress Tab */}
        <Tabs.Panel value="progress">
          <Stack gap="xl">
            <Title order={3}>Meu Progresso</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="blue">{stats.totalLessons}</Text>
                <Text size="sm" c="dimmed">Aulas agendadas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="green">{stats.completedLessons}</Text>
                <Text size="sm" c="dimmed">Aulas concluídas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="yellow">{stats.averageRating.toFixed(1)}</Text>
                <Text size="sm" c="dimmed">Média de avaliação</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="violet">{stats.totalDriveMinutes}min</Text>
                <Text size="sm" c="dimmed">Tempo total de direção</Text>
              </Paper>
            </SimpleGrid>
          </Stack>
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
}
