import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Group,
  Modal,
  MultiSelect,
  Paper,
  Rating,
  Select,
  SegmentedControl,
  SimpleGrid,
  Skeleton,
  Stack,
  Tabs,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { useState } from 'react';
import { useForm } from '@mantine/form';
import { DatePickerInput } from '@mantine/dates';
import dayjs from 'dayjs';
import { useSearchParams } from 'react-router-dom';
import { IconBook, IconCalendar, IconChartBar, IconPlus, IconUser } from '@tabler/icons-react';
import { maskPlate, maskRENAVAM } from '@/lib/masks';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import type { IStudentProfileViewProps } from './student-profile.model';
import type { ILessonDomainDTO } from '@/resources/services/lesson/dtos/lesson.domain.dto';
import type { IRescheduleLessonInput } from '@/resources/services/lesson';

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

const TIME_OPTIONS = Array.from({ length: 14 }, (_, i) => {
  const hour = String(7 + i).padStart(2, '0');
  return { value: `${hour}:00`, label: `${hour}:00` };
});

const DURATION_OPTIONS = [
  { value: '60', label: '1 aula (1 hora)' },
  { value: '120', label: '2 aulas (2 horas)' },
];

const YEAR_OPTIONS = Array.from({ length: new Date().getFullYear() - 1899 }, (_, i) => {
  const y = String(new Date().getFullYear() - i);
  return { value: y, label: y };
});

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
    initialValues: { name: student?.name ?? '', desiredCategory: student?.desiredCategory ?? '' },
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Editar Perfil" centered>
      <form onSubmit={form.onSubmit((values) => onSave(values))}>
        <Flex direction="column" gap="md">
          <TextInput label="Nome" {...form.getInputProps('name')} />
          <Select label="Categoria desejada" data={CATEGORY_OPTIONS} {...form.getInputProps('desiredCategory')} />
          <Button type="submit" loading={isSaving}>Salvar alterações</Button>
        </Flex>
      </form>
    </Modal>
  );
}

function RegisterVehicleModal({
  opened,
  onClose,
  studentId,
  onRegister,
  isRegistering,
}: {
  opened: boolean;
  onClose: () => void;
  studentId: string | undefined;
  onRegister: IStudentProfileViewProps['registerVehicle'];
  isRegistering: boolean;
}) {
  const form = useForm({
    initialValues: {
      plate: '',
      renavam: '',
      brand: '',
      model: '',
      manufactureYear: String(new Date().getFullYear()),
      color: '',
      categories: [] as string[],
    },
    validate: {
      plate: (v) => {
        if (!v.trim()) return 'Informe a placa.';
        if (v.length !== 7) return 'A placa deve conter 7 caracteres (ex: ABC1D23).';
        return null;
      },
      renavam: (v) => {
        if (!v.trim()) return 'Informe o RENAVAM.';
        if (v.length < 9 || v.length > 11) return 'O RENAVAM deve ter entre 9 e 11 dígitos.';
        return null;
      },
      brand: (v) => (!v.trim() ? 'Informe a marca.' : null),
      model: (v) => (!v.trim() ? 'Informe o modelo.' : null),
      color: (v) => (!v.trim() ? 'Informe a cor.' : null),
      categories: (v) => (v.length === 0 ? 'Selecione ao menos uma categoria.' : null),
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    if (!studentId) return;
    onRegister({
      plate: values.plate.toUpperCase().trim(),
      renavam: values.renavam,
      brand: values.brand,
      model: values.model,
      manufactureYear: Number(values.manufactureYear),
      color: values.color,
      categories: values.categories,
      ownerType: 'STUDENT',
      ownerId: studentId,
      hasDualControl: false,
    });
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Cadastrar Veículo Próprio" centered size="md">
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <Group grow>
            <TextInput
              label="Placa"
              placeholder="ABC1D23"
              maxLength={7}
              {...form.getInputProps('plate')}
              onChange={(e) => form.setFieldValue('plate', maskPlate(e.target.value))}
            />
            <TextInput
              label="RENAVAM"
              placeholder="00000000000"
              maxLength={11}
              {...form.getInputProps('renavam')}
              onChange={(e) => form.setFieldValue('renavam', maskRENAVAM(e.target.value))}
            />
          </Group>
          <Group grow>
            <TextInput label="Marca" placeholder="Ex: Chevrolet" {...form.getInputProps('brand')} />
            <TextInput label="Modelo" placeholder="Ex: Onix" {...form.getInputProps('model')} />
          </Group>
          <Group grow>
            <Select
              label="Ano de fabricação"
              data={YEAR_OPTIONS}
              searchable
              {...form.getInputProps('manufactureYear')}
            />
            <TextInput label="Cor" placeholder="Ex: Prata" {...form.getInputProps('color')} />
          </Group>
          <MultiSelect
            label="Categorias"
            data={CATEGORY_OPTIONS}
            {...form.getInputProps('categories')}
          />
          <Button type="submit" loading={isRegistering}>Cadastrar veículo</Button>
        </Stack>
      </form>
    </Modal>
  );
}

function CancelModal({
  opened,
  onClose,
  onConfirm,
  isCancelling,
}: {
  opened: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isCancelling: boolean;
}) {
  const form = useForm({ initialValues: { reason: '' } });
  return (
    <Modal opened={opened} onClose={onClose} title="Cancelar Aula" centered>
      <form onSubmit={form.onSubmit((values) => onConfirm(values.reason))}>
        <Stack gap="md">
          <Text size="sm">Tem certeza que deseja cancelar esta aula?</Text>
          <Textarea
            label="Motivo do cancelamento"
            placeholder="Informe o motivo (opcional)"
            {...form.getInputProps('reason')}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={onClose}>Voltar</Button>
            <Button color="red" type="submit" loading={isCancelling}>Confirmar cancelamento</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

function RescheduleModal({
  opened,
  onClose,
  lesson,
  onReschedule,
  isRescheduling,
}: {
  opened: boolean;
  onClose: () => void;
  lesson: ILessonDomainDTO | null;
  onReschedule: (input: IRescheduleLessonInput) => void;
  isRescheduling: boolean;
}) {
  const form = useForm({
    initialValues: { date: null as string | null, startTime: '08:00', durationMinutes: '60' },
  });

  if (!lesson) return null;

  return (
    <Modal opened={opened} onClose={onClose} title="Reagendar Aula" centered>
      <form onSubmit={form.onSubmit((values) => {
        if (!values.date) return;
        onReschedule({ date: values.date, startTime: values.startTime, durationMinutes: Number(values.durationMinutes) });
      })}>
        <Stack gap="md">
          <DatePickerInput
            label="Nova data"
            placeholder="Selecione a data"
            valueFormat="DD/MM/YYYY"
            locale="pt-BR"
            minDate={dayjs().add(1, 'day').format('YYYY-MM-DD')}
            {...form.getInputProps('date')}
          />
          <Group grow>
            <Select
              label="Horário de início"
              data={TIME_OPTIONS}
              {...form.getInputProps('startTime')}
            />
            <Select
              label="Duração"
              data={DURATION_OPTIONS}
              {...form.getInputProps('durationMinutes')}
            />
          </Group>
          <Button type="submit" loading={isRescheduling}>Confirmar reagendamento</Button>
        </Stack>
      </form>
    </Modal>
  );
}

function RateModal({
  opened,
  onClose,
  onConfirm,
  isRating,
}: {
  opened: boolean;
  onClose: () => void;
  onConfirm: (rating: number, note?: string) => void;
  isRating: boolean;
}) {
  const [value, setValue] = useState(0);
  const [note, setNote] = useState('');
  return (
    <Modal opened={opened} onClose={onClose} title="Avaliar Instrutor" centered>
      <Stack gap="md">
        <Text size="sm">Como você avalia o instrutor nesta aula?</Text>
        <Group justify="center">
          <Rating size="xl" value={value} onChange={setValue} count={5} />
        </Group>
        <Text size="xs" c="dimmed" ta="center">{value > 0 ? `${value} de 5 estrelas` : 'Selecione uma nota'}</Text>
        <Textarea
          label="Comentário"
          placeholder="Conte como foi a aula (opcional)"
          value={note}
          onChange={(e) => setNote(e.currentTarget.value)}
          minRows={3}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>Cancelar</Button>
          <Button color="yellow" loading={isRating} disabled={value === 0} onClick={() => onConfirm(value, note || undefined)}>
            Enviar avaliação
          </Button>
        </Group>
      </Stack>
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
  analytics,
  instructors,
  bookedTimes,
  instructorVehicles,
  studentVehicles,
  selectedBookingInstructorId,
  setSelectedBookingInstructorId,
  bookingDate,
  setBookingDate,
  vehicleOwnerType,
  setVehicleOwnerType,
  isRegisterVehicleModalOpen,
  openRegisterVehicleModal,
  closeRegisterVehicleModal,
  registerVehicle,
  isRegisteringVehicle,
  refetchStudentVehicles,
  cancelLesson,
  isCancelling,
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
  rescheduleLesson,
  isRescheduling,
  bookLesson,
  isBooking,
  rateLesson,
  isRating,
  isRateModalOpen,
  openRateModal,
  closeRateModal,
  ratingLessonId,
  setRatingLessonId,
}: IStudentProfileViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') ?? 'profile';

  // Pré-selecionar instrutor se veio pela URL (ex: ?instructorId=xxx&tab=schedule)
  const urlInstructorId = searchParams.get('instructorId');
  const [didApplyUrlInstructor, setDidApplyUrlInstructor] = useState(false);
  if (urlInstructorId && !didApplyUrlInstructor && instructors.length > 0) {
    const found = instructors.find((i) => i.id === urlInstructorId);
    if (found) {
      setSelectedBookingInstructorId(found.id);
      setDidApplyUrlInstructor(true);
    }
  }

  const bookingForm = useForm({
    initialValues: {
      startTime: '08:00',
      durationMinutes: '60',
      vehicleId: '',
      notes: '',
    },
    validate: {
      startTime: (v) => (!v ? 'Selecione o horário' : null),
      durationMinutes: (v) => (!v ? 'Selecione a duração' : null),
      vehicleId: (v) => (!v ? 'Selecione um veículo' : null),
    },
  });

  const handleBookSubmit = bookingForm.onSubmit((values) => {
    if (!selectedBookingInstructorId || !bookingDate) return;
    bookLesson({
      instructorId: selectedBookingInstructorId,
      vehicleId: values.vehicleId,
      date: bookingDate,
      startTime: values.startTime,
      durationMinutes: Number(values.durationMinutes),
      notes: values.notes || undefined,
    });
  });

  const instructorOptions = instructors.map((i) => ({
    value: i.id,
    label: `${i.name} — ${i.categories.join(', ')}`,
  }));

  const occupiedHours = new Set<string>();
  bookedTimes.forEach((t) => {
    const [h] = t.startTime.split(':').map(Number);
    const count = Math.ceil(t.durationMinutes / 60);
    for (let i = 0; i < count; i++) {
      occupiedHours.add(`${String(h + i).padStart(2, '0')}:00`);
    }
  });

  const timeOptions = TIME_OPTIONS.map((opt) =>
    occupiedHours.has(opt.value)
      ? { ...opt, label: `${opt.label} — ocupado`, disabled: true }
      : opt,
  );

  const activeVehicleOptions = (vehicleOwnerType === 'INSTRUCTOR' ? instructorVehicles : studentVehicles)
    .filter((v) => vehicleOwnerType === 'INSTRUCTOR' ? v.status === 'APPROVED' : v.status !== 'REJECTED')
    .map((v) => ({ value: v.id, label: `${v.brand} ${v.model} — ${v.plate}` }));

  return (
    <Container size="lg" py="xl">
      <EditProfileModal
        opened={isEditModalOpen}
        onClose={closeEditModal}
        student={student}
        onSave={updateStudent}
        isSaving={isUpdating}
      />
      <RegisterVehicleModal
        opened={isRegisterVehicleModalOpen}
        onClose={closeRegisterVehicleModal}
        studentId={student?.id}
        onRegister={registerVehicle}
        isRegistering={isRegisteringVehicle}
      />
      <CancelModal
        opened={isCancelModalOpen}
        onClose={() => { closeCancelModal(); setCancellingLessonId(null); }}
        onConfirm={(reason) => { if (cancellingLessonId) cancelLesson({ id: cancellingLessonId, reason }); }}
        isCancelling={isCancelling}
      />
      <RescheduleModal
        opened={isRescheduleModalOpen}
        onClose={() => { closeRescheduleModal(); setReschedulingLessonId(null); }}
        lesson={lessons.find((l) => l.id === reschedulingLessonId) ?? null}
        onReschedule={(input) => { if (reschedulingLessonId) rescheduleLesson({ id: reschedulingLessonId, input }); }}
        isRescheduling={isRescheduling}
      />
      <RateModal
        opened={isRateModalOpen}
        onClose={() => { closeRateModal(); setRatingLessonId(null); }}
        onConfirm={(rating, note) => { if (ratingLessonId) rateLesson({ id: ratingLessonId, input: { studentRating: rating, studentRatingNote: note } }); }}
        isRating={isRating}
      />

      <Tabs value={activeTab} onChange={(tab) => setSearchParams(tab ? { tab } : {})}>
        <Tabs.List mb="xl">
          <Tabs.Tab value="profile" leftSection={<IconUser size={16} />}>Perfil</Tabs.Tab>
          <Tabs.Tab value="schedule" leftSection={<IconCalendar size={16} />}>Agendar Aula</Tabs.Tab>
          <Tabs.Tab value="lessons" leftSection={<IconBook size={16} />}>Minhas Aulas</Tabs.Tab>
          <Tabs.Tab value="progress" leftSection={<IconChartBar size={16} />}>Progresso</Tabs.Tab>
        </Tabs.List>

        {/* Profile Tab */}
        <Tabs.Panel value="profile">
          {isStudentLoading ? (
            <Skeleton h={200} radius="md" />
          ) : (
            <Paper shadow="xs" radius="md" p="xl">
              <Group justify="space-between" mb="lg">
                <Title order={3}>Dados Pessoais</Title>
                <Button variant="outline" size="sm" onClick={openEditModal}>Editar</Button>
              </Group>
              <Stack gap="sm">
                <Group><Text fw={600} w={160}>Nome:</Text><Text>{student?.name}</Text></Group>
                <Group><Text fw={600} w={160}>E-mail:</Text><Text>{student?.email}</Text></Group>
                <Group><Text fw={600} w={160}>CPF:</Text><Text>{student?.cpf}</Text></Group>
                <Group><Text fw={600} w={160}>Categoria desejada:</Text><Badge>{student?.desiredCategory}</Badge></Group>
              </Stack>
            </Paper>
          )}
        </Tabs.Panel>

        {/* Schedule Tab */}
        <Tabs.Panel value="schedule">
          <Stack gap="lg">
            <Title order={3}>Agendar Aula</Title>
            <Paper shadow="xs" radius="md" p="xl">
              <form onSubmit={handleBookSubmit}>
                <Stack gap="md">
                  <Select
                    label="Instrutor"
                    placeholder="Selecione um instrutor"
                    data={instructorOptions}
                    value={selectedBookingInstructorId}
                    onChange={(v) => {
                      setSelectedBookingInstructorId(v);
                      bookingForm.setFieldValue('vehicleId', '');
                    }}
                  />

                  <DatePickerInput
                    label="Data da aula"
                    placeholder="Selecione a data"
                    valueFormat="DD/MM/YYYY"
                    locale="pt-BR"
                    value={bookingDate}
                    onChange={setBookingDate}
                    minDate={dayjs().add(1, 'day').format('YYYY-MM-DD')}
                    disabled={!selectedBookingInstructorId}
                  />

                  {selectedBookingInstructorId && bookingDate && (
                    <Box>
                      <Text size="sm" fw={500} mb="xs">Horários já ocupados neste dia:</Text>
                      {bookedTimes.length === 0 ? (
                        <Text size="sm" c="dimmed">Nenhum horário ocupado — dia totalmente disponível.</Text>
                      ) : (
                        <Group gap="xs">
                          {bookedTimes.map((t, i) => (
                            <Badge key={i} color="red" variant="light">
                              {t.startTime} ({t.durationMinutes}min)
                            </Badge>
                          ))}
                        </Group>
                      )}
                    </Box>
                  )}

                  <Group grow align="flex-start">
                    <Select
                      label="Horário de início"
                      placeholder="Selecione o horário"
                      data={timeOptions}
                      disabled={!bookingDate}
                      {...bookingForm.getInputProps('startTime')}
                    />
                    <Select
                      label="Duração"
                      data={DURATION_OPTIONS}
                      disabled={!bookingDate}
                      {...bookingForm.getInputProps('durationMinutes')}
                    />
                  </Group>

                  <Stack gap="xs">
                    <Text size="sm" fw={500}>Veículo</Text>
                    <SegmentedControl
                      value={vehicleOwnerType}
                      onChange={(v) => {
                        const type = v as 'INSTRUCTOR' | 'STUDENT';
                        setVehicleOwnerType(type);
                        bookingForm.setFieldValue('vehicleId', '');
                        if (type === 'STUDENT') void refetchStudentVehicles();
                      }}
                      data={[
                        { value: 'INSTRUCTOR', label: 'Veículo do instrutor' },
                        { value: 'STUDENT', label: 'Veículo próprio' },
                      ]}
                    />

                    {vehicleOwnerType === 'STUDENT' && (
                      <Group align="flex-end">
                        <Select
                          style={{ flex: 1 }}
                          placeholder={studentVehicles.length === 0 ? 'Nenhum veículo cadastrado' : 'Selecione seu veículo'}
                          data={activeVehicleOptions}
                          disabled={activeVehicleOptions.length === 0}
                          {...bookingForm.getInputProps('vehicleId')}
                        />
                        <Button
                          variant="light"
                          leftSection={<IconPlus size={14} />}
                          onClick={openRegisterVehicleModal}
                        >
                          Cadastrar veículo
                        </Button>
                      </Group>
                    )}

                    {vehicleOwnerType === 'INSTRUCTOR' && (
                      <Select
                        placeholder={selectedBookingInstructorId ? 'Selecione um veículo' : 'Selecione o instrutor primeiro'}
                        data={activeVehicleOptions}
                        disabled={!selectedBookingInstructorId || activeVehicleOptions.length === 0}
                        {...bookingForm.getInputProps('vehicleId')}
                      />
                    )}
                  </Stack>

                  <Textarea label="Observações" placeholder="Opcional" {...bookingForm.getInputProps('notes')} />

                  <Button
                    type="submit"
                    loading={isBooking}
                    disabled={!selectedBookingInstructorId || !bookingDate}
                  >
                    Confirmar agendamento
                  </Button>
                </Stack>
              </form>
            </Paper>

            {lessons.filter((l) => l.status === 'SCHEDULED').length > 0 && (
              <Paper shadow="xs" radius="md" p="md">
                <Text fw={600} mb="sm">Minhas próximas aulas:</Text>
                <Stack gap="xs">
                  {lessons.filter((l) => l.status === 'SCHEDULED').map((l) => (
                    <Group key={l.id} justify="space-between">
                      <Text size="sm">{dayjs(l.date).format('DD/MM/YYYY')} às {l.startTime}</Text>
                      <Text size="sm" c="dimmed">{l.instructorName}</Text>
                      <Badge size="sm" color="blue">Agendada</Badge>
                    </Group>
                  ))}
                </Stack>
              </Paper>
            )}
          </Stack>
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
                      <Text fw={600}>{dayjs(lesson.date).format('DD/MM/YYYY')} — {lesson.startTime}</Text>
                      <Text size="sm" c="dimmed">Instrutor: {lesson.instructorName}</Text>
                      <Text size="sm" c="dimmed">{lesson.durationMinutes} minutos</Text>
                    </Stack>
                    <Group gap="sm">
                      <Badge color={STATUS_COLOR[lesson.status] ?? 'gray'}>
                        {STATUS_LABEL[lesson.status] ?? lesson.status}
                      </Badge>
                      {lesson.status === 'COMPLETED' && (
                        lesson.studentRating !== undefined ? (
                          <Text size="sm">{'⭐'.repeat(lesson.studentRating)} {lesson.studentRating}/5</Text>
                        ) : (
                          <Button
                            size="xs"
                            variant="light"
                            color="yellow"
                            onClick={() => { setRatingLessonId(lesson.id); openRateModal(); }}
                          >
                            Avaliar instrutor
                          </Button>
                        )
                      )}
                      {lesson.status === 'SCHEDULED' && (
                        <>
                          <Button
                            size="xs"
                            variant="light"
                            onClick={() => { setReschedulingLessonId(lesson.id); openRescheduleModal(); }}
                          >
                            Reagendar
                          </Button>
                          <Button
                            size="xs"
                            variant="light"
                            color="red"
                            onClick={() => { setCancellingLessonId(lesson.id); openCancelModal(); }}
                          >
                            Cancelar
                          </Button>
                        </>
                      )}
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

            {/* KPIs */}
            <SimpleGrid cols={{ base: 1, sm: 2, md: 5 }} spacing="md">
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="blue">{stats.scheduledLessons}</Text>
                <Text size="sm" c="dimmed">Aulas agendadas</Text>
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
                <Text size="sm" c="dimmed">Média de avaliação</Text>
              </Paper>
              <Paper shadow="xs" radius="md" p="xl" ta="center">
                <Text size="xl" fw={700} c="violet">
                  {Math.floor(stats.totalDriveMinutes / 60)}h {stats.totalDriveMinutes % 60}min
                </Text>
                <Text size="sm" c="dimmed">Tempo total de direção</Text>
              </Paper>
            </SimpleGrid>

            {/* Distribuição de aulas */}
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
              <Paper shadow="xs" radius="md" p="xl">
                <Title order={5} mb="md">Distribuição das aulas</Title>
                {stats.completedLessons + stats.cancelledLessons + stats.scheduledLessons === 0 ? (
                  <Text c="dimmed" ta="center" py="xl">Sem dados ainda</Text>
                ) : (
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Concluídas', value: stats.completedLessons },
                          { name: 'Agendadas', value: stats.scheduledLessons },
                          { name: 'Canceladas', value: stats.cancelledLessons },
                        ].filter((d) => d.value > 0)}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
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

              {/* Aulas por mês */}
              <Paper shadow="xs" radius="md" p="xl">
                <Title order={5} mb="md">Aulas por mês</Title>
                {analytics.lessonsByMonth.length === 0 ? (
                  <Text c="dimmed" ta="center" py="xl">Sem dados suficientes</Text>
                ) : (
                  <ResponsiveContainer width="100%" height={250}>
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
            </SimpleGrid>

            {/* Evolução da avaliação */}
            <Paper shadow="xs" radius="md" p="xl">
              <Title order={5} mb="md">Histórico de avaliações (notas dos instrutores)</Title>
              {analytics.ratingHistory.length === 0 ? (
                <Text c="dimmed" ta="center" py="xl">Nenhuma avaliação recebida ainda</Text>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analytics.ratingHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="data" />
                    <YAxis domain={[0, 10]} />
                    <RechartsTooltip />
                    <Line type="monotone" dataKey="nota" name="Nota" stroke="#228be6" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Paper>
          </Stack>
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
}
