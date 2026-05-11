import { Alert, Anchor, Box, Button, Center, Flex, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constant';
import type { ISigninPageViewProps } from './signin.model';

export function SigninView({ form, isSubmitting, handleSubmit, errorMessage }: ISigninPageViewProps) {
  return (
    <Center mih="100vh" bg="gray.0">
      <Box w="100%" maw={440} px="md">
        <Stack gap="xs" mb="xl" ta="center">
          <Text fw={700} size="xl" c="blue">
            DriveControl
          </Text>
          <Title order={2}>Bem-vindo de volta</Title>
          <Text c="dimmed" size="sm">
            Entre com sua conta para continuar
          </Text>
        </Stack>

        <Paper shadow="sm" radius="md" p="xl">
          <form onSubmit={handleSubmit} noValidate>
            <Flex direction="column" gap="md">
              {errorMessage && (
                <Alert icon={<IconAlertCircle size={16} />} color="red" variant="light">
                  {errorMessage}
                </Alert>
              )}
              <TextInput
                label="E-mail"
                placeholder="seu@email.com"
                required
                autoComplete="email"
                {...form.getInputProps('email')}
              />
              <PasswordInput
                label="Senha"
                placeholder="Sua senha"
                required
                autoComplete="current-password"
                {...form.getInputProps('password')}
              />
              <Button type="submit" fullWidth loading={isSubmitting} mt="sm">
                Entrar
              </Button>
            </Flex>
          </form>
        </Paper>

        <Stack gap="xs" mt="md" ta="center">
          <Text size="sm" c="dimmed">
            Não tem uma conta?
          </Text>
          <Flex gap="sm" justify="center">
            <Anchor component={Link} to={ROUTES.SIGNUP_STUDENT} size="sm">
              Cadastrar como Aluno
            </Anchor>
            <Text size="sm" c="dimmed">
              ou
            </Text>
            <Anchor component={Link} to={ROUTES.SIGNUP_INSTRUCTOR} size="sm">
              Cadastrar como Instrutor
            </Anchor>
          </Flex>
        </Stack>
      </Box>
    </Center>
  );
}
