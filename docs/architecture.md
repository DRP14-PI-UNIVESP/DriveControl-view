# Arquitetura do DriveControl View

## Visão Geral

O **DriveControl View** é uma SPA (Single Page Application) desenvolvida com React + TypeScript, seguindo a arquitetura **MVVM (Model-View-ViewModel)** com separação clara de responsabilidades entre camadas de UI e dados.

---

## Stack Tecnológica

| Tecnologia | Finalidade |
|---|---|
| **Vite + React 19 + TypeScript** | Bundler, framework UI e tipagem estática |
| **React Router v6** | Roteamento client-side |
| **Mantine v7** | Componentes de UI (inputs, modals, layout) |
| **@mantine/form + zod** | Formulários com validação via schema |
| **@tanstack/react-query v5** | Fetching, cache e sincronização de dados |
| **Axios** | HTTP client configurado com interceptors |
| **Zod** | Validação de schemas de formulário |
| **@tabler/icons-react** | Biblioteca de ícones |

---

## Estrutura de Diretórios

```
src/
├── App.tsx                      # Raiz: monta todos os providers
├── main.tsx                     # Entry point do React
│
├── routes/
│   └── index.tsx                # Definição de todas as rotas da aplicação
│
├── constants/
│   └── routes.constant.ts       # Paths de rota como constantes tipadas
│
├── configs/
│   └── query-client.ts          # Instância global do QueryClient
│
├── lib/
│   └── http-client.ts           # Axios configurado + interface IHttpClient
│
├── types/
│   ├── http.type.ts             # Tipos genéricos de parâmetros HTTP
│   └── user-role.type.ts        # Union type dos papéis de usuário
│
├── contexts/
│   └── auth/
│       ├── auth.context.ts      # Interface + createContext do AuthContext
│       ├── auth.provider.tsx    # Estado de sessão e lógica de auth
│       └── use-auth.hook.ts     # Hook useAuth() com guard de contexto
│
├── components/
│   ├── pages/                   # Uma pasta por página da aplicação
│   │   └── nome-da-pagina/
│   │       ├── nome.model.ts
│   │       ├── nome.view-model.ts
│   │       ├── nome.view.tsx
│   │       └── nome.component.tsx
│   │
│   └── shared/                  # Componentes reutilizáveis
│       ├── fields/              # Inputs e campos de formulário
│       ├── layout/              # AppShell, ProtectedRoute
│       ├── buttons/             # (espaço para botões customizados)
│       └── dialogs/             # (espaço para diálogos genéricos)
│
└── resources/
    └── services/                # Uma pasta por recurso da API
        └── nome-do-recurso/
            ├── dtos/
            │   ├── nome.domain.dto.ts
            │   └── nome.persistence.dto.ts
            ├── nome.service.ts
            ├── nome.mapper.ts
            ├── nome.query-key.ts
            ├── nome.type.ts
            └── index.ts
```

---

## Arquitetura MVVM

Cada componente de página segue o padrão MVVM com **4 arquivos de responsabilidade única**:

Arquitetura Geral

flowchart TD
    subgraph ui [UI Layer]
        Component["Component (Binder)"] --> ViewModel
        ViewModel --> View
        ViewModel --> Model
        View --> Model
    end

    subgraph data [Data Layer]
        Service --> Mapper
        Service --> QueryKey
        Mapper --> DTOs
    end

    subgraph global [Global]
        AuthContext
        HttpClient
        Routes
    end

    Component -->|"injeta service"| Service
    ViewModel -->|"useAuth()"| AuthContext
    Service -->|"axios instance"| HttpClient
    Routes -->|"ProtectedRoute"| AuthContext

```
nome-da-pagina/
├── nome.model.ts        → Contratos (interfaces, tipos, schema Zod)
├── nome.view-model.ts   → Lógica e estado (hook React)
├── nome.view.tsx        → Renderização pura (JSX sem lógica)
└── nome.component.tsx   → Binder: conecta ViewModel → View, injeta services
```

### Responsabilidades de cada arquivo

#### `nome.model.ts` — Contratos
- Define `interfaces`, `types` e schemas de validação com **Zod**
- Exporta os tipos de props públicas do componente (`IPageProps`)
- Exporta o tipo de props da view (`IPageViewProps`) derivado do ViewModel
- **Não importa** hooks, JSX ou lógica de UI

