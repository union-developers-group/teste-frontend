# Find People

Uma aplicação web para listar e visualizar detalhes de usuários, consumindo dados da [Random User API](https://randomuser.me/). Projeto desenvolvido como desafio técnico de Front-End.

---

## Stack

| Tecnologia | Versão |
|---|---|
| React + Vite | 19.x / 8.x |
| TypeScript | 6.x |
| React Router | 7.x |
| TanStack React Query | 5.x |
| Motion | 12.x |
| Sass | 1.x |
| Jest | 30.x |
| React Testing Library | 16.x |
| Storybook | 10.x |

---

## Funcionalidades

### Home
- **Tabela de usuários** com colunas: ID, Avatar, First Name, Last Name, Title, Date, Age, Actions
- **Busca em tempo real** por primeiro nome, último nome ou idade
- **Paginação** com 10 usuários por página e navegação por círculos numerados
- **Estado vazio** — mensagem "Nenhum resultado encontrado" quando a busca não retorna dados
- **Loading e erro** — feedback visual para carregamento e falhas de rede

### Perfil do Usuário (`/user/:id`)
- Avatar, nome completo e título
- Sistema de **abas** com três seções:
  - **Info** — First Name, Last Name, Title, Date, Age
  - **Location** — Street, City, State, Country, Postcode + mapa interativo
  - **Login** — Username, UUID, Email, Phone, Cell, Gender, Nationality
- **Mapa com geolocalização** via Google Maps Embed, buscando pelo endereço real do usuário

### Design System

| Elemento | Valor |
|---|---|
| Fundo da página | `#171717` (dark) / `#f0f0f0` (light) |
| Fundo dos cards | `#171717` (dark) / `#ffffff` (light) |
| Cor de destaque | `#811ac0` |
| Texto principal | `#f1f1f1` (dark) / `#1a1a1a` (light) |
| Texto secundário | `#a0a0a0` (dark) / `#666` (light) |
| Borda | `#333` (dark) / `#ddd` (light) |
| Max-width do conteúdo | 900px |
| Border-radius dos cards | 8px |

---

## Melhorias Implementadas

### 🌗 Modo Claro / Escuro
Toggle no canto superior direito que alterna entre os dois temas. A preferência é persistida no `localStorage` e todas as cores do sistema são gerenciadas via **CSS Custom Properties**, garantindo transição suave entre os temas sem necessidade de reload.

### 🗺️ Mapa Interativo na Aba Location
Ao acessar a aba **Location** no perfil do usuário, um mapa é renderizado dinamicamente utilizando o **Google Maps Embed**. O mapa busca automaticamente pelo endereço completo (rua, cidade, país) e exibe um **pino de localização** preciso, permitindo visualizar onde o usuário está localizado.

### 🖼️ Foto na Tabela de Usuários
Cada linha da tabela exibe o **thumbnail do avatar** do usuário ao lado do nome, facilitando a identificação visual. A coluna de avatar é mantida mesmo na versão **responsiva para mobile**.

### 📱 Responsividade
Em dispositivos móveis, a tabela reduz para apenas **ID, Avatar e First Name**, e a paginação oculta os números intermediários, mantendo apenas as setas de navegação.

---

## Como Rodar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Testes
npm test

# Storybook
npm run storybook
npm run build-storybook
```

---

## Estrutura do Projeto

```
src/
├── api/              # Serviço da API randomuser.me
├── components/
│   ├── Layout/       # Header + ThemeToggle + Outlet
│   ├── UserCard/     # Linha da tabela
│   ├── UserList/     # Tabela completa com estados
│   ├── SearchBar/    # Input de busca
│   ├── Pagination/   # Navegação por páginas
│   └── UserProfile/  # Perfil com abas e mapa
├── contexts/         # ThemeContext
├── hooks/            # React Query hooks
├── pages/
│   ├── HomePage/     # Lista + busca + paginação
│   └── ProfilePage/  # Perfil do usuário
├── styles/           # Variáveis e estilos globais
└── types/            # Tipos TypeScript
```

---

## Testes

**35 testes unitários** cobrindo todos os componentes e páginas, incluindo:

- Renderização com diferentes estados (loading, erro, vazio, sucesso)
- Interações do usuário (cliques, digitação, mudança de abas)
- Navegação entre rotas
- Alternância de tema
- Acessibilidade (roles, labels, aria-*)

```bash
npm test          # Executa todos os testes
npm test:watch    # Modo watch
```
