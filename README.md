# OpsMonitor — IT Operations

Aplicação web demonstrativa para registro, acompanhamento e análise de incidentes de Tecnologia da Informação.

## Sobre o projeto

O OpsMonitor foi desenvolvido para centralizar informações de incidentes, facilitar o acompanhamento das ocorrências e oferecer indicadores para apoiar a análise operacional.

O projeto reúne funcionalidades relacionadas à gestão de incidentes, monitoramento demonstrativo e geração de relatórios.

## Funcionalidades

- Cadastro e edição de incidentes.
- Identificação automática no padrão INC-0001.
- Pesquisa por identificador ou título.
- Filtros por status e prioridade.
- Controle do fluxo de atendimento.
- Registro de histórico de alterações.
- Validação da resolução e reabertura de incidentes.
- Dashboard com indicadores operacionais.
- Monitoramento demonstrativo de sistemas.
- Relatórios por prioridade, status e sistema.
- Exportação de dados em CSV.
- Persistência local dos registros.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- CSS
- LocalStorage
- Git e GitHub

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

### Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd Opsmonitor
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

Acesse o endereço informado pelo Vite no terminal, normalmente:

```text
http://localhost:5173
```

## Armazenamento e limitações

O projeto utiliza LocalStorage para armazenar os registros no próprio navegador.

Atualmente, não possui backend, banco de dados centralizado, autenticação ou compartilhamento de dados entre usuários.

Os indicadores apresentados na tela de monitoramento são simulados e não representam integrações com ambientes reais de produção.

## Possíveis evoluções

- Desenvolvimento de API própria.
- Integração com banco de dados.
- Autenticação e controle de acesso.
- Compartilhamento de registros entre usuários.
- Integração com ferramentas externas de monitoramento.
- Ampliação dos indicadores e recursos de relatórios.

## Objetivo profissional

Projeto desenvolvido como demonstração prática de conhecimentos em análise de sistemas, requisitos funcionais e não funcionais, regras de negócio, acompanhamento de incidentes e validação de funcionalidades.