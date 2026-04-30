# Documentação de Telas — DriveControl View

Descrição detalhada de cada tela da aplicação: objetivo, acesso, estrutura visual, dados e comportamentos.

---

## Mapa de Navegação

```
/ (Landing)
├── → /signin (Entrar)
├── → /signup/student (Cadastrar como Aluno)
└── → /signup/instructor (Cadastrar como Instrutor)

/signin
├── → /profile/student    (após login com role STUDENT)
└── → /dashboard/instructor (após login com role INSTRUCTOR)

/signup/student
└── → /profile/student    (após cadastro)

/signup/instructor
└── → /dashboard/instructor (após cadastro)

/profile/student (STUDENT)
└── → /instructors (Buscar instrutores)

/instructors (STUDENT)
/dashboard/instructor (INSTRUCTOR)
```

---

## Tela 1 — Landing Page

**Rota:** `/`
**Acesso:** Pública (qualquer visitante)
**Arquivos:** `src/components/pages/landing/`

### Objetivo
Apresentar a plataforma DriveControl a visitantes que ainda não possuem conta. Explicar o propósito do sistema e direcionar o usuário para o cadastro ou login.

### Estrutura Visual

```
┌─────────────────────────────────────────────┐
│ HEADER                                       │
│ DriveControl                    [Entrar]     │
├─────────────────────────────────────────────┤
│ HERO SECTION                                 │
│                                              │
│  Badge: "Gestão de Aulas de Direção"         │
│                                              │
│  A plataforma completa para                  │
│  instrutores e alunos                        │
│                                              │
│  Subtítulo descritivo do sistema             │
│                                              │
│  [Sou Aluno — Começar grátis]               │
│  [Sou Instrutor — Cadastrar]                │
├─────────────────────────────────────────────┤
│ FEATURES SECTION (fundo cinza)               │
│                                              │
│  Tudo que você precisa para organizar...     │
│                                              │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│ │Agendamento│ │ Veículos │ │Progresso │     │
│ └──────────┘ └──────────┘ └──────────┘     │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│ │Instrutores│ │   Aulas  

 │ │  DETRAN  │     │
│ └──────────┘ └──────────┘ └──────────┘     │
├─────────────────────────────────────────────┤
│ FOOTER                                       │
│         © 2026 DriveControl                  │
└─────────────────────────────────────────────┘
```

### Comportamentos
| Ação | Resultado |
|---|---|
| Clica em "Entrar" (header) | Navega para `/signin` |
| Clica em "Sou Aluno" | Navega para `/signup/student` |
| Clica em "Sou Instrutor" | Navega para `/signup/instructor` |

### Services utilizados
Nenhum. Tela estática sem chamadas à API.

### Arquivos relevantes
- `landing.model.ts` — `ILandingViewProps`
- `landing.view-model.ts` — `useLandingViewModel()` com handlers de navegação
- `landing.view.tsx` — Hero, features grid, header, footer
- `landing.component.tsx` — Binder sem injeção de service

---

## Tela 2 — Signin (Login)

**Rota:** `/signin`
**Acesso:** Pública
**Arquivos:** `src/components/pages/signin/`

### Objetivo
Autenticar um usuário existente (aluno ou instrutor) e redirecioná-lo para a tela correspondente ao seu papel.

### Estrutura Visual

```
┌─────────────────────────────────┐
│ DriveControl                    │
│ Bem-vindo de volta              │
│ Entre com sua conta...          │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ E-mail                      │ │
│ │ [________________________]  │ │
│ │                             │ │
│ │ Senha                       │ │
│ │ [________________________]  │ │
│ │                             │ │
│ │ [     Entrar     ]          │ │
│ └─────────────────────────────┘ │
│                                 │
│ Não tem conta?                  │
│ Cadastrar como Aluno | Instrutor│
└─────────────────────────────────┘
```

### Campos do formulário
| Campo | Tipo | Validação |
|---|---|---|
| E-mail | `TextInput` | Email válido (Zod) |
| Senha | `PasswordInput` | Mínimo 6 caracteres |

### Comportamentos
| Ação | Resultado |
|---|---|
| Submit com dados válidos | Chama `authService.signin`, salva token, redireciona |
| Role = `STUDENT` | Redireciona para `/profile/student` |
| Role = `INSTRUCTOR` | Redireciona para `/dashboard/instructor` |
| Erro na API | Notificação vermelha: "E-mail ou senha incorretos" |
| Submit com dados inválidos | Erros inline nos campos |
| Clica em "Cadastrar como Aluno" | Navega para `/signup/student` |
| Clica em "Cadastrar como Instrutor" | Navega para `/signup/instructor` |