```typescript
// Exemplo: signin.model.ts
import * as z from 'zod';
import type { useSigninViewModel } from './signin.view-model';

export const signinValidationSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo de 6 caracteres'),
});

export type ISigninFormValues = z.infer<typeof signinValidationSchema>;

export interface ISigninPageProps {
  onSubmit(values: ISigninFormValues): Promise<void>;
}

// Tipo derivado automaticamente do retorno do ViewModel
export type ISigninPageViewProps = ReturnType<typeof useSigninViewModel>;
```

#### `nome.view-model.ts` — Lógica
- Hook React que recebe props (incluindo services injetados pelo Binder)
- Gerencia estado (`useState`, `useQuery`, `useMutation`)
- Nunca retorna JSX — apenas dados e handlers
- Recebe o service como parâmetro (injeção de dependência)

```typescript
// Exemplo: signin.view-model.ts
export function useSigninViewModel({ onSubmit }: ISigninPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<ISigninFormValues>({
    initialValues: { email: '', password: '' },
    validate: zodResolver(signinValidationSchema),
  });

  const handleSubmit = form.onSubmit(async (values) => {
    setIsSubmitting(true);
    try { await onSubmit(values); }
    finally { setIsSubmitting(false); }
  });

  return { form, isSubmitting, handleSubmit };
}
```

#### `nome.view.tsx` — Renderização
- Componente React que recebe **tudo via props** (vindas do ViewModel)
- Sem `useState`, `useEffect`, `useQuery` próprios
- Sem imports de services
- Apenas JSX + componentes do Mantine

```typescript
// Exemplo: signin.view.tsx
export function SigninView({ form, isSubmitting, handleSubmit }: ISigninPageViewProps) {
  return (
    <form onSubmit={handleSubmit} noValidate>
      <TextInput {...form.getInputProps('email')} />
      <Button type="submit" loading={isSubmitting}>Entrar</Button>
    </form>
  );
}
```

#### `nome.component.tsx` — Binder
- Importa o service concreto e injeta no ViewModel
- Único arquivo que conhece os services
- Lógica de navegação e notificações pós-ação ficam aqui

```typescript
// Exemplo: signin.component.tsx
export function SigninPage() {
  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values: ISigninFormValues) => {
    await signin(values);
    navigate(ROUTES.STUDENT_PROFILE);
  };

  const viewModel = useSigninViewModel({ onSubmit: handleSubmit });
  return <SigninView {...viewModel} />;
}
```

---

## Camada de Dados (Resources/Services)

Cada recurso da API tem uma pasta em `src/resources/services/` com a seguinte estrutura:

### DTOs (Data Transfer Objects)
- **`nome.domain.dto.ts`** — Interface usada na camada de UI (camelCase)
- **`nome.persistence.dto.ts`** — Interface que vem/vai para a API (snake_case)

### Mapper
Converte entre DTO de persistência (snake_case) e domínio (camelCase):

```typescript
class AuthMapper {
  toDomain(persistence: IAuthPersistenceDTO): IAuthDomainDTO {
    return {
      id: persistence.id,
      firstName: persistence.first_name, // snake → camel
    };
  }
}
export const authMapper = new AuthMapper();
```

### Service
Classe com métodos HTTP que recebe `IHttpClient` no construtor para testabilidade:

```typescript
export class AuthService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async signin(input: ISigninInput): Promise<IAuthDomainDTO> {
    const response = await this.httpClient.post<IAuthPersistenceDTO>('/auth/signin', input);
    return authMapper.toDomain(response.data);
  }
}
```

### Query Key
Classe com factory methods para chaves do React Query:

```typescript
class AuthQueryKeys {
  all()          { return ['auth'] as const; }
  me()           { return [...this.all(), 'me'] as const; }
  detail(id)     { return [...this.all(), 'detail', id] as const; }
}
export const authQueryKeys = new AuthQueryKeys();
```

### Index
Re-exporta tudo e instancia o service com o `httpClient` concreto:

```typescript
import { httpClient } from '@/lib/http-client';
import { AuthService } from './auth.service';

export const authService = new AuthService(httpClient);
export { AuthService } from './auth.service';
export type { IAuthDomainDTO } from './dtos/auth.domain.dto';
// ...
```

---

## Fluxo de Dados

```
[Usuário interage com View]
        ↓
[View chama handler (do ViewModel via props)]
        ↓
[ViewModel executa lógica / chama service]
        ↓
[Service faz requisição HTTP via httpClient]
        ↓
[API retorna DTO de persistência]
        ↓
[Mapper converte para DTO de domínio]
        ↓
[React Query armazena em cache]
        ↓
[ViewModel retorna dados atualizados]
        ↓
[View re-renderiza com novos dados]
```

---

## Autenticação

O `AuthContext` gerencia o estado global de sessão:

