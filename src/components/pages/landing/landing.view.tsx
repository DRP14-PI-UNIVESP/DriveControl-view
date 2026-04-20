import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  IconCalendar,
  IconCar,
  IconChartBar,
  IconDeviceMobile,
  IconShieldCheck,
  IconUsers,
} from '@tabler/icons-react';
import type { ILandingViewProps } from './landing.model';

const features = [
  {
    icon: IconCalendar,
    title: 'Agendamento Fácil',
    description: 'Agende aulas com instrutores de forma simples, sem precisar do WhatsApp.',
  },
  {
    icon: IconCar,
    title: 'Controle de Veículos',
    description: 'Cadastre e gerencie os veículos utilizados nas aulas com aprovação de segurança.',
  },
  {
    icon: IconChartBar,
    title: 'Acompanhe seu Progresso',
    description: 'Visualize métricas de desempenho, tempo de direção e evolução ao longo das aulas.',
  },
  {
    icon: IconUsers,
    title: 'Instrutores Independentes',
    description: 'Conecte-se diretamente com instrutores qualificados da sua região.',
  },
  {
    icon: IconDeviceMobile,
    title: 'Integração IoT',
    description: 'Dados da aula registrados automaticamente pelo dispositivo embarcado no veículo.',
  },
  {
    icon: IconShieldCheck,
    title: 'Validação DETRAN',
    description: 'Verificação de CNH e credenciamento dos instrutores integrada ao sistema.',
  },
];

export function LandingView({
  handleGoToSignin,
  handleGoToSignupStudent,
  handleGoToSignupInstructor,
}: ILandingViewProps) {
  return (
    <Box>
      {/* Header */}
      <Box
        component="header"
        py="md"
        px="xl"
        style={{ borderBottom: '1px solid var(--mantine-color-gray-2)' }}
      >
        <Group justify="space-between">
          <Text fw={700} size="xl" c="blue">
            DriveControl
          </Text>
          <Button variant="outline" onClick={handleGoToSignin}>
            Entrar
          </Button>
        </Group>
      </Box>

      {/* Hero */}
      <Container size="lg" py={80}>
        <Stack align="center" gap="xl">
          <Badge size="lg" variant="light" color="blue">
            Gestão de Aulas de Direção
          </Badge>
          <Title order={1} ta="center" style={{ fontSize: '3rem', lineHeight: 1.2 }}>
            A plataforma completa para{' '}
            <Text span c="blue" inherit>
              instrutores e alunos
            </Text>
          </Title>
          <Text size="lg" c="dimmed" ta="center" maw={600}>
            Gerencie aulas de direção de forma profissional. Agendamento, controle de veículos,
            registro de desempenho e integração com IoT em um único lugar.
          </Text>
          <Flex gap="md" wrap="wrap" justify="center">
            <Button size="lg" onClick={handleGoToSignupStudent}>
              Sou Aluno — Começar grátis
            </Button>
            <Button size="lg" variant="outline" onClick={handleGoToSignupInstructor}>
              Sou Instrutor — Cadastrar
            </Button>
          </Flex>
        </Stack>
      </Container>

      {/* Features */}
      <Box bg="gray.0" py={60}>
        <Container size="lg">
          <Stack align="center" gap="xl">
            <Title order={2} ta="center">
              Tudo que você precisa para organizar suas aulas
            </Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg" w="100%">
              {features.map((feature) => (
                <Card key={feature.title} shadow="xs" radius="md" p="xl">
                  <Stack gap="sm">
                    <feature.icon size={32} color="var(--mantine-color-blue-6)" />
                    <Text fw={600}>{feature.title}</Text>
                    <Text size="sm" c="dimmed">
                      {feature.description}
                    </Text>
                  </Stack>
                </Card>
              ))}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Box component="footer" py="md" px="xl">
        <Text ta="center" size="sm" c="dimmed">
          © {new Date().getFullYear()} DriveControl. Todos os direitos reservados.
        </Text>
      </Box>
    </Box>
  );
}