### Services utilizados
- `authService.signin(email, password)` — via `AuthContext.signin()`

---

## Tela 3a — Cadastro de Aluno

**Rota:** `/signup/student`
**Acesso:** Pública
**Arquivos:** `src/components/pages/signup/student/`

### Objetivo
Permitir que um novo aluno crie sua conta na plataforma. Após o cadastro, o login é feito automaticamente.

### Estrutura Visual

```
┌─────────────────────────────────┐
│ DriveControl                    │
│ Cadastro de Aluno               │
│ Crie sua conta para...          │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Nome completo               │ │
│ │ E-mail                      │ │
│ │ CPF (somente números)       │ │
│ │ Categoria desejada [Select] │ │
│ │ Senha                       │ │
│ │ Confirmar senha             │ │
│ │                             │ │
│ │ [     Criar conta     ]     │ │
│ └─────────────────────────────┘ │
│ Já tem conta? Entrar            │
└─────────────────────────────────┘
```

### Campos do formulário
| Campo | Tipo | Validação |
|---|---|---|
| Nome completo | `TextInput` | Mínimo 2 caracteres |
| E-mail | `TextInput` | Email válido |
| CPF | `TextInput` | Exatamente 11 dígitos numéricos |
| Categoria desejada | `Select` | A, B, AB, C, D ou E (obrigatório) |
| Senha | `PasswordInput` | Mínimo 6 caracteres |
| Confirmar senha | `PasswordInput` | Igual à senha |

### Comportamentos
| Ação | Resultado |
|---|---|
| Submit válido | `studentService.create()` → `authService.signin()` → `/profile/student` |
| Senhas diferentes | Erro inline em "Confirmar senha" |
| Erro na API | Notificação vermelha |

### Services utilizados
- `studentService.create(input)` — cria o aluno
- `authService.signin(email, password)` — via `AuthContext.signin()`

---

## Tela 3b — Cadastro de Instrutor

**Rota:** `/signup/instructor`
**Acesso:** Pública
**Arquivos:** `src/components/pages/signup/instructor/`

### Objetivo
Permitir que um instrutor independente crie sua conta com os dados profissionais necessários.

### Estrutura Visual

```
┌─────────────────────────────────┐
│ DriveControl                    │
│ Cadastro de Instrutor           │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Nome completo               │ │
│ │ E-mail                      │ │
│ │ Número da CNH               │ │
│ │ Categoria habilitada [Sel.] │ │
│ │ Senha                       │ │
│ │ Confirmar senha             │ │
│ │                             │ │
│ │ [Criar conta de instrutor]  │ │
│ └─────────────────────────────┘ │
│ Já tem conta? Entrar            │
└─────────────────────────────────┘
```

### Campos do formulário
| Campo | Tipo | Validação |
|---|---|---|
| Nome completo | `TextInput` | Mínimo 2 caracteres |
| E-mail | `TextInput` | Email válido |
| Número da CNH | `TextInput` | Mínimo 9 caracteres |
| Categoria habilitada | `Select` | A, B, AB, C, D ou E (obrigatório) |
| Senha | `PasswordInput` | Mínimo 6 caracteres |
| Confirmar senha | `PasswordInput` | Igual à senha |

### Comportamentos
| Ação | Resultado |
|---|---|
| Submit válido | `instructorService.create()` → `authService.signin()` → `/dashboard/instructor` |
| Senhas diferentes | Erro inline em "Confirmar senha" |
| Erro na API | Notificação vermelha |

### Services utilizados
- `instructorService.create(input)` — cria o instrutor
- `authService.signin(email, password)` — via `AuthContext.signin()`

---

## Tela 4 — Busca de Instrutores

**Rota:** `/instructors`
**Acesso:** Protegida — apenas `STUDENT`
**Arquivos:** `src/components/pages/instructor-search/`

### Objetivo
Permitir que alunos encontrem e visualizem os perfis de instrutores disponíveis, com filtros por nome e categoria.

### Estrutura Visual

