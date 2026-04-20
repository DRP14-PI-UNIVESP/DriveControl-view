import {
  Anchor,
  Box,
  Button,
  Center,
  Flex,
  Paper,
  PasswordInput,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constant';
import { CATEGORY_OPTIONS } from './signup-student.model';
import type { ISignupStudentViewProps } from './signup-student.model';

export function SignupStudentView({ form, isSubmitting, handleSubmit }: ISignupStudentViewProps) {
  return (
    <Center mih="100vh" bg="gray.0">
      <Box w="100%" maw={480} px="md" py="xl">
        <Stack gap="xs" mb="xl" ta="center">
          <Text fw={700} size="xl" c="blue">
            DriveControl
          </Text>
          <Title order={2}>Cadastro de Aluno</Title>
          <Text c="dimmed" size="sm">
            Crie sua conta para começar a agendar aulas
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
                label="CPF"
                placeholder="Somente números"
                maxLength={11}
                required
                {...form.getInputProps('cpf')}
              />
              <Select
                label="Categoria desejada"
                placeholder="Selecione a categoria"
                data={CATEGORY_OPTIONS}
                required
                {...form.getInputProps('desiredCategory')}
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
                Criar conta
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
