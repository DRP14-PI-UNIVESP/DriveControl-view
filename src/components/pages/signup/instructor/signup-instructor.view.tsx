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
import { maskPhone, maskCEP, maskCNH } from '@/lib/masks';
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
                autoComplete="name"
                {...form.getInputProps('name')}
              />
              <TextInput
                label="E-mail"
                placeholder="seu@email.com"
                required
                autoComplete="email"
                {...form.getInputProps('email')}
              />
              <TextInput
                label="Número da CNH"
                placeholder="00000000000"
                maxLength={11}
                required
                {...form.getInputProps('licenseNumber')}
                onChange={(e) => form.setFieldValue('licenseNumber', maskCNH(e.target.value))}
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
                maxLength={15}
                autoComplete="tel"
                {...form.getInputProps('phone')}
                onChange={(e) => form.setFieldValue('phone', maskPhone(e.target.value))}
              />
              <TextInput
                label="CEP"
                placeholder="00000-000"
                maxLength={9}
                autoComplete="postal-code"
                {...form.getInputProps('zipCode')}
                onChange={(e) => form.setFieldValue('zipCode', maskCEP(e.target.value))}
              />
              <TextInput
                label="Rua"
                placeholder="Nome da rua"
                autoComplete="street-address"
                {...form.getInputProps('street')}
              />
              <PasswordInput
                label="Senha"
                placeholder="Mínimo 6 caracteres"
                required
                autoComplete="new-password"
                {...form.getInputProps('password')}
              />
              <PasswordInput
                label="Confirmar senha"
                placeholder="Repita a senha"
                required
                autoComplete="new-password"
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