- **Token** é armazenado em `localStorage` com a chave `drivecontrol:token`
- No mount do `AuthProvider`, o token é verificado e o perfil é carregado via `GET /auth/me`
- O `httpClient` automaticamente anexa o Bearer token em todos os requests
- Em resposta `401`, o interceptor limpa o token e redireciona para `/signin`
- O hook `useAuth()` fornece: `user`, `isAuthenticated`, `isLoading`, `signin()`, `signout()`

---

## Rotas e Proteção

As rotas são definidas em `src/routes/index.tsx` com `createBrowserRouter`:

| Rota | Componente | Proteção |
|---|---|---|
| `/` | `LandingPage` | Pública |
| `/signin` | `SigninPage` | Pública |
| `/signup/student` | `SignupStudentPage` | Pública |
| `/signup/instructor` | `SignupInstructorPage` | Pública |
| `/instructors` | `InstructorSearchPage` | STUDENT |
| `/profile/student` | `StudentProfilePage` | STUDENT |
| `/dashboard/instructor` | `InstructorDashboardPage` | INSTRUCTOR |

O componente `ProtectedRoute` recebe `allowedRoles` e:
1. Exibe `Loader` enquanto a sessão carrega
2. Redireciona para `/signin` se não autenticado
3. Redireciona para `/` se role não permitida

---

## Princípios e Boas Práticas

### 1. Separação de responsabilidades (SRP)
Cada arquivo tem uma única razão para mudar. A View não sabe que existe uma API. O ViewModel não sabe que existe um botão na tela.

### 2. Injeção de dependência
Services nunca são importados diretamente nos ViewModels. O Binder injeta o service concreto, permitindo que testes passem mocks facilmente.

### 3. Tipagem forte
- Todos os retornos de função são tipados
- Sem `any` (exceto em helpers genéricos com comentário de justificativa)
- DTOs separados para domínio e persistência garantem que a API nunca "vaze" para a UI

### 4. Query Keys como classes
Evita strings mágicas e garante consistência nas invalidações de cache:
```typescript
// ✅ Correto
queryClient.invalidateQueries({ queryKey: studentQueryKeys.me() });

// ❌ Evitar
queryClient.invalidateQueries({ queryKey: ['students', 'me'] });
```

### 5. Mutations com feedback
Toda `useMutation` deve ter `onSuccess` e `onError` com notificação via `notifications.show()`.

### 6. Formulários
- Sempre usar `useForm` do `@mantine/form` com `zodResolver`
- O schema Zod fica no `model.ts`
- Forms usam `<form onSubmit={handleSubmit}>` nativo (não `Flex component="form"`)

### 7. Estados de loading e empty
Views devem tratar:
- **Loading**: usar `Skeleton` do Mantine
- **Empty state**: mensagem amigável com ícone
- **Erro**: notificação via `@mantine/notifications`

---

## Convenções de Nomenclatura

### Arquivos
| Tipo | Padrão | Exemplo |
|---|---|---|
| Component (Binder) | `nome.component.tsx` | `signin.component.tsx` |
| View | `nome.view.tsx` | `signin.view.tsx` |
| ViewModel | `nome.view-model.ts` | `signin.view-model.ts` |
| Model | `nome.model.ts` | `signin.model.ts` |
| Service | `nome.service.ts` | `auth.service.ts` |
| Mapper | `nome.mapper.ts` | `auth.mapper.ts` |
| Query Key | `nome.query-key.ts` | `auth.query-key.ts` |
| Type | `nome.type.ts` | `auth.type.ts` |
| DTO domínio | `nome.domain.dto.ts` | `auth.domain.dto.ts` |
| DTO persistência | `nome.persistence.dto.ts` | `auth.persistence.dto.ts` |
| Hook | `use-nome.hook.ts` | `use-auth.hook.ts` |

### Interfaces e Types
- Interfaces e types customizados começam com **`I`**: `ISigninFormProps`, `IAuthDomainDTO`
- Props públicas de componente: `IPageNameProps`
- Props da View (derivadas do ViewModel): `IPageNameViewProps`
- DTOs de domínio: `INomeDomainDTO`
- DTOs de persistência: `INomePersistenceDTO`

### Funções e variáveis
- ViewModels: `useNomeViewModel`
- Hooks de contexto: `useNome`
- Services instanciados: `nomeService` (camelCase)
- Query keys instanciadas: `nomeQueryKeys`
- Mappers instanciados: `nomeMapper`

---

## Como Implementar uma Nova Página

### Passo 1 — Adicionar a rota em `routes.constant.ts`