```
┌─────────────────────────────────────────────────┐
│ APPSHELL HEADER                                  │
│ DriveControl    [Instrutores] [Perfil]  [Sair]   │
├─────────────────────────────────────────────────┤
│ Encontre um Instrutor                            │
│ Busque instrutores disponíveis...                │
│                                                  │
│ [🔍 Buscar por nome...    ] [Categoria ▾] [✕]   │
│                                                  │
│ ┌────────────┐ ┌────────────┐ ┌────────────┐   │
│ │ Nome        │ │ Nome        │ │ Nome        │  │
│ │ Badge: B    │ │ Badge: AB   │ │ Badge: A    │  │
│ │ email@...   │ │ email@...   │ │ email@...   │  │
│ │ ⭐ 8.5 • 24  │ │ ⭐ 9.0 • 31  │ │ ⭐ 7.8 • 12  │  │
│ │ [Ver perfil]│ │ [Ver perfil]│ │ [Ver perfil]│  │
│ └────────────┘ └────────────┘ └────────────┘   │
└─────────────────────────────────────────────────┘
```

### Filtros disponíveis
| Filtro | Tipo | Comportamento |
|---|---|---|
| Busca por nome | `TextInput` | Filtra a listagem em tempo real |
| Categoria | `Select` | Filtra por categoria (A, B, AB, C, D, E) com opção de limpar |

### Estados da listagem
| Estado | Exibição |
|---|---|
| Carregando | 6 `Skeleton` cards |
| Sem resultados | Ícone + mensagem "Nenhum instrutor encontrado" |
| Com resultados | Grid responsivo de cards (1→2→3 colunas) |

### Card do instrutor
Exibe: nome, badge de categoria, e-mail, avaliação média (⭐), total de aulas, botão "Ver perfil".

### Services utilizados
- `instructorService.list({ search, category })` — via React Query, com `instructorQueryKeys.list(filters)`

---

## Tela 5 — Perfil do Aluno

**Rota:** `/profile/student`
**Acesso:** Protegida — apenas `STUDENT`
**Arquivos:** `src/components/pages/student-profile/`

### Objetivo
Permitir que o aluno visualize e edite seus dados pessoais, acompanhe seu histórico de aulas e monitore seu progresso.

### Estrutura Visual

```
┌─────────────────────────────────────────────────┐
│ APPSHELL HEADER                                  │
├─────────────────────────────────────────────────┤
│ [👤 Perfil] [📖 Aulas] [📊 Progresso]           │
│                                                  │
│ ── TAB: PERFIL ──────────────────────────────   │
│ ┌────────────────────────────────────────────┐  │
│ │ Dados Pessoais               [Editar]       │  │
│ │                                             │  │
│ │ Nome:              João Silva               │  │
│ │ E-mail:            joao@email.com           │  │
│ │ CPF:               123.456.789-00           │  │
│ │ Categoria desejada: [B]                     │  │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ ── TAB: AULAS ───────────────────────────────   │
│ ┌────────────────────────────────────────────┐  │
│ │ 20/05/2026 — 09:00   Instrutor: Carlos     │  │
│ │                              ⭐ 8   [CONCLUÍDA] │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ ── TAB: PROGRESSO ───────────────────────────   │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│ │  12  │ │   8  │ │ 8.5  │ │ 480m │           │
│ │Agend.│ │Concl.│ │Média │ │Tempo │           │
│ └──────┘ └──────┘ └──────┘ └──────┘           │
└─────────────────────────────────────────────────┘
```

### Tab: Perfil
Exibe os dados do aluno com botão "Editar" que abre um modal.

**Modal de edição:**
- Campo: Nome completo
- Campo: Categoria desejada (Select)
- Botão: "Salvar alterações" com loading

### Tab: Aulas
Lista todas as aulas do aluno ordenadas por data. Cada item exibe:
- Data e horário
- Nome do instrutor
- Avaliação recebida (se concluída)
- Badge de status com cores: `SCHEDULED` (azul), `IN_PROGRESS` (amarelo), `COMPLETED` (verde), `CANCELLED` (vermelho)

**Empty state:** "Você ainda não possui aulas registradas."

### Tab: Progresso
4 cards com métricas:
- Aulas agendadas (total)
- Aulas concluídas
- Média de avaliação
- Tempo total de direção (em minutos)

### Services utilizados
- `studentService.getMe()` — dados do perfil
- `studentService.update(id, input)` — atualiza perfil
- `lessonService.listByStudent(studentId)` — histórico de aulas

---

## Tela 6 — Dashboard do Instrutor

**Rota:** `/dashboard/instructor`
**Acesso:** Protegida — apenas `INSTRUCTOR`
**Arquivos:** `src/components/pages/instructor-dashboard/`

### Objetivo
Painel central do instrutor para monitorar métricas, gerenciar seu perfil, registrar aulas realizadas e visualizar o status de validação DETRAN.

### Estrutura Visual

