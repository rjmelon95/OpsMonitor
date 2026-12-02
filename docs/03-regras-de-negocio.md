# OpsMonitor — Regras de Negócio

## 1. Objetivo

Este documento estabelece as regras de negócio aplicadas ao gerenciamento de incidentes no OpsMonitor.

As regras definem as condições necessárias para garantir consistência nos registros, controle das alterações, segurança das informações e rastreabilidade das ocorrências.

## 2. Regras de cadastro

### RN01 — Campos obrigatórios
Todo incidente deve possuir título, descrição, sistema afetado e prioridade.

### RN02 — Identificação automática
Cada incidente deve receber um identificador único gerado automaticamente pelo sistema, seguindo o padrão INC-0001.

### RN03 — Status inicial
Todo incidente recém-cadastrado deve receber automaticamente o status Aberto.

### RN04 — Prioridade manual
A prioridade deve ser definida pelo usuário no momento do cadastro ou durante a edição do incidente.

### RN05 — Integridade dos registros
A edição de um incidente não deve gerar um novo identificador nem criar uma nova ocorrência.

## 3. Regras de atualização de status

### RN06 — Fluxo de atendimento
Os incidentes devem seguir o fluxo de status:

Aberto → Em análise → Em atendimento → Resolvido.

### RN07 — Registro de alterações
Toda alteração de status deve gerar um evento no histórico do incidente, contendo:
- Data e hora da alteração.
- Status anterior.
- Novo status.
- Observação informada, quando aplicável.

### RN08 — Resolução obrigatória
Para alterar o status de um incidente para Resolvido, o usuário deve informar a descrição da solução aplicada.

### RN09 — Reabertura de incidentes
Um incidente resolvido somente poderá retornar ao status Aberto mediante uma ação explícita de reabertura e o preenchimento de uma justificativa.

### RN10 — Histórico de reabertura
A reabertura deve ser registrada no histórico, identificando a transição de Resolvido para Aberto e a justificativa informada.

### RN11 — Controle de transições
As mudanças de status devem respeitar o fluxo de atendimento implementado. Transições não permitidas não devem ser realizadas diretamente.

## 4. Regras de indicadores e relatórios

### RN12 — Atualização dos indicadores
Os indicadores do dashboard e dos relatórios devem refletir os registros armazenados no sistema.

### RN13 — Incidentes em aberto
Para fins dos indicadores, são considerados em aberto todos os incidentes cujo status seja diferente de Resolvido.

### RN14 — Distribuição por prioridade
Os relatórios devem apresentar a quantidade de incidentes em cada nível de prioridade.

### RN15 — Distribuição por status
Os relatórios devem apresentar a quantidade de incidentes em cada situação de atendimento.

### RN16 — Distribuição por sistema
O sistema deve agrupar os incidentes conforme o sistema afetado e apresentar a quantidade de ocorrências por sistema.

### RN17 — Exportação de dados
A exportação CSV deve considerar os incidentes disponíveis para o usuário autenticado, respeitando as permissões de acesso.

## 5. Regras de armazenamento

### RN18 — Persistência dos registros
Os incidentes devem ser armazenados no banco de dados PostgreSQL disponibilizado pelo Supabase, permitindo sua recuperação após novo acesso à aplicação.

### RN19 — Isolamento dos dados
Cada usuário deve visualizar e gerenciar somente os próprios incidentes. O acesso deve ser controlado também no banco de dados por meio de políticas de Row Level Security (RLS).

### RN20 — Ambiente demonstrativo
Os dados de monitoramento apresentados na aplicação devem ser identificados como simulados, não representando informações reais de produção.

## 6. Regras de autenticação e controle de acesso

### RN21 — Autenticação obrigatória
O acesso às funcionalidades protegidas da aplicação deve exigir autenticação de um usuário cadastrado.

### RN22 — Perfil padrão
Todo novo usuário cadastrado deve receber automaticamente o perfil de Analista.

### RN23 — Perfis disponíveis
O sistema deve trabalhar com dois perfis de acesso:
- Administrador.
- Analista.

### RN24 — Permissões do Administrador
O Administrador deve possuir acesso às funcionalidades operacionais, à visualização global dos registros de auditoria e ao gerenciamento dos perfis dos usuários.

### RN25 — Permissões do Analista
O Analista deve possuir acesso às funcionalidades operacionais, limitado aos próprios incidentes, sem acesso às áreas administrativas de auditoria e gerenciamento de usuários.

### RN26 — Restrição de alteração do próprio perfil
O sistema não deve permitir que um administrador altere o próprio perfil por meio do gerenciamento de usuários.

### RN27 — Proteção do último administrador
O sistema não deve permitir a remoção do perfil de Administrador do último usuário que possuir essa permissão.

### RN28 — Alteração de perfil
Somente usuários com perfil de Administrador podem alterar o perfil de outros usuários entre Administrador e Analista.

## 7. Regras de auditoria

### RN29 — Registro de alterações
As alterações cadastrais realizadas nos incidentes devem gerar registros de auditoria.

### RN30 — Registro de mudanças de status
Toda mudança de status deve gerar um registro de auditoria, identificando a ação realizada.

### RN31 — Registro de exclusões
A exclusão de um incidente deve gerar um registro de auditoria contendo, quando disponíveis:
- Identificador do incidente.
- Título do incidente.
- Usuário responsável pela ação.
- Data e hora da exclusão.

### RN32 — Identificação do responsável
Os registros de auditoria devem identificar o usuário responsável pela operação, utilizando as informações disponíveis na autenticação.

### RN33 — Consulta aos registros de auditoria
A visualização global dos registros de auditoria deve ser restrita aos usuários com perfil de Administrador.

### RN34 — Rastreabilidade
Os registros de auditoria devem ser armazenados no banco de dados para permitir a consulta das ações realizadas na aplicação.

## 8. Considerações

As regras descritas representam o comportamento definido para o ambiente demonstrativo do OpsMonitor e servem como referência para validações funcionais e testes da aplicação.

As restrições de acesso são aplicadas por meio das funcionalidades da aplicação e das políticas de segurança configuradas no Supabase.

O monitoramento apresentado possui caráter demonstrativo e não representa uma integração em tempo real com ferramentas externas.
