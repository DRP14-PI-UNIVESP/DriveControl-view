import { Badge, Box, Button, Card, Checkbox, Container, Group, MultiSelect, Select, SimpleGrid, Skeleton, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useNavigate } from 'react-router-dom';
import { IconArrowLeft } from '@tabler/icons-react';
import { maskPlate, maskRENAVAM } from '@/lib/masks';
import type { IInstructorVehiclesViewProps } from './instructor-vehicles.model';

const CATEGORY_OPTIONS = ['A', 'B', 'AB', 'C', 'D', 'E'];

const currentYear = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: currentYear - 1899 }, (_, i) => String(currentYear - i));

interface ICreateVehicleFormValues {
  plate: string;
  renavam: string;
  brand: string;
  model: string;
  manufactureYear: string;
  color: string;
  categories: string[];
  hasDualControl: boolean;
}

export function InstructorVehiclesView({
  ownerId: _ownerId,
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
      renavam: '',
      brand: '',
      model: '',
      manufactureYear: '',
      color: '',
      categories: [],
      hasDualControl: true,
    },
    validate: {
      plate: (value) => {
        if (!value.trim()) return 'Informe a placa.';
        if (value.length !== 7) return 'A placa deve conter 7 caracteres (ex: ABC1D23).';
        return null;
      },
      renavam: (value) => {
        if (!value.trim()) return 'Informe o RENAVAM.';
        if (value.length < 9 || value.length > 11) return 'O RENAVAM deve ter entre 9 e 11 dígitos.';
        return null;
      },
      brand: (value) => (!value.trim() ? 'Informe a marca.' : null),
      model: (value) => (!value.trim() ? 'Informe o modelo.' : null),
      manufactureYear: (value) => {
        if (!value.trim()) return 'Informe o ano de fabricação.';
        const year = Number(value);
        if (isNaN(year) || year < 1900 || year > new Date().getFullYear() + 1) return 'Ano inválido.';
        return null;
      },
      color: (value) => (!value.trim() ? 'Informe a cor.' : null),
      categories: (value) => (value.length === 0 ? 'Selecione ao menos uma categoria.' : null),
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    createVehicle({
      plate: values.plate.toUpperCase().trim(),
      renavam: values.renavam.replace(/\D/g, ''),
      brand: values.brand.trim(),
      model: values.model.trim(),
      manufactureYear: Number(values.manufactureYear),
      color: values.color.trim(),
      categories: values.categories,
      hasDualControl: values.hasDualControl,
    });
    form.reset();
  });

  const navigate = useNavigate();

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        <Group justify="space-between" align="flex-start">
          <Stack gap={4}>
            <Title order={2}>Cadastro de Veículo</Title>
            <Text c="dimmed">Cadastre seu veículo para utilização nas aulas práticas.</Text>
          </Stack>
          <Button variant="subtle" leftSection={<IconArrowLeft size={16} />} onClick={() => navigate('/dashboard/instructor?tab=profile')}>
            Voltar
          </Button>
        </Group>

        <Card shadow="xs" radius="md" p="lg" withBorder>
          <form onSubmit={handleSubmit} noValidate>
            <Stack gap="md">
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
              <TextInput
                label="Marca"
                placeholder="Volkswagen"
                {...form.getInputProps('brand')}
              />
              <TextInput
                label="Modelo"
                placeholder="Gol"
                {...form.getInputProps('model')}
              />
              <Select
                label="Ano de Fabricação"
                placeholder="Selecione o ano"
                data={YEAR_OPTIONS}
                searchable
                {...form.getInputProps('manufactureYear')}
              />
              <TextInput
                label="Cor"
                placeholder="Branco"
                {...form.getInputProps('color')}
              />
              <MultiSelect
                label="Categorias"
                placeholder="Selecione as categorias"
                data={CATEGORY_OPTIONS}
                {...form.getInputProps('categories')}
              />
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
                    <Text size="sm" c="dimmed">{vehicle.brand} {vehicle.model}</Text>
                    <Text size="sm" c="dimmed">
                      Ano: {vehicle.manufactureYear} · Cor: {vehicle.color}
                    </Text>
                    <Group gap={4}>
                      {vehicle.categories.map((cat) => (
                        <Badge key={cat} variant="light" size="sm">{cat}</Badge>
                      ))}
                    </Group>
                    <Text size="sm" c="dimmed">
                      RENAVAM: {vehicle.renavam}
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
