# OpsMonitor — Regras de Negócio

## 1. Objetivo

Este documento estabelece as regras de negócio aplicadas ao gerenciamento de incidentes no OpsMonitor.

As regras definem as condições necessárias para garantir consistência nos registros, controle das alterações e rastreabilidade das ocorrências.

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
- Observação informada.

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
A exportação CSV deve considerar os incidentes registrados e suas respectivas informações cadastrais e operacionais.

## 5. Regras de armazenamento

### RN18 — Persistência local
Os registros devem ser armazenados no LocalStorage do navegador, permitindo sua recuperação após a atualização da página no mesmo navegador e dispositivo.

### RN19 — Ambiente demonstrativo
Os dados de monitoramento apresentados na aplicação devem ser identificados como simulados, não representando informações reais de produção.

## 6. Considerações

As regras descritas representam o comportamento definido para o ambiente demonstrativo do OpsMonitor e servem como referência para validações funcionais e testes da aplicação.