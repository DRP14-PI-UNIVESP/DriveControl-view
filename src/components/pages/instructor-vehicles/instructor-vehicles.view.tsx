import { Badge, Box, Button, Card, Checkbox, Container, Group, SimpleGrid, Skeleton, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import type { IInstructorVehiclesViewProps } from './instructor-vehicles.model';

const CATEGORY_OPTIONS = ['A', 'B', 'AB', 'C', 'D', 'E'];

interface ICreateVehicleFormValues {
  plate: string;
  category: string;
  hasDualControl: boolean;
}

export function InstructorVehiclesView({
  ownerId,
  vehicles,
  isVehiclesLoading,
  createVehicle,
  isCreatingVehicle,
  statusLabels,
  statusColors,
}: IInstructorVehiclesViewProps) {
  const form = useForm<ICreateVehicleFormValues>({
    initialValues: {
      plate: '',
      category: 'B',
      hasDualControl: true,
    },
    validate: {
      plate: (value) => {
        if (!value.trim()) return 'Informe a placa.';
        const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (cleaned.length !== 7) return 'A placa deve conter 7 caracteres.';
        return null;
      },
      category: (value) => (!value ? 'Selecione a categoria.' : null),
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    createVehicle({
      plate: values.plate.toUpperCase().trim(),
      category: values.category,
      hasDualControl: values.hasDualControl,
    });
    form.reset();
  });

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        <Stack gap={4}>
          <Title order={2}>Cadastro de Veiculo</Title>
          <Text c="dimmed">Cadastre seu veiculo para utilizacao nas aulas praticas.</Text>
        </Stack>

        <Card shadow="xs" radius="md" p="lg" withBorder>
          <form onSubmit={handleSubmit} noValidate>
            <Stack gap="md">
              <TextInput label="Owner ID" value={ownerId} readOnly />
              <TextInput
                label="Placa"
                placeholder="ABC1D23"
                maxLength={7}
                {...form.getInputProps('plate')}
              />
              <TextInput
                label="Categoria"
                placeholder="B"
                list="vehicle-category-options"
                {...form.getInputProps('category')}
              />
              <datalist id="vehicle-category-options">
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
              <Checkbox
                label="Possui controle duplo"
                checked={form.values.hasDualControl}
                onChange={(event) => form.setFieldValue('hasDualControl', event.currentTarget.checked)}
              />
              <Button type="submit" loading={isCreatingVehicle}>
                Cadastrar veiculo
              </Button>
            </Stack>
          </form>
        </Card>

        <Stack gap="md">
          <Title order={3}>Meus veiculos</Title>
          {isVehiclesLoading ? (
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {Array.from({ length: 2 }).map((_, index) => (
                <Skeleton key={index} h={140} radius="md" />
              ))}
            </SimpleGrid>
          ) : vehicles.length === 0 ? (
            <Box ta="center" py={24}>
              <Text c="dimmed">Nenhum veiculo cadastrado ainda.</Text>
            </Box>
          ) : (
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {vehicles.map((vehicle) => (
                <Card key={vehicle.id} shadow="xs" radius="md" p="md" withBorder>
                  <Stack gap="xs">
                    <Group justify="space-between">
                      <Text fw={600}>{vehicle.plate}</Text>
                      <Badge color={statusColors[vehicle.status] ?? 'gray'}>
                        {statusLabels[vehicle.status] ?? vehicle.status}
                      </Badge>
                    </Group>
                    <Text size="sm" c="dimmed">
                      Categoria: {vehicle.category}
                    </Text>
                    <Text size="sm" c="dimmed">
                      Controle duplo: {vehicle.hasDualControl ? 'Sim' : 'Nao'}
                    </Text>
                  </Stack>
                </Card>
              ))}
            </SimpleGrid>
          )}
        </Stack>
      </Stack>
    </Container>
  );
}
