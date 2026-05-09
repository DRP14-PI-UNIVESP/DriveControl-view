import {
  Anchor,
  Box,
  Button,
  Center,
  Flex,
  MultiSelect,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constant';
import { INSTRUCTOR_CATEGORY_OPTIONS } from './signup-instructor.model';
import type { ISignupInstructorViewProps } from './signup-instructor.model';

export function SignupInstructorView({ form, isSubmitting, handleSubmit }: ISignupInstructorViewProps) {
  return (
    <Center mih="100vh" bg="gray.0">
      <Box w="100%" maw={480} px="md" py="xl">
        <Stack gap="xs" mb="xl" ta="center">
          <Text fw={700} size="xl" c="blue">
            DriveControl
          </Text>
          <Title order={2}>Cadastro de Instrutor</Title>
          <Text c="dimmed" size="sm">
            Crie sua conta para gerenciar suas aulas
          </Text>
        </Stack>

        <Paper shadow="sm" radius="md" p="xl">
          <form onSubmit={handleSubmit} noValidate>
            <Flex direction="column" gap="md">
              <TextInput
                label="Nome completo"
                placeholder="Seu nome"
                required
                {...form.getInputProps('name')}
              />
              <TextInput
                label="E-mail"
                placeholder="seu@email.com"
                required
                {...form.getInputProps('email')}
              />
              <TextInput
                label="Número da CNH"
                placeholder="Número da sua habilitação"
                required
                {...form.getInputProps('licenseNumber')}
              />
              <MultiSelect
                label="Categorias habilitadas"
                placeholder="Selecione as categorias"
                data={INSTRUCTOR_CATEGORY_OPTIONS}
                required
                {...form.getInputProps('categories')}
              />
              <TextInput
                label="Telefone"
                placeholder="(11) 99999-9999"
                {...form.getInputProps('phone')}
              />
              <TextInput
                label="CEP"
                placeholder="00000-000"
                {...form.getInputProps('zipCode')}
              />
              <TextInput
                label="Rua"
                placeholder="Nome da rua"
                {...form.getInputProps('street')}
              />
              <PasswordInput
                label="Senha"
                placeholder="Mínimo 6 caracteres"
                required
                {...form.getInputProps('password')}
              />
              <PasswordInput
                label="Confirmar senha"
                placeholder="Repita a senha"
                required
                {...form.getInputProps('confirmPassword')}
              />
              <Button type="submit" fullWidth loading={isSubmitting} mt="sm">
                Criar conta de instrutor
              </Button>
            </Flex>
          </form>
        </Paper>

        <Text ta="center" size="sm" mt="md" c="dimmed">
          Já tem uma conta?{' '}
          <Anchor component={Link} to={ROUTES.SIGNIN}>
            Entrar
          </Anchor>
        </Text>
      </Box>
    </Center>
  );
}
