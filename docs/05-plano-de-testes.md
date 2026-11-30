# OpsMonitor — Plano de Testes

## 1. Objetivo

Este documento define os cenários de teste utilizados para verificar as funcionalidades do OpsMonitor, considerando os requisitos funcionais e as regras de negócio estabelecidas.

Os testes têm como objetivo identificar possíveis falhas, validar comportamentos esperados e verificar a consistência das informações apresentadas pela aplicação.

## 2. Escopo dos testes

Serão contempladas as seguintes funcionalidades:

- Cadastro de incidentes.
- Identificação automática.
- Consulta e pesquisa.
- Edição de registros.
- Filtros.
- Atualização de status.
- Histórico de alterações.
- Resolução e reabertura.
- Indicadores do dashboard.
- Monitoramento demonstrativo.
- Relatórios.
- Exportação CSV.
- Persistência dos dados.

## 3. Cenários de teste

### CT01 — Cadastro de incidente

**Objetivo:** Verificar o cadastro de um novo incidente.

**Procedimento:**
1. Acessar a tela de incidentes.
2. Selecionar a opção de novo incidente.
3. Preencher os campos obrigatórios.
4. Salvar o registro.

**Resultado esperado:** O incidente deve ser cadastrado com identificador único e status inicial Aberto.

### CT02 — Validação de campos obrigatórios

**Objetivo:** Verificar o bloqueio de cadastros incompletos.

**Procedimento:**
1. Acessar o formulário de cadastro.
2. Deixar um ou mais campos obrigatórios vazios.
3. Tentar salvar o registro.

**Resultado esperado:** O sistema deve impedir o cadastro e indicar os campos que precisam ser preenchidos.

### CT03 — Pesquisa de incidentes

**Objetivo:** Validar a pesquisa por identificador e título.

**Procedimento:**
1. Acessar a listagem de incidentes.
2. Pesquisar pelo identificador de um registro.
3. Repetir a pesquisa utilizando parte do título.

**Resultado esperado:** A listagem deve apresentar os registros correspondentes à pesquisa.

### CT04 — Filtros de incidentes

**Objetivo:** Validar os filtros por status e prioridade.

**Procedimento:**
1. Acessar a listagem.
2. Selecionar um status.
3. Verificar os resultados.
4. Repetir o procedimento com uma prioridade.

**Resultado esperado:** A listagem deve exibir somente os incidentes que atendem aos filtros selecionados.

### CT05 — Edição de incidente

**Objetivo:** Verificar a atualização das informações cadastrais.

**Procedimento:**
1. Selecionar um incidente existente.
2. Acessar a opção de edição.
3. Alterar uma ou mais informações.
4. Salvar as alterações.

**Resultado esperado:** As informações devem ser atualizadas sem gerar um novo identificador, e a alteração deve ser registrada no histórico.

### CT06 — Atualização de status

**Objetivo:** Validar o fluxo de atendimento dos incidentes.

**Procedimento:**
1. Selecionar um incidente com status Aberto.
2. Atualizar para Em análise.
3. Prosseguir para Em atendimento.
4. Atualizar para Resolvido.

**Resultado esperado:** O sistema deve respeitar o fluxo de status implementado e registrar cada alteração no histórico.

### CT07 — Resolução sem descrição da solução

**Objetivo:** Verificar a obrigatoriedade da descrição da solução.

**Procedimento:**
1. Selecionar um incidente em atendimento.
2. Tentar alterar o status para Resolvido sem informar a solução.

**Resultado esperado:** O sistema deve impedir a resolução sem o preenchimento da descrição da solução.

### CT08 — Reabertura sem justificativa

**Objetivo:** Verificar a obrigatoriedade da justificativa de reabertura.

**Procedimento:**
1. Selecionar um incidente resolvido.
2. Tentar reabri-lo sem informar uma justificativa.

**Resultado esperado:** O sistema deve impedir a reabertura sem justificativa.

### CT09 — Reabertura com justificativa

**Objetivo:** Validar a reabertura de um incidente resolvido.

**Procedimento:**
1. Selecionar um incidente resolvido.
2. Informar uma justificativa.
3. Confirmar a reabertura.

**Resultado esperado:** O incidente deve retornar ao status Aberto, com a justificativa registrada no histórico.

### CT10 — Histórico de alterações

**Objetivo:** Verificar a rastreabilidade das alterações.

**Procedimento:**
1. Selecionar um incidente.
2. Consultar seu histórico.
3. Verificar os eventos de edição e atualização de status.

**Resultado esperado:** O histórico deve apresentar as datas, transições de status e observações registradas.

### CT11 — Atualização dos indicadores

**Objetivo:** Verificar a consistência dos indicadores do dashboard.

**Procedimento:**
1. Registrar um novo incidente.
2. Consultar os indicadores.
3. Alterar o status de um incidente.
4. Verificar novamente os indicadores.

**Resultado esperado:** Os indicadores devem refletir os dados atuais dos incidentes registrados.

### CT12 — Monitoramento demonstrativo

**Objetivo:** Verificar a apresentação dos indicadores de monitoramento.

**Procedimento:**
1. Acessar a tela Monitoramento.
2. Consultar os sistemas apresentados.
3. Verificar disponibilidade, tempo de resposta e situação operacional.

**Resultado esperado:** Os sistemas e indicadores simulados devem ser apresentados corretamente.

### CT13 — Relatórios por prioridade, status e sistema

**Objetivo:** Verificar a consolidação dos incidentes nos relatórios.

**Procedimento:**
1. Acessar a tela Relatórios.
2. Consultar a distribuição por prioridade.
3. Consultar a distribuição por status.
4. Verificar o ranking por sistema.

**Resultado esperado:** As quantidades e percentuais devem corresponder aos incidentes registrados.

### CT14 — Exportação CSV

**Objetivo:** Verificar a geração do arquivo de relatório.

**Procedimento:**
1. Acessar a tela Relatórios.
2. Selecionar Exportar CSV.
3. Abrir o arquivo gerado.

**Resultado esperado:** O arquivo deve ser exportado com os dados dos incidentes e suas respectivas informações.

### CT15 — Persistência dos dados

**Objetivo:** Verificar a manutenção dos registros após atualizar a página.

**Procedimento:**
1. Cadastrar ou editar um incidente.
2. Atualizar a página do navegador.
3. Consultar novamente o registro.

**Resultado esperado:** Os dados devem permanecer disponíveis no mesmo navegador, desde que o armazenamento local não tenha sido apagado.

## 4. Registro dos resultados

Os resultados dos testes devem ser registrados após sua execução.

| Status | Descrição |
|---|---|
| Aprovado | Resultado obtido conforme o esperado |
| Reprovado | Resultado diferente do esperado |
| Pendente | Teste ainda não executado |

## 5. Considerações finais

O plano de testes contempla os principais fluxos funcionais e regras de negócio do OpsMonitor.

A execução dos cenários permite verificar o comportamento da aplicação e identificar oportunidades de melhoria antes de futuras evoluções do projeto.