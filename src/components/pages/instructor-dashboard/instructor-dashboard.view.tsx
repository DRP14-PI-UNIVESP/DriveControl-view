import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Group,
  Modal,
  NumberInput,
  Paper,
  MultiSelect,
  SimpleGrid,
  Skeleton,
  Stack,
  Tabs,
  Text,
  TextInput,
  Textarea,
  Title,
  ThemeIcon,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import {
  IconAlertCircle,
  IconBook,
  IconChartBar,
  IconCheck,
  IconShieldCheck,
  IconUser,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constant';
import type { IInstructorDashboardViewProps } from './instructor-dashboard.model';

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
  instructor,
  onSave,
  isSaving,
}: {
  opened: boolean;
  onClose: () => void;
  instructor: IInstructorDashboardViewProps['instructor'];
  onSave: IInstructorDashboardViewProps['updateInstructor'];
  isSaving: boolean;
}) {
  const form = useForm({
    initialValues: {
      name: instructor?.name ?? '',
      categories: instructor?.categories ?? [],
    },
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Editar Perfil" centered>
      <form onSubmit={form.onSubmit((v) => onSave(v))}>
        <Flex direction="column" gap="md">
          <TextInput label="Nome" {...form.getInputProps('name')} />
          <MultiSelect label="Categorias" data={CATEGORY_OPTIONS} {...form.getInputProps('categories')} />
          <Button type="submit" loading={isSaving}>Salvar alterações</Button>
        </Flex>
      </form>
    </Modal>
  );
}

function CompleteLessonModal({
  opened,
  onClose,
  lessonId,
  onComplete,
  isCompleting,
}: {
  opened: boolean;
  onClose: () => void;
  lessonId: string | null;
  onComplete: IInstructorDashboardViewProps['completeLesson'];
  isCompleting: boolean;
}) {
  const form = useForm({
    initialValues: { rating: 7, notes: '', difficulties: '' },
  });

  const handleSubmit = form.onSubmit((values) => {
    if (!lessonId) return;
    onComplete({
      id: lessonId,
      input: { rating: values.rating, notes: values.notes, difficulties: values.difficulties },
    });
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Registrar Aula" centered>
      <form onSubmit={handleSubmit}>
        <Flex direction="column" gap="md">
          <NumberInput
            label="Avaliação do aluno (1–10)"
            min={1}
            max={10}
            {...form.getInputProps('rating')}
          />
          <Textarea label="Observações" placeholder="Comentários gerais sobre a aula" {...form.getInputProps('notes')} />
          <Textarea label="Dificuldades" placeholder="Pontos a melhorar" {...form.getInputProps('difficulties')} />
          <Button type="submit" loading={isCompleting}>Confirmar aula</Button>
        </Flex>
      </form>
    </Modal>
  );
}

export function InstructorDashboardView({
  instructor,
  lessons,
  isInstructorLoading,
  isLessonsLoading,
  isEditModalOpen,
  openEditModal,
  closeEditModal,
  updateInstructor,
  isUpdating,
  isCompleteModalOpen,
  openCompleteModal,
  closeCompleteModal,
  selectedLessonId,
  completeLesson,
  isCompleting,
  stats,
}: IInstructorDashboardViewProps) {
  return (
    <Container size="lg" py="xl">
      <EditProfileModal
        opened={isEditModalOpen}
        onClose={closeEditModal}
        instructor={instructor}
        onSave={updateInstructor}
        isSaving={isUpdating}
      />
      <CompleteLessonModal
        opened={isCompleteModalOpen}
        onClose={closeCompleteModal}
        lessonId={selectedLessonId}
        onComplete={completeLesson}
        isCompleting={isCompleting}
      />

      <Tabs defaultValue="dashboard">
        <Tabs.List mb="xl">
          <Tabs.Tab value="dashboard" leftSection={<IconChartBar size={16} />}>Dashboard</Tabs.Tab>
          <Tabs.Tab value="profile" leftSection={<IconUser size={16} />}>Perfil</Tabs.Tab>
          <Tabs.Tab value="lessons" leftSection={<IconBook size={16} />}>Aulas</Tabs.Tab>
          <Tabs.Tab value="detran" leftSection={<IconShieldCheck size={16} />}>DETRAN</Tabs.Tab>
        </Tabs.List>

        {/* Dashboard Tab */}
        <Tabs.Panel value="dashboard">
          <Stack gap="xl">
            <Title order={3}>Visão Geral</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="blue">{stats.totalLessons}</Text>
                <Text size="sm" c="dimmed">Total de aulas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="green">{stats.completedLessons}</Text>
                <Text size="sm" c="dimmed">Aulas concluídas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="yellow">{stats.averageRating.toFixed(1)}</Text>
                <Text size="sm" c="dimmed">Avaliação média</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="teal">{stats.upcomingLessons}</Text>
                <Text size="sm" c="dimmed">Próximas aulas</Text>
              </Paper>
            </SimpleGrid>
            <Paper shadow="xs" radius="md" p="xl" ta="center">
              <Text size="xl" fw={700} c="violet">{stats.totalDriveMinutes}min</Text>
              <Text size="sm" c="dimmed">Tempo total de aulas ministradas</Text>
            </Paper>
          </Stack>
        </Tabs.Panel>

        {/* Profile Tab */}
        <Tabs.Panel value="profile">
          {isInstructorLoading ? (
            <Skeleton h={200} radius="md" />
          ) : (
            <Paper shadow="xs" radius="md" p="xl">
              <Group justify="space-between" mb="lg">
                <Title order={3}>Dados do Instrutor</Title>
                <Group>
                  <Button component={Link} to={ROUTES.INSTRUCTOR_VEHICLES} variant="light" size="sm">
                    Cadastrar veículo
                  </Button>
                  <Button variant="outline" size="sm" onClick={openEditModal}>Editar</Button>
                </Group>
              </Group>
              <Stack gap="sm">
                <Group><Text fw={600} w={180}>Nome:</Text><Text>{instructor?.name}</Text></Group>
                <Group><Text fw={600} w={180}>E-mail:</Text><Text>{instructor?.email}</Text></Group>
                <Group><Text fw={600} w={180}>Nº da CNH:</Text><Text>{instructor?.licenseNumber}</Text></Group>
                <Group><Text fw={600} w={180}>Categorias:</Text><Group gap={4}>{instructor?.categories.map((cat) => <Badge key={cat}>{cat}</Badge>)}</Group></Group>
                <Group><Text fw={600} w={180}>Status:</Text><Badge color="green">{instructor?.licenseStatus}</Badge></Group>
              </Stack>
            </Paper>
          )}
        </Tabs.Panel>

        {/* Lessons Tab */}
        <Tabs.Panel value="lessons">
          <Stack gap="md">
            <Title order={3}>Gerenciar Aulas</Title>
            {isLessonsLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} h={80} radius="md" />)
            ) : lessons.length === 0 ? (
              <Box ta="center" py={40}>
                <Text c="dimmed">Nenhuma aula registrada.</Text>
              </Box>
            ) : (
              lessons.map((lesson) => (
                <Paper key={lesson.id} shadow="xs" radius="md" p="md" withBorder>
                  <Group justify="space-between">
                    <Stack gap={4}>
                      <Text fw={600}>{lesson.date} — {lesson.startTime}</Text>
                      <Text size="sm" c="dimmed">Aluno: {lesson.studentName}</Text>
                    </Stack>
                    <Group gap="sm">
                      <Badge color={STATUS_COLOR[lesson.status] ?? 'gray'}>
                        {STATUS_LABEL[lesson.status] ?? lesson.status}
                      </Badge>
                      {lesson.status === 'SCHEDULED' && (
                        <Button
                          size="xs"
                          variant="light"
                          leftSection={<IconCheck size={14} />}
                          onClick={() => openCompleteModal(lesson.id)}
                        >
                          Registrar
                        </Button>
                      )}
                    </Group>
                  </Group>
                </Paper>
              ))
            )}
          </Stack>
        </Tabs.Panel>

        {/* DETRAN Tab */}
        <Tabs.Panel value="detran">
          <Stack gap="xl">
            <Title order={3}>Validação DETRAN (Simulado)</Title>
            <Paper shadow="xs" radius="md" p="xl">
              <Stack gap="md">
                <Group>
                  <ThemeIcon color="green" variant="light" size="lg">
                    <IconCheck size={18} />
                  </ThemeIcon>
                  <Stack gap={2}>
                    <Text fw={600}>CNH Válida</Text>
                    <Text size="sm" c="dimmed">Habilitação verificada e ativa no sistema</Text>
                  </Stack>
                </Group>
                <Group>
                  <ThemeIcon color="green" variant="light" size="lg">
                    <IconShieldCheck size={18} />
                  </ThemeIcon>
                  <Stack gap={2}>
                    <Text fw={600}>Credenciamento Ativo</Text>
                    <Text size="sm" c="dimmed">Instrutor credenciado para ensino de direção</Text>
                  </Stack>
                </Group>
                <Group>
                  <ThemeIcon color="blue" variant="light" size="lg">
                    <IconAlertCircle size={18} />
                  </ThemeIcon>
                  <Stack gap={2}>
                    <Text fw={600}>Categorias: {instructor?.categories.join(', ') ?? '—'}</Text>
                    <Text size="sm" c="dimmed">Autorizado para ensinar veículos desta categoria</Text>
                  </Stack>
                </Group>
                <Paper bg="yellow.0" p="sm" radius="md" mt="sm">
                  <Text size="xs" c="dimmed">
                    ⚠️ Esta validação é simulada para fins acadêmicos. Em produção, seria integrada
                    aos sistemas oficiais do SENATRAN/DETRAN via API autorizada.
                  </Text>
                </Paper>
              </Stack>
            </Paper>
          </Stack>
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
}
