# DriveControl — Front-end

Plataforma web para gestão de aulas de direção, conectando alunos e instrutores de forma simples e eficiente.

---

## 📋 Overview

O **DriveControl** é uma plataforma que centraliza o processo de aprendizado para habilitação. Através dela é possível:

- Cadastrar e autenticar **alunos** e **instrutores**
- Alunos podem **buscar instrutores** disponíveis
- Instrutores gerenciam seu **dashboard** com métricas, agendamentos e veículos
- Acompanhar o histórico e progresso de aulas
- **Análise de dados** de desempenho e integração planejada com sistema **DETRAN**

---

## 🛠️ Tecnologias, Padrões e Ferramentas

### Core

| Tecnologia | Versão | Uso |
|---|---|---|
| [React](https://react.dev/) | 19 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Tipagem estática |
| [Vite](https://vitejs.dev/) | 8 | Build tool e dev server |

### UI & Estilo

| Tecnologia | Versão | Uso |
|---|---|---|
| [Mantine](https://mantine.dev/) | 9 | Biblioteca de componentes |
| [@tabler/icons-react](https://tabler.io/icons) | 3 | Ícones |
| [PostCSS](https://postcss.org/) | 8 | Processamento de CSS para o Mantine |

### Roteamento & Estado

| Tecnologia | Versão | Uso |
|---|---|---|
| [React Router DOM](https://reactrouter.com/) | 7 | Roteamento client-side |
| [@tanstack/react-query](https://tanstack.com/query) | 5 | Fetching, cache e estado de servidor |

### HTTP & Validação

| Tecnologia | Versão | Uso |
|---|---|---|
| [Axios](https://axios-http.com/) | 1 | Cliente HTTP com interceptors |
| [Zod](https://zod.dev/) | 4 | Validação de schemas de formulários e dados |
| [mantine-form-zod-resolver](https://github.com/mantinedev/mantine-form-zod-resolver) | 1 | Integração Zod + Mantine Form |

### Arquitetura & Padrões

- **MVVM** — Separação de responsabilidades em `Model`, `ViewModel`, `View` e `Component (Binder)`
- **Data Layer** — Serviços, Mappers, DTOs e Query Keys para comunicação com a API
- **Dependency Injection** — Serviços injetados nos ViewModels via Components
- **Protected Routes** — Guarda de rotas baseada em autenticação e papel do usuário (`STUDENT`, `INSTRUCTOR`, `ADMIN`)
- **Auth Context** — Gerenciamento global do estado de autenticação via React Context

> Consulte [`docs/architecture.md`](./docs/architecture.md) para uma documentação completa da arquitetura.

---

## ⚡ Quickstart

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://www.npmjs.com/) >= 9

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo de exemplo e ajuste a URL da API:

```bash
cp .env.example .env
```

O arquivo `.env` deve conter:

```env
VITE_API_URL=http://localhost:3000

# Dev only: deixe vazio em produção
VITE_DEV_MOCK_ROLE=
```

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em [http://localhost:5173](http://localhost:5173).

### 4. Build para produção

```bash
npm run build
```

### 5. Visualizar build de produção localmente

```bash
npm run preview
```

---

## 🔍 Visualizar telas protegidas (sem backend)

As telas de **Busca de Instrutores**, **Perfil do Aluno** e **Dashboard do Instrutor** são rotas protegidas. Para visualizá-las sem precisar de um backend, use o modo de mock de autenticação:

**1. No `.env`, defina o papel desejado:**

```env
# Para ver telas do aluno (/instructors e /profile/student):
VITE_DEV_MOCK_ROLE=STUDENT

# Para ver o dashboard do instrutor (/dashboard/instructor):
VITE_DEV_MOCK_ROLE=INSTRUCTOR
```

**2. Reinicie o dev server** (`npm run dev`) e acesse diretamente as rotas:

| Tela | Rota | Role necessário |
|---|---|---|
| Busca de Instrutores | `/instructors` | `STUDENT` |
| Perfil do Aluno | `/profile/student` | `STUDENT` |
| Dashboard do Instrutor | `/dashboard/instructor` | `INSTRUCTOR` |

> ⚠️ **Atenção:** `VITE_DEV_MOCK_ROLE` só funciona em ambiente de desenvolvimento (`npm run dev`). Em produção, o mock é automaticamente ignorado.

---

## 📁 Estrutura de Pastas

```
src/
├── components/
│   ├── pages/          # Páginas da aplicação (MVVM)
│   └── shared/         # Componentes reutilizáveis (MVVM)
├── configs/            # Configurações (QueryClient, etc.)
├── constants/          # Constantes globais (rotas, etc.)
├── contexts/           # Contextos React (auth, etc.)
├── lib/                # Clientes e utilitários base (httpClient)
├── resources/          # Camada de dados
│   └── services/       # Services, Mappers, DTOs, Query Keys
├── routes/             # Definição de rotas
└── types/              # Tipos e enums globais
```

---

## 🚀 Deploy

A aplicação está em produção:

- **Frontend:** [https://drive-control-two.vercel.app](https://drive-control-two.vercel.app)
- **API (backend):** [https://drivecontrol-api.onrender.com](https://drivecontrol-api.onrender.com)

### Vercel

O deploy é automático a cada push na branch `main`. Configuração:

| Setting | Valor |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` (padrão) |
| Output Directory | `dist` (padrão) |
| Install Command | `npm install` (padrão) |

### Variáveis de ambiente em produção

| Variável | Valor |
|---|---|
| `VITE_API_URL` | URL da API em produção (`https://drivecontrol-api.onrender.com`) |

> ⚠️ A primeira requisição após ~15 minutos de inatividade pode demorar 30-50s, pois o backend hiberna no plano free do Render.

---

## 📚 Documentação

| Arquivo | Conteúdo |
|---|---|
| [`docs/architecture.md`](./docs/architecture.md) | Arquitetura, princípios, boas práticas e como implementar novas features |
| [`docs/screens.md`](./docs/screens.md) | Documentação detalhada de cada tela da aplicação |