```typescript
// src/constants/routes.constant.ts
export const ROUTES = {
  // ... rotas existentes
  NOVA_PAGINA: '/nova-pagina',
} as const;
```

### Passo 2 — Criar a pasta e os 4 arquivos MVVM

```
src/components/pages/nova-pagina/
├── nova-pagina.model.ts
├── nova-pagina.view-model.ts
├── nova-pagina.view.tsx
└── nova-pagina.component.tsx
```

**`nova-pagina.model.ts`**
```typescript
import * as z from 'zod';
import type { useNovaPaginaViewModel } from './nova-pagina.view-model';

export const novaPaginaSchema = z.object({
  campo: z.string().min(1, 'Campo obrigatório'),
});

export type INovaPaginaFormValues = z.infer<typeof novaPaginaSchema>;

export interface INovaPaginaProps {
  meuService: MeuService; // injetado pelo Binder
}

export type INovaPaginaViewProps = ReturnType<typeof useNovaPaginaViewModel>;
```

**`nova-pagina.view-model.ts`**
```typescript
import { useQuery } from '@tanstack/react-query';
import { meuQueryKeys } from '@/resources/services/meu-recurso';
import type { INovaPaginaProps } from './nova-pagina.model';

export function useNovaPaginaViewModel({ meuService }: INovaPaginaProps) {
  const { data, isPending } = useQuery({
    queryKey: meuQueryKeys.list(),
    queryFn: () => meuService.list(),
  });

  return { data, isPending };
}
```

**`nova-pagina.view.tsx`**
```typescript
import { Container, Skeleton, Text } from '@mantine/core';
import type { INovaPaginaViewProps } from './nova-pagina.model';

export function NovaPaginaView({ data, isPending }: INovaPaginaViewProps) {
  if (isPending) return <Skeleton h={200} />;
  return (
    <Container>
      <Text>{JSON.stringify(data)}</Text>
    </Container>
  );
}
```

**`nova-pagina.component.tsx`**
```typescript
import { meuService } from '@/resources/services/meu-recurso';
import { useNovaPaginaViewModel } from './nova-pagina.view-model';
import { NovaPaginaView } from './nova-pagina.view';

export function NovaPagina() {
  const viewModel = useNovaPaginaViewModel({ meuService });
  return <NovaPaginaView {...viewModel} />;
}
```

### Passo 3 — Registrar a rota em `src/routes/index.tsx`

```typescript
import { NovaPagina } from '@/components/pages/nova-pagina/nova-pagina.component';

// Rota pública:
{
  path: ROUTES.NOVA_PAGINA,
  element: <NovaPagina />,
},

// Rota protegida por role:
{
  path: ROUTES.NOVA_PAGINA,
  element: (
    <ProtectedRoute allowedRoles={['STUDENT']}>
      <DriveControlAppShell>
        <NovaPagina />
      </DriveControlAppShell>
    </ProtectedRoute>
  ),
},
```

---

## Como Implementar um Novo Service

### Passo 1 — Criar a pasta do service

```
src/resources/services/novo-recurso/
├── dtos/
│   ├── novo-recurso.domain.dto.ts
│   └── novo-recurso.persistence.dto.ts
├── novo-recurso.service.ts
├── novo-recurso.mapper.ts
├── novo-recurso.query-key.ts
├── novo-recurso.type.ts
└── index.ts
```

### Passo 2 — Criar os DTOs

```typescript
// dtos/novo-recurso.domain.dto.ts
export interface INovoRecursoDomainDTO {
  id: string;
  minhaPropriedade: string; // camelCase
}

// dtos/novo-recurso.persistence.dto.ts
export interface INovoRecursoPersistenceDTO {
  id: string;
  minha_propriedade: string; // snake_case (como vem da API)
}
```

### Passo 3 — Criar o service, mapper, query-key e type

Seguir o padrão dos services existentes em `src/resources/services/auth/`.

### Passo 4 — Adicionar ao `index.ts`

```typescript
import { httpClient } from '@/lib/http-client';
import { NovoRecursoService } from './novo-recurso.service';

export const novoRecursoService = new NovoRecursoService(httpClient);
export { NovoRecursoService } from './novo-recurso.service';
// ...demais exports
```

---

## Como Implementar um Novo Shared Component

Criar em `src/components/shared/` na subcategoria adequada:

```
shared/
├── fields/     # Inputs e campos de formulário
├── buttons/    # Botões customizados
├── layout/     # Estrutura e containers
└── dialogs/    # Modais e drawers genéricos
```

Componentes simples (sem lógica) podem omitir o view-model e ter apenas `model.ts`, `view.tsx` e `component.tsx`.
