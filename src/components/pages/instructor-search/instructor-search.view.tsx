import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Group,
  Modal,
  Select,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import {
  IconBook,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSearch,
  IconStar,
  IconUser,
} from '@tabler/icons-react';
import type { IInstructorDomainDTO } from '@/resources/services/instructor/dtos/instructor.domain.dto';
import { useState } from 'react';
import type { IInstructorSearchViewProps } from './instructor-search.model';

const CATEGORY_OPTIONS = [
  { value: 'A', label: 'A — Motocicleta' },
  { value: 'B', label: 'B — Automóvel' },
  { value: 'AB', label: 'AB — Moto e Automóvel' },
  { value: 'C', label: 'C — Veículo de carga' },
  { value: 'D', label: 'D — Passageiros' },
  { value: 'E', label: 'E — Combinação veículos' },
];

function InstructorProfileModal({
  instructor,
  onClose,
}: {
  instructor: IInstructorDomainDTO | null;
  onClose: () => void;
}) {
  return (
    <Modal opened={!!instructor} onClose={onClose} title="Perfil do Instrutor" size="md">
      {instructor && (
        <Stack gap="md">
          <Stack gap="xs">
            <Text fw={700} size="lg">{instructor.name}</Text>
            <Group gap="xs" wrap="wrap">
              {instructor.categories.map((cat) => (
                <Badge key={cat} variant="light" color="blue">{cat}</Badge>
              ))}
            </Group>
          </Stack>

          <Divider />

          <Stack gap="sm">
            <Group gap="xs">
              <IconMail size={16} color="var(--mantine-color-gray-6)" />
              <Text size="sm">{instructor.email}</Text>
            </Group>

            {instructor.phone && (
              <Group gap="xs">
                <IconPhone size={16} color="var(--mantine-color-gray-6)" />
                <Text size="sm">{instructor.phone}</Text>
              </Group>
            )}

            {instructor.location && (
              <Group gap="xs">
                <IconMapPin size={16} color="var(--mantine-color-gray-6)" />
                <Text size="sm">{instructor.location}</Text>
              </Group>
            )}

            <Group gap="xs">
              <IconBook size={16} color="var(--mantine-color-gray-6)" />
              <Text size="sm">{instructor.totalLessons ?? 0} aulas ministradas</Text>
            </Group>

            {instructor.rating !== undefined && (
              <Group gap="xs">
                <IconStar size={16} color="var(--mantine-color-yellow-6)" />
                <Text size="sm">Avaliação média: {instructor.rating.toFixed(1)} / 5</Text>
              </Group>
            )}
          </Stack>
        </Stack>
      )}
    </Modal>
  );
}

export function InstructorSearchView({
  instructors,
  isPending,
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
}: IInstructorSearchViewProps) {
  const [selectedInstructor, setSelectedInstructor] = useState<IInstructorDomainDTO | null>(null);

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        <Stack gap="xs">
          <Title order={2}>Encontre um Instrutor</Title>
          <Text c="dimmed">Busque instrutores disponíveis para suas aulas</Text>
        </Stack>

        <Flex gap="md" wrap="wrap">
          <TextInput
            placeholder="Buscar por nome..."
            leftSection={<IconSearch size={16} />}
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            style={{ flex: 1, minWidth: 200 }}
          />
          <Select
            placeholder="Filtrar por categoria"
            data={CATEGORY_OPTIONS}
            value={categoryFilter}
            onChange={setCategoryFilter}
            clearable
            w={220}
          />
        </Flex>

        {isPending ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} h={200} radius="md" />
            ))}
          </SimpleGrid>
        ) : instructors.length === 0 ? (
          <Box ta="center" py={60}>
            <IconUser size={48} color="var(--mantine-color-gray-5)" />
            <Text mt="md" c="dimmed">
              Nenhum instrutor encontrado. Tente outros filtros.
            </Text>
          </Box>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {instructors.map((instructor) => (
              <Card key={instructor.id} shadow="xs" radius="md" p="lg" withBorder>
                <Stack gap="sm">
                  <Text fw={600} size="md">{instructor.name}</Text>

                  <Stack gap={4}>
                    <Text size="xs" c="dimmed" fw={500}>Categorias</Text>
                    <Group gap="xs" wrap="wrap">
                      {instructor.categories.map((cat) => (
                        <Badge key={cat} variant="light" color="blue" size="sm">{cat}</Badge>
                      ))}
                    </Group>
                  </Stack>

                  {instructor.location && (
                    <Group gap="xs">
                      <IconMapPin size={14} color="var(--mantine-color-gray-6)" />
                      <Text size="sm" c="dimmed" lineClamp={1}>{instructor.location}</Text>
                    </Group>
                  )}

                  <Group gap="xs">
                    <IconBook size={14} color="var(--mantine-color-gray-6)" />
                    <Text size="sm" c="dimmed">{instructor.totalLessons ?? 0} aulas</Text>
                  </Group>

                  {instructor.rating !== undefined ? (
                    <Group gap="xs">
                      <IconStar size={14} color="var(--mantine-color-yellow-6)" />
                      <Text size="sm">{instructor.rating.toFixed(1)} / 5</Text>
                    </Group>
                  ) : (
                    <Text size="sm" c="dimmed">Sem avaliações ainda</Text>
                  )}

                  <Button
                    variant="outline"
                    size="xs"
                    mt="xs"
                    fullWidth
                    onClick={() => setSelectedInstructor(instructor)}
                  >
                    Ver perfil
                  </Button>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
        )}
      </Stack>

      <InstructorProfileModal
        instructor={selectedInstructor}
        onClose={() => setSelectedInstructor(null)}
      />
    </Container>
  );
}
