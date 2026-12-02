# OpsMonitor — Visão Geral

## 1. Apresentação

O OpsMonitor é uma aplicação web demonstrativa desenvolvida para centralizar o registro, o acompanhamento e a análise de incidentes relacionados a ambientes de Tecnologia da Informação.

A solução permite acompanhar ocorrências, consultar seus respectivos históricos, visualizar indicadores operacionais, gerar relatórios e controlar o acesso às funcionalidades conforme o perfil do usuário.

O projeto reúne conceitos de ITSM, gerenciamento de incidentes, sustentação de sistemas, regras de negócio e auditoria operacional.

## 2. Objetivo do projeto

Desenvolver uma ferramenta que facilite o acompanhamento de incidentes de TI, oferecendo uma visão organizada das ocorrências e de seus respectivos status, prioridades e sistemas afetados.

O projeto também tem como objetivo demonstrar a aplicação prática de conceitos de análise de sistemas, levantamento de requisitos, definição de regras de negócio, controle de acesso e desenvolvimento de funcionalidades voltadas às operações de TI.

## 3. Problema identificado

O acompanhamento descentralizado de incidentes pode dificultar a consulta de informações, a identificação de prioridades, a rastreabilidade das alterações e a visualização da situação das ocorrências.

O OpsMonitor propõe uma interface centralizada para organizar essas informações, facilitar o acompanhamento operacional e manter o histórico das ações realizadas pelos usuários.

## 4. Escopo da solução

A aplicação contempla:

### Gestão de incidentes
- Registro de incidentes.
- Identificação automática das ocorrências.
- Consulta e pesquisa de incidentes.
- Edição de informações cadastrais.
- Definição de prioridades e categorias.
- Atualização e acompanhamento de status.
- Validação das etapas de atendimento.
- Registro de histórico de alterações.
- Justificativa para reabertura de incidentes.
- Descrição obrigatória da solução antes da resolução.

### Gestão operacional
- Dashboard com indicadores operacionais.
- Monitoramento demonstrativo de sistemas.
- Geração de relatórios.
- Exportação de dados em formato CSV.

### Auditoria e gerenciamento de usuários
- Registro de alterações, mudanças de status e exclusões.
- Identificação do usuário responsável pelas ações.
- Consulta aos registros de auditoria conforme as permissões.
- Listagem de usuários cadastrados.
- Gerenciamento de perfis de acesso.
- Separação de permissões entre Administrador e Analista.

## 5. Tecnologias utilizadas

- **React:** construção da interface e componentes.
- **JavaScript:** implementação das funcionalidades e regras de negócio.
- **Vite:** ambiente de desenvolvimento e geração do build.
- **CSS:** estilização e identidade visual.
- **Supabase:** autenticação, persistência de dados e comunicação com o banco.
- **PostgreSQL:** banco de dados relacional.
- **Row Level Security (RLS):** políticas de controle de acesso aos dados.
- **Git e GitHub:** controle de versão e gerenciamento do código-fonte.
- **Render:** hospedagem e publicação da aplicação.
- **Inteligência Artificial:** apoio à análise de problemas, revisão de código, estruturação de soluções e aprendizado durante o desenvolvimento.

## 6. Público-alvo

O projeto foi concebido para demonstrar funcionalidades relevantes para profissionais que atuam em:

- Operações de TI.
- Sustentação de sistemas.
- Suporte técnico.
- Análise de sistemas.
- Gerenciamento de incidentes.
- Processos e serviços de TI.

## 7. Controle de acesso

A aplicação utiliza autenticação do Supabase e controle de acesso por perfil.

**Administrador:**
- Acesso às funcionalidades operacionais.
- Visualização global dos registros de auditoria.
- Gerenciamento dos perfis dos usuários.

**Analista:**
- Acesso às funcionalidades operacionais.
- Visualização e gerenciamento dos próprios incidentes.
- Sem acesso às áreas de auditoria e gerenciamento de usuários.

As permissões também são aplicadas no banco de dados por meio de políticas de Row Level Security (RLS).

## 8. Limitações do projeto

O OpsMonitor é um ambiente demonstrativo, desenvolvido com dados fictícios para representar situações comuns de operações de TI.

A aplicação utiliza Supabase e PostgreSQL para persistência dos dados, autenticação e controle de acesso.

A tela de monitoramento apresenta indicadores simulados, não representando uma integração em tempo real com ferramentas externas ou ambientes de produção.

O projeto não possui integração direta com o ServiceNow. Sua relação com a plataforma está no estudo e na aplicação prática de conceitos de ITSM e gerenciamento de incidentes.

## 9. Evoluções futuras

Entre as possíveis evoluções estão:

- Integração com ferramentas externas de monitoramento.
- Ampliação dos indicadores operacionais.
- Evolução dos relatórios e filtros.
- Implementação de novos recursos relacionados à gestão de serviços de TI.
