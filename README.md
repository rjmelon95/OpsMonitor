# OpsMonitor — IT Operations

Aplicação web demonstrativa para registro, acompanhamento e análise de incidentes de Tecnologia da Informação.

## Sobre o projeto

O OpsMonitor foi desenvolvido para centralizar informações de incidentes, facilitar o acompanhamento das ocorrências e oferecer indicadores para apoiar a análise operacional.

O projeto reúne funcionalidades relacionadas à gestão de incidentes, monitoramento demonstrativo, geração de relatórios, controle de acesso e auditoria.

A aplicação também utiliza conceitos de ITSM e gerenciamento de incidentes, servindo como projeto prático de aprendizado e aplicação de regras de negócio em um ambiente de operações de TI.

## Aplicação online

https://opsmonitor.onrender.com/

## Funcionalidades

### Gestão de incidentes

- Cadastro e edição de incidentes.
- Identificação automática no padrão INC-0001.
- Pesquisa por identificador ou título.
- Filtros por status e prioridade.
- Controle do fluxo de atendimento.
- Registro de histórico de alterações.
- Validação da resolução e reabertura de incidentes.

### Dashboard e relatórios

- Dashboard com indicadores operacionais.
- Relatórios por prioridade, status e sistema.
- Exportação de dados em CSV.
- Visualização de informações para análise operacional.

### Monitoramento e auditoria

- Monitoramento demonstrativo de sistemas.
- Registro de alterações e mudanças de status.
- Registro de exclusões de incidentes.
- Identificação do usuário responsável pelas ações.
- Consulta aos registros de auditoria conforme o perfil de acesso.

### Gerenciamento de usuários

- Listagem de usuários cadastrados.
- Controle de acesso por perfil.
- Perfis de Administrador e Analista.
- Alteração de permissões por administradores.
- Proteção contra alteração do próprio perfil.
- Proteção contra remoção do último administrador.

## Controle de acesso e segurança

A aplicação utiliza autenticação do Supabase e políticas de Row Level Security (RLS) para controlar o acesso aos dados.

**Administrador:**
- Acesso às funcionalidades operacionais.
- Visualização global dos registros de auditoria.
- Gerenciamento dos perfis dos usuários.

**Analista:**
- Acesso às funcionalidades operacionais.
- Visualização e gerenciamento dos próprios incidentes.
- Sem acesso às áreas de auditoria e gerenciamento de usuários.

O isolamento dos incidentes é realizado no banco de dados, garantindo que cada usuário tenha acesso somente aos próprios registros.

## Tecnologias utilizadas

- **React:** construção da interface e componentes.
- **JavaScript:** implementação das funcionalidades e regras de negócio.
- **Vite:** ambiente de desenvolvimento e build.
- **CSS:** estilização da aplicação.
- **Supabase:** autenticação, persistência de dados e comunicação com o banco.
- **PostgreSQL:** banco de dados relacional.
- **Git e GitHub:** versionamento e gerenciamento do código-fonte.
- **Render:** hospedagem e publicação da aplicação.
- **Inteligência Artificial:** apoio à análise de problemas, revisão de código, estruturação de soluções e aprendizado durante o desenvolvimento.

## Documentação

A documentação técnica está disponível na pasta `docs`:

| Documento | Descrição |
|---|---|
| 01-visao-geral.md | Objetivo, escopo e apresentação |
| 02-requisitos-funcionais.md | Funcionalidades do sistema |
| 03-regras-de-negocio.md | Regras e validações |
| 04-requisitos-nao-funcionais.md | Características técnicas e limitações |
| 05-plano-de-testes.md | Cenários e resultados esperados |

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Conta e projeto configurado no Supabase

### Instalação

Clone o repositório:

```bash
git clone https://github.com/rjmelon95/OpsMonitor.git
```

Entre na pasta do projeto:

```bash
cd OpsMonitor
```

Instale as dependências:

```bash
npm install
```

### Configuração do Supabase

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
VITE_SUPABASE_URL=SUA_URL_DO_SUPABASE
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_PUBLICA_DO_SUPABASE
```

Configure também no Supabase as tabelas, políticas de segurança e funções utilizadas pela aplicação.

### Executar a aplicação

```bash
npm run dev
```

Acesse o endereço informado pelo Vite no terminal, normalmente:

```text
http://localhost:5173
```

## Armazenamento e limitações

O projeto utiliza Supabase e PostgreSQL para persistência dos incidentes e registros de auditoria, além do Supabase Auth para autenticação dos usuários.

O monitoramento apresentado é demonstrativo e não representa uma integração em tempo real com ferramentas externas ou ambientes de produção.

O projeto não possui integração direta com o ServiceNow. A relação com a plataforma está no estudo e aplicação prática de conceitos de ITSM e gerenciamento de incidentes.

## Possíveis evoluções

- Integração com ferramentas externas de monitoramento.
- Ampliação dos indicadores operacionais.
- Evolução dos relatórios e recursos de análise.
- Implementação de novas funcionalidades relacionadas à gestão de serviços de TI.

## Objetivo profissional

Projeto desenvolvido como demonstração prática de conhecimentos em análise de sistemas, requisitos funcionais e não funcionais, regras de negócio, sustentação, gerenciamento de incidentes, controle de acesso e validação de funcionalidades.

Durante o desenvolvimento, foram utilizadas ferramentas de Inteligência Artificial como apoio ao aprendizado, análise de problemas e implementação das funcionalidades.