```
┌─────────────────────────────────────────────────┐
│ APPSHELL HEADER                                  │
│ DriveControl       [Dashboard]    Nome   [Sair]  │
├─────────────────────────────────────────────────┤
│ [📊 Dashboard] [👤 Perfil] [📖 Aulas] [🛡 DETRAN]│
│                                                  │
│ ── TAB: DASHBOARD ───────────────────────────   │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│ │  42  │ │  38  │ │ 9.1  │ │   4  │           │
│ │Total │ │Concl.│ │Média │ │Próx. │           │
│ └──────┘ └──────┘ └──────┘ └──────┘           │
│ ┌────────────────────────────────────────────┐  │
│ │  Tempo total: 1.140 min de aulas ministradas│  │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ ── TAB: PERFIL ──────────────────────────────   │
│ (igual ao perfil do aluno, com campos de CNH)   │
│                                                  │
│ ── TAB: AULAS ───────────────────────────────   │
│ ┌────────────────────────────────────────────┐  │
│ │ 22/05/2026 — 10:00   Aluno: Maria          │  │
│ │              [AGENDADA]  [✓ Registrar]      │  │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ ── TAB: DETRAN ──────────────────────────────   │
│ ✅ CNH Válida                                    │
│ ✅ Credenciamento Ativo                          │
│ ℹ️  Categoria: B                                 │
│ ⚠️  Esta validação é simulada...                 │
└─────────────────────────────────────────────────┘
```

### Tab: Dashboard
5 métricas em cards:
- Total de aulas
- Aulas concluídas
- Avaliação média dos alunos
- Próximas aulas (status `SCHEDULED`)
- Tempo total de aulas ministradas (em minutos)

### Tab: Perfil
Exibe os dados do instrutor com botão "Editar" que abre modal.

**Modal de edição:**
- Campo: Nome
- Campo: Categoria (Select)
- Botão: "Salvar alterações"

### Tab: Aulas
Lista todas as aulas. Aulas com status `SCHEDULED` exibem o botão **"Registrar"** que abre o modal de conclusão de aula.

**Modal de registro de aula:**
- Campo: Avaliação do aluno (1–10) com `NumberInput`
- Campo: Observações (`Textarea`)
- Campo: Dificuldades (`Textarea`)
- Botão: "Confirmar aula"

Ao confirmar, o status da aula muda para `COMPLETED` e o cache é invalidado.

### Tab: DETRAN (Simulado)
Exibe o status de validação simulado do instrutor:
- ✅ CNH Válida
- ✅ Credenciamento Ativo
- ℹ️ Categoria habilitada
- Aviso em amarelo explicando que é uma simulação acadêmica

### Services utilizados
- `instructorService.getById(userId)` — dados do instrutor
- `instructorService.update(id, input)` — atualiza perfil
- `lessonService.listByInstructor(instructorId)` — lista aulas
- `lessonService.complete(id, input)` — registra aula como concluída

---

## Componentes Compartilhados

### AppShell (`shared/layout/app-shell/`)

Layout principal com header e navbar lateral. Presente em todas as rotas autenticadas.

**Header:**
- Logo "DriveControl" à esquerda
- Nome do usuário logado + botão "Sair" à direita
- Burger menu em mobile

**Navbar (condicional por role):**
| Role | Links |
|---|---|
| `STUDENT` | Instrutores, Meu Perfil |
| `INSTRUCTOR` | Dashboard |

### ProtectedRoute (`shared/layout/protected-route/`)

Componente wrapper que protege rotas autenticadas.

| Situação | Comportamento |
|---|---|
| Sessão carregando | Exibe `Loader` centralizado |
| Não autenticado | Redireciona para `/signin` |
| Role não autorizada | Redireciona para `/` |
| Autenticado e autorizado | Renderiza `children` normalmente |

### TextField (`shared/fields/text-field/`)

Wrapper do `TextInput` do Mantine integrado com `useForm`.

```typescript
<TextField
  name="email"
  label="E-mail"
  form={form}
  placeholder="seu@email.com"
/>
```

---

## Status de Aulas (Referência)

| Status | Cor | Descrição |
|---|---|---|
| `SCHEDULED` | Azul | Aula agendada, ainda não realizada |
| `IN_PROGRESS` | Amarelo | Aula em andamento (integração IoT) |
| `COMPLETED` | Verde | Aula concluída e registrada pelo instrutor |
| `CANCELLED` | Vermelho | Aula cancelada |

---

## Categorias de Habilitação (Referência)

| Código | Descrição |
|---|---|
| A | Motocicleta |
| B | Automóvel |
| AB | Motocicleta e Automóvel |
| C | Veículo de carga |
| D | Transporte de passageiros |
| E | Combinação de veículos |
