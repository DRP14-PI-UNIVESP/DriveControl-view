# Frontend API Map

Guia de integração para o frontend com todas as rotas disponíveis, payloads esperados e formato básico de resposta.

- Base URL local: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `http://localhost:3000/openapi.json`

## Autenticação

Use header `Authorization: Bearer <token>` em endpoints protegidos.

### `POST /auth/signin`

Body:

```json
{
  "email": "aluno@drivecontrol.com",
  "password": "student123"
}
```

Resposta `200`:

```json
{
  "id": "uuid",
  "name": "Nome",
  "email": "email@exemplo.com",
  "role": "ADMIN | INSTRUCTOR | STUDENT",
  "token": "jwt-token"
}
```

### `GET /auth/me` (protegida)

Sem body.

Resposta `200`:

```json
{
  "id": "uuid",
  "name": "Nome",
  "email": "email@exemplo.com",
  "role": "ADMIN | INSTRUCTOR | STUDENT",
  "token": "jwt-token"
}
```

## Alunos

### `POST /students`

Body:

```json
{
  "name": "João",
  "email": "joao@email.com",
  "password": "123456",
  "cpf": "12345678901",
  "desiredCategory": "B"
}
```

Resposta `201`: objeto do aluno criado.

### `GET /students/me` (STUDENT)

Sem body.  
Resposta `200`: objeto de aluno do usuário logado.

### `GET /students/:id` (protegida)

Parâmetro de rota:
- `id` (`uuid`)

Resposta `200`: objeto de aluno.

### `PUT /students/:id` (STUDENT)

Parâmetro de rota:
- `id` (`uuid`)

Body (campos opcionais):

```json
{
  "name": "Novo nome",
  "email": "novo@email.com",
  "desiredCategory": "AB"
}
```

Resposta `200`: objeto de aluno atualizado.

### `GET /students/:id/stats` (protegida)

Parâmetro de rota:
- `id` (`uuid`)

Resposta `200`: estatísticas do aluno.

## Instrutores

### `POST /instructors`

Body:

```json
{
  "name": "Maria",
  "email": "maria@email.com",
  "password": "123456",
  "licenseNumber": "ABC12345",
  "category": "B"
}
```

Resposta `201`: objeto do instrutor criado.

### `GET /instructors` (protegida)

Query params opcionais:
- `search` (string)
- `category` (string)
- `page` (number, min 1)
- `limit` (number, min 1, max 100)

Resposta `200`: lista paginada/coleção de instrutores.

### `GET /instructors/:id` (protegida)

Parâmetro de rota:
- `id` (`uuid`)

Resposta `200`: objeto de instrutor.

### `PUT /instructors/:id` (INSTRUCTOR)

Parâmetro de rota:
- `id` (`uuid`)

Body (campos opcionais):

```json
{
  "name": "Novo nome",
  "email": "novo@email.com",
  "licenseNumber": "NOVA123",
  "category": "A"
}
```

Resposta `200`: objeto de instrutor atualizado.

### `GET /instructors/:id/stats` (protegida)

Parâmetro de rota:
- `id` (`uuid`)

Resposta `200`: estatísticas do instrutor.

## Veículos

### `POST /vehicles` (protegida)

Body:

```json
{
  "plate": "ABC1D23",
  "category": "B",
  "ownerType": "INSTRUCTOR | STUDENT",
  "ownerId": "uuid",
  "hasDualControl": true
}
```

Resposta `201`: objeto do veículo criado.

### `GET /vehicles` (protegida)

Query params obrigatórios:
- `ownerId` (`uuid`)
- `ownerType` (`INSTRUCTOR | STUDENT`)

Resposta `200`: lista de veículos do proprietário.

### `GET /vehicles/:id` (protegida)

Parâmetro de rota:
- `id` (`uuid`)

Resposta `200`: objeto de veículo.

### `PATCH /vehicles/:id/status` (ADMIN)

Parâmetro de rota:
- `id` (`uuid`)

Body:

```json
{
  "status": "APPROVED | REJECTED"
}
```

Resposta `200`: objeto de veículo atualizado.

## Aulas

### `POST /lessons` (STUDENT)

Body:

```json
{
  "instructorId": "uuid",
  "vehicleId": "uuid",
  "date": "2026-04-19",
  "startTime": "09:00",
  "durationMinutes": 60,
  "notes": "Opcional"
}
```

Regras:
- `date`: formato `YYYY-MM-DD`
- `startTime`: formato `HH:mm`
- `durationMinutes`: inteiro, mínimo `30`

Resposta `201`: objeto de aula criada.

### `GET /lessons` (protegida)

Query params opcionais:
- `studentId` (`uuid`)
- `instructorId` (`uuid`)

Resposta `200`: lista de aulas.

### `PATCH /lessons/:id/complete` (INSTRUCTOR)

Parâmetro de rota:
- `id` (`uuid`)

Body:

```json
{
  "rating": 8.5,
  "notes": "Opcional",
  "difficulties": "Opcional"
}
```

Regras:
- `rating`: número entre `0` e `10`

Resposta `200`: objeto de aula concluída.

### `PATCH /lessons/:id/cancel` (protegida)

Parâmetro de rota:
- `id` (`uuid`)

Sem body.  
Resposta `200`: objeto de aula cancelada.

## Health

### `GET /health`

Resposta `200`:

```json
{
  "status": "ok"
}
```

## Padrão de erros

Erro de domínio/autenticação/autorização:

```json
{
  "message": "Texto do erro"
}
```

Erro de validação (Zod):

```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email"
    }
  ]
}
```
