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
import { DatePicker } from '@mantine/dates';
import { useEffect } from 'react';
import dayjs from 'dayjs';
import {
  IconAlertCircle,
  IconBook,
  IconCalendar,
  IconChartBar,
  IconCheck,
  IconReportAnalytics,
  IconShieldCheck,
  IconUser,
} from '@tabler/icons-react';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { Link, useSearchParams } from 'react-router-dom';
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

function parseLocation(location?: string | null): { cep: string; street: string } {
  if (!location) {
    return { cep: '', street: '' };
  }

  const structuredMatch = location.match(/^CEP:\s*(.+?)\s*\|\s*Rua:\s*(.+)$/i);
  if (structuredMatch) {
    return {
      cep: structuredMatch[1]?.trim() ?? '',
      street: structuredMatch[2]?.trim() ?? '',
    };
  }

  return {
    cep: '',
    street: location.trim(),
  };
}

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
  const parsedLocation = parseLocation(instructor?.location);

  const form = useForm({
    initialValues: {
      name: instructor?.name ?? '',
      email: instructor?.email ?? '',
      licenseNumber: instructor?.licenseNumber ?? '',
      phone: instructor?.phone ?? '',
      categories: instructor?.categories ?? [],
      lessonLocationCep: parsedLocation.cep,
      lessonLocationStreet: parsedLocation.street,
    },
  });

  useEffect(() => {
    const currentLocation = parseLocation(instructor?.location);
    form.setValues({
      name: instructor?.name ?? '',
      email: instructor?.email ?? '',
      licenseNumber: instructor?.licenseNumber ?? '',
      phone: instructor?.phone ?? '',
      categories: instructor?.categories ?? [],
      lessonLocationCep: currentLocation.cep,
      lessonLocationStreet: currentLocation.street,
    });
    form.resetDirty();
  }, [instructor, opened]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Modal opened={opened} onClose={onClose} title="Editar Perfil" centered>
      <form
        onSubmit={form.onSubmit((v) => onSave({
          name: v.name,
          categories: v.categories,
          phone: v.phone,
          location: `CEP: ${v.lessonLocationCep.trim()} | Rua: ${v.lessonLocationStreet.trim()}`,
        }))}
      >
        <Flex direction="column" gap="md">
          <TextInput label="Nome" {...form.getInputProps('name')} />
          <TextInput label="E-mail" disabled {...form.getInputProps('email')} />
          <TextInput label="Nº da CNH" disabled {...form.getInputProps('licenseNumber')} />
          <TextInput label="Telefone" {...form.getInputProps('phone')} />
          <MultiSelect label="Categorias" data={CATEGORY_OPTIONS} {...form.getInputProps('categories')} />
          <Paper withBorder radius="md" p="md">
            <Stack gap="sm">
              <Title order={5}>Local das aulas</Title>
              <TextInput label="CEP" placeholder="00000-000" {...form.getInputProps('lessonLocationCep')} />
              <TextInput label="Rua" placeholder="Nome da rua" {...form.getInputProps('lessonLocationStreet')} />
            </Stack>
          </Paper>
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
          <NumberInput label="Avaliação do aluno (1–10)" min={1} max={10} {...form.getInputProps('rating')} />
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
  analytics,
  selectedDate,
  setSelectedDate,
  calendarMonth,
  setCalendarMonth,
  datesWithLessons,
  selectedDateLessons,
}: IInstructorDashboardViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') ?? 'dashboard';
  const lessonLocation = parseLocation(instructor?.location);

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

      <Tabs value={activeTab} onChange={(tab) => setSearchParams(tab ? { tab } : {})}>

        <Tabs.List mb="xl">
          <Tabs.Tab value="dashboard" leftSection={<IconChartBar size={16} />}>Dashboard</Tabs.Tab>
          <Tabs.Tab value="analytics" leftSection={<IconReportAnalytics size={16} />}>Análises</Tabs.Tab>
          <Tabs.Tab value="profile" leftSection={<IconUser size={16} />}>Perfil</Tabs.Tab>
          <Tabs.Tab value="calendar" leftSection={<IconCalendar size={16} />}>Agenda</Tabs.Tab>
          <Tabs.Tab value="lessons" leftSection={<IconBook size={16} />}>Aulas</Tabs.Tab>
          <Tabs.Tab value="detran" leftSection={<IconShieldCheck size={16} />}>DETRAN</Tabs.Tab>
        </Tabs.List>

        {/* Dashboard Tab */}
        <Tabs.Panel value="dashboard">
          <Stack gap="xl">
            <Title order={3}>Visão Geral</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 6 }} spacing="md">
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="blue">{stats.totalLessons}</Text>
                <Text size="sm" c="dimmed">Total de aulas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="teal">{stats.upcomingLessons}</Text>
                <Text size="sm" c="dimmed">Próximas aulas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="green">{stats.completedLessons}</Text>
                <Text size="sm" c="dimmed">Aulas concluídas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="red">{stats.cancelledLessons}</Text>
                <Text size="sm" c="dimmed">Aulas canceladas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="yellow">{stats.averageRating.toFixed(1)}</Text>
                <Text size="sm" c="dimmed">Avaliação média</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="grape">{stats.uniqueStudents}</Text>
                <Text size="sm" c="dimmed">Alunos atendidos</Text>
              </Paper>
            </SimpleGrid>
            <Paper shadow="xs" radius="md" p="xl" ta="center">
              <Text size="xl" fw={700} c="violet">{stats.totalDriveMinutes}min</Text>
              <Text size="sm" c="dimmed">Tempo total de aulas ministradas</Text>
            </Paper>
          </Stack>
        </Tabs.Panel>

        {/* Analytics Tab */}
        <Tabs.Panel value="analytics">
          <Stack gap="xl">
            <Title order={3}>Análise de Dados</Title>

            {/* KPIs resumo */}
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c={stats.cancellationRate > 30 ? 'red' : 'green'}>
                  {stats.cancellationRate}%
                </Text>
                <Text size="sm" c="dimmed">Taxa de cancelamento</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="blue">
                  {Math.floor(stats.totalDriveMinutes / 60)}h {stats.totalDriveMinutes % 60}min
                </Text>
                <Text size="sm" c="dimmed">Horas de aula ministradas</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="yellow">
                  {stats.averageRating.toFixed(1)} / 10
                </Text>
                <Text size="sm" c="dimmed">Avaliação média dos alunos</Text>
              </Paper>
            </SimpleGrid>

            {/* Aulas por mês */}
            <Paper shadow="xs" radius="md" p="xl">
              <Title order={5} mb="md">Aulas por mês (concluídas vs canceladas)</Title>
              {analytics.lessonsByMonth.length === 0 ? (
                <Text c="dimmed" ta="center" py="xl">Sem dados suficientes</Text>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analytics.lessonsByMonth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <RechartsTooltip />
                    <Legend />
                    <Bar dataKey="concluidas" name="Concluídas" fill="#40c057" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="canceladas" name="Canceladas" fill="#fa5252" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </Paper>

            {/* Horários mais procurados */}
            <Paper shadow="xs" radius="md" p="xl">
              <Title order={5} mb="md">Horários mais procurados</Title>
              {analytics.popularTimes.length === 0 ? (
                <Text c="dimmed" ta="center" py="xl">Sem dados suficientes</Text>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analytics.popularTimes}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="horario" />
                    <YAxis allowDecimals={false} />
                    <RechartsTooltip />
                    <Bar dataKey="aulas" name="Aulas" fill="#228be6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </Paper>

            {/* Evolução da avaliação */}
            <Paper shadow="xs" radius="md" p="xl">
              <Title order={5} mb="md">Evolução da avaliação dos alunos</Title>
              {analytics.ratingOverTime.length === 0 ? (
                <Text c="dimmed" ta="center" py="xl">Nenhuma avaliação recebida ainda</Text>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analytics.ratingOverTime}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 5]} />
                    <RechartsTooltip />
                    <Line type="monotone" dataKey="media" name="Média" stroke="#f59f00" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Paper>

            {/* Distribuição de status */}
            <Paper shadow="xs" radius="md" p="xl">
              <Title order={5} mb="md">Distribuição de aulas por status</Title>
              {stats.totalLessons + stats.cancelledLessons === 0 ? (
                <Text c="dimmed" ta="center" py="xl">Sem dados suficientes</Text>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Concluídas', value: stats.completedLessons },
                        { name: 'Agendadas', value: stats.upcomingLessons },
                        { name: 'Canceladas', value: stats.cancelledLessons },
                      ].filter((d) => d.value > 0)}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                      dataKey="value"
                    >
                      <Cell fill="#40c057" />
                      <Cell fill="#228be6" />
                      <Cell fill="#fa5252" />
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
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
                    Gerenciar veículos
                  </Button>
                  <Button variant="outline" size="sm" onClick={openEditModal}>Editar</Button>
                </Group>
              </Group>
              <Stack gap="sm">
                <Group><Text fw={600} w={180}>Nome:</Text><Text>{instructor?.name}</Text></Group>
                <Group><Text fw={600} w={180}>E-mail:</Text><Text>{instructor?.email}</Text></Group>
                <Group><Text fw={600} w={180}>Nº da CNH:</Text><Text>{instructor?.licenseNumber}</Text></Group>
                <Group><Text fw={600} w={180}>Telefone:</Text><Text>{instructor?.phone ?? '—'}</Text></Group>
                <Group><Text fw={600} w={180}>Categorias:</Text><Group gap={4}>{instructor?.categories.map((cat) => <Badge key={cat}>{cat}</Badge>)}</Group></Group>
                <Group><Text fw={600} w={180}>Status:</Text><Badge color="green">{instructor?.licenseStatus}</Badge></Group>
                <Title order={5} mt="md">Local das aulas</Title>
                <Group><Text fw={600} w={180}>CEP:</Text><Text>{lessonLocation.cep || '—'}</Text></Group>
                <Group><Text fw={600} w={180}>Rua:</Text><Text>{lessonLocation.street || '—'}</Text></Group>
              </Stack>
            </Paper>
          )}
        </Tabs.Panel>

        {/* Calendar Tab */}
        <Tabs.Panel value="calendar">
          <Stack gap="lg">
            <Title order={3}>Agenda de Aulas</Title>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
              <Paper shadow="xs" radius="md" p="md">
                <DatePicker
                  value={selectedDate}
                  onChange={setSelectedDate}
                  date={calendarMonth}
                  onDateChange={setCalendarMonth}
                  renderDay={(date) => {
                    const hasLesson = datesWithLessons.has(date);
                    return (
                      <Box style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <span>{dayjs(date).date()}</span>
                        {hasLesson && (
                          <Box style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: 'var(--mantine-color-blue-6)', marginTop: 1 }} />
                        )}
                      </Box>
                    );
                  }}
                />
                <Text size="xs" c="dimmed" mt="xs">• Dias com ponto azul têm aulas agendadas</Text>
              </Paper>

              <Stack gap="md" style={{ minWidth: 0 }}>
                <Group justify="space-between">
                  <Text fw={600}>
                    {selectedDate
                      ? `Aulas em ${dayjs(selectedDate).format('DD/MM/YYYY')}`
                      : 'Próximas aulas'}
                  </Text>
                  {selectedDate && (
                    <Button size="xs" variant="subtle" onClick={() => setSelectedDate(null)}>
                      Ver todas
                    </Button>
                  )}
                </Group>

                {(() => {
                  const displayed = selectedDate
                    ? selectedDateLessons
                    : lessons
                        .filter((l) => l.status === 'SCHEDULED' || l.status === 'IN_PROGRESS')
                        .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

                  if (displayed.length === 0) {
                    return (
                      <Box ta="center" py={24}>
                        <Text c="dimmed" size="sm">
                          {selectedDate ? 'Nenhuma aula neste dia.' : 'Nenhuma aula agendada.'}
                        </Text>
                      </Box>
                    );
                  }

                  return displayed.map((lesson) => (
                    <Paper key={lesson.id} shadow="xs" radius="md" p="md" withBorder>
                      <Group justify="space-between" wrap="nowrap">
                        <Stack gap={2} style={{ minWidth: 0 }}>
                          <Text fw={600} truncate>{lesson.studentName}</Text>
                          <Text size="sm" c="dimmed">
                            {dayjs(lesson.date).format('DD/MM/YYYY')} às {lesson.startTime}
                          </Text>
                          <Text size="sm" c="dimmed">{lesson.durationMinutes} minutos</Text>
                        </Stack>
                        <Group gap="xs" wrap="nowrap">
                          <Badge color={STATUS_COLOR[lesson.status] ?? 'gray'}>
                            {STATUS_LABEL[lesson.status] ?? lesson.status}
                          </Badge>
                          {lesson.status === 'SCHEDULED' && (
                            <Button size="xs" variant="light" leftSection={<IconCheck size={14} />} onClick={() => openCompleteModal(lesson.id)}>
                              Registrar
                            </Button>
                          )}
                        </Group>
                      </Group>
                    </Paper>
                  ));
                })()}
              </Stack>
            </SimpleGrid>
          </Stack>
        </Tabs.Panel>

        {/* Lessons Tab */}
        <Tabs.Panel value="lessons">
          <Stack gap="md">
            <Title order={3}>Todas as Aulas</Title>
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
                        <Button size="xs" variant="light" leftSection={<IconCheck size={14} />} onClick={() => openCompleteModal(lesson.id)}>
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
                  <ThemeIcon color="green" variant="light" size="lg"><IconCheck size={18} /></ThemeIcon>
                  <Stack gap={2}>
                    <Text fw={600}>CNH Válida</Text>
                    <Text size="sm" c="dimmed">Habilitação verificada e ativa no sistema</Text>
                  </Stack>
                </Group>
                <Group>
                  <ThemeIcon color="green" variant="light" size="lg"><IconShieldCheck size={18} /></ThemeIcon>
                  <Stack gap={2}>
                    <Text fw={600}>Credenciamento Ativo</Text>
                    <Text size="sm" c="dimmed">Instrutor credenciado para ensino de direção</Text>
                  </Stack>
                </Group>
                <Group>
                  <ThemeIcon color="blue" variant="light" size="lg"><IconAlertCircle size={18} /></ThemeIcon>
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
