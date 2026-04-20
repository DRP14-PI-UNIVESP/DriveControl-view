import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Group,
  Select,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { IconSearch, IconStar, IconUser } from '@tabler/icons-react';
import type { IInstructorSearchViewProps } from './instructor-search.model';

const CATEGORY_OPTIONS = [
  { value: 'A', label: 'A — Motocicleta' },
  { value: 'B', label: 'B — Automóvel' },
  { value: 'AB', label: 'AB — Moto e Automóvel' },
  { value: 'C', label: 'C — Veículo de carga' },
  { value: 'D', label: 'D — Passageiros' },
  { value: 'E', label: 'E — Combinação veículos' },
];

export function InstructorSearchView({
  instructors,
  isPending,
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
}: IInstructorSearchViewProps) {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        <Stack gap="xs">
          <Title order={2}>Encontre um Instrutor</Title>
          <Text c="dimmed">Busque instrutores disponíveis para suas aulas</Text>
        </Stack>

        {/* Filters */}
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

        {/* Results */}
        {isPending ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} h={180} radius="md" />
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
                  <Group justify="space-between">
                    <Text fw={600}>{instructor.name}</Text>
                    <Badge variant="light" color="blue">
                      {instructor.category}
                    </Badge>
                  </Group>
                  <Text size="sm" c="dimmed">
                    {instructor.email}
                  </Text>
                  {instructor.rating !== undefined && (
                    <Group gap="xs">
                      <IconStar size={14} color="var(--mantine-color-yellow-6)" />
                      <Text size="sm">
                        {instructor.rating.toFixed(1)} • {instructor.totalLessons ?? 0} aulas
                      </Text>
                    </Group>
                  )}
                  <Button variant="outline" size="xs" mt="xs" fullWidth>
                    Ver perfil
                  </Button>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  );
}
