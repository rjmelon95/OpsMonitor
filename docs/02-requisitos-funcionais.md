# OpsMonitor — Requisitos Funcionais

## 1. Objetivo

Este documento descreve os requisitos funcionais do OpsMonitor, identificando as funcionalidades disponíveis para os usuários e os comportamentos esperados da aplicação.

## 2. Requisitos funcionais

### RF01 — Registrar incidentes
O sistema deve permitir o cadastro de novos incidentes mediante o preenchimento das informações obrigatórias.

### RF02 — Gerar identificador único
O sistema deve gerar automaticamente um identificador para cada incidente registrado, seguindo o padrão INC-0001.

### RF03 — Consultar incidentes
O sistema deve permitir a visualização dos incidentes cadastrados e de suas principais informações, respeitando as permissões do usuário autenticado.

### RF04 — Pesquisar incidentes
O sistema deve permitir pesquisar incidentes pelo identificador ou título da ocorrência.

### RF05 — Editar incidentes
O sistema deve permitir a edição das informações cadastrais de um incidente existente.

### RF06 — Definir prioridade
O sistema deve permitir que o usuário defina manualmente a prioridade do incidente, entre as opções:
- Crítica
- Alta
- Média
- Baixa

### RF07 — Atualizar status
O sistema deve permitir a atualização do status de um incidente conforme o fluxo definido pelas regras de negócio.

### RF08 — Registrar histórico
O sistema deve registrar as alterações de status e as modificações cadastrais realizadas nos incidentes.

### RF09 — Registrar resolução
O sistema deve permitir a resolução de um incidente mediante o preenchimento da descrição da solução aplicada.

### RF10 — Reabrir incidentes
O sistema deve permitir a reabertura de incidentes resolvidos mediante o registro de uma justificativa.

### RF11 — Filtrar incidentes
O sistema deve permitir a filtragem dos incidentes por status e prioridade.

### RF12 — Exibir indicadores operacionais
O sistema deve apresentar indicadores quantitativos dos incidentes, incluindo:
- Total de incidentes.
- Incidentes em aberto.
- Incidentes críticos.
- Incidentes resolvidos.

### RF13 — Apresentar gráficos e relatórios
O sistema deve disponibilizar informações consolidadas sobre a distribuição dos incidentes por prioridade, status e sistema afetado.

### RF14 — Exportar relatórios
O sistema deve permitir a exportação dos dados dos incidentes em formato CSV.

### RF15 — Exibir monitoramento demonstrativo
O sistema deve apresentar indicadores simulados de disponibilidade, tempo de resposta e situação operacional dos sistemas monitorados.

### RF16 — Autenticar usuários
O sistema deve permitir que usuários realizem autenticação para acessar a aplicação por meio do Supabase Auth.

### RF17 — Controlar acesso por usuário
O sistema deve restringir a visualização e o gerenciamento dos incidentes aos registros pertencentes ao usuário autenticado.

### RF18 — Controlar perfis de acesso
O sistema deve permitir a utilização de dois perfis:
- Administrador.
- Analista.

### RF19 — Gerenciar usuários
O sistema deve permitir que administradores visualizem a lista de usuários cadastrados e seus respectivos perfis de acesso.

### RF20 — Alterar perfil de usuário
O sistema deve permitir que administradores alterem o perfil de outros usuários entre Administrador e Analista.

### RF21 — Restringir alterações administrativas
O sistema deve impedir que um administrador altere o próprio perfil e que o último administrador tenha seu perfil removido.

### RF22 — Registrar eventos de auditoria
O sistema deve registrar eventos relevantes relacionados aos incidentes, incluindo:
- Alterações cadastrais.
- Mudanças de status.
- Exclusões de incidentes.

### RF23 — Identificar responsáveis pelas ações
O sistema deve registrar informações que permitam identificar o usuário responsável pelas ações de auditoria.

### RF24 — Consultar registros de auditoria
O sistema deve disponibilizar uma área para consulta dos registros de auditoria, permitindo a visualização global dos registros pelos administradores e restringindo o acesso dos analistas conforme as permissões estabelecidas.

### RF25 — Persistir dados dos incidentes
O sistema deve armazenar os incidentes no banco de dados PostgreSQL disponibilizado pelo Supabase, permitindo sua recuperação após novo acesso à aplicação.

## 3. Observações

Os requisitos descritos correspondem às funcionalidades implementadas no ambiente demonstrativo do OpsMonitor.

A aplicação utiliza Supabase Auth para autenticação, PostgreSQL para persistência dos dados e políticas de Row Level Security (RLS) para controle de acesso.

As funcionalidades administrativas são restritas ao perfil de Administrador.

O monitoramento apresentado possui caráter demonstrativo e não representa integração em tempo real com ferramentas externas ou ambientes de produção.
