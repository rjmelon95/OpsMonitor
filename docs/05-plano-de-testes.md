# OpsMonitor — Plano de Testes

## 1. Objetivo

Este documento define os cenários de teste utilizados para verificar as funcionalidades do OpsMonitor, considerando os requisitos funcionais, as regras de negócio e os controles de acesso estabelecidos.

Os testes têm como objetivo identificar possíveis falhas, validar os comportamentos esperados e verificar a consistência, a segurança e a persistência das informações.

## 2. Escopo dos testes

Serão contempladas as seguintes funcionalidades:

- Autenticação de usuários.
- Cadastro e identificação automática de incidentes.
- Consulta, pesquisa e filtros.
- Edição de registros.
- Atualização de status.
- Histórico de alterações.
- Resolução e reabertura.
- Indicadores do dashboard.
- Monitoramento demonstrativo.
- Relatórios e exportação CSV.
- Persistência dos dados no Supabase.
- Isolamento de dados entre usuários.
- Controle de acesso por perfil.
- Auditoria de operações.
- Gerenciamento de usuários.

## 3. Cenários de teste

### CT01 — Autenticação de usuário

**Objetivo:** Verificar o acesso à aplicação por meio de credenciais válidas.

**Procedimento:**
1. Acessar a aplicação.
2. Informar e-mail e senha de uma conta cadastrada.
3. Confirmar o acesso.

**Resultado esperado:** O sistema deve autenticar o usuário e permitir o acesso às funcionalidades correspondentes ao seu perfil.

### CT02 — Validação de autenticação inválida

**Objetivo:** Verificar o bloqueio de acessos com credenciais incorretas.

**Procedimento:**
1. Acessar a tela de autenticação.
2. Informar credenciais inválidas.
3. Tentar acessar a aplicação.

**Resultado esperado:** O sistema deve impedir o acesso e apresentar uma mensagem de erro.

### CT03 — Cadastro de incidente

**Objetivo:** Verificar o cadastro de um novo incidente.

**Procedimento:**
1. Acessar a tela de incidentes.
2. Selecionar a opção de novo incidente.
3. Preencher os campos obrigatórios.
4. Salvar o registro.

**Resultado esperado:** O incidente deve ser cadastrado com identificador único e status inicial Aberto.

### CT04 — Validação de campos obrigatórios

**Objetivo:** Verificar o bloqueio de cadastros incompletos.

**Procedimento:**
1. Acessar o formulário de cadastro.
2. Deixar um ou mais campos obrigatórios vazios.
3. Tentar salvar o registro.

**Resultado esperado:** O sistema deve impedir o cadastro e indicar os campos que precisam ser preenchidos.

### CT05 — Pesquisa de incidentes

**Objetivo:** Validar a pesquisa por identificador e título.

**Procedimento:**
1. Acessar a listagem de incidentes.
2. Pesquisar pelo identificador de um registro.
3. Repetir a pesquisa utilizando parte do título.

**Resultado esperado:** A listagem deve apresentar os registros correspondentes à pesquisa, respeitando as permissões do usuário.

### CT06 — Filtros de incidentes

**Objetivo:** Validar os filtros por status e prioridade.

**Procedimento:**
1. Acessar a listagem.
2. Selecionar um status.
3. Verificar os resultados.
4. Repetir o procedimento com uma prioridade.

**Resultado esperado:** A listagem deve exibir somente os incidentes que atendem aos filtros selecionados.

### CT07 — Edição de incidente

**Objetivo:** Verificar a atualização das informações cadastrais.

**Procedimento:**
1. Selecionar um incidente existente.
2. Acessar a opção de edição.
3. Alterar uma ou mais informações.
4. Salvar as alterações.

**Resultado esperado:** As informações devem ser atualizadas sem gerar um novo identificador, e a alteração deve ser registrada na auditoria.

### CT08 — Atualização de status

**Objetivo:** Validar o fluxo de atendimento dos incidentes.

**Procedimento:**
1. Selecionar um incidente com status Aberto.
2. Atualizar para Em análise.
3. Prosseguir para Em atendimento.
4. Atualizar para Resolvido.

**Resultado esperado:** O sistema deve respeitar o fluxo de status implementado e registrar cada alteração no histórico e na auditoria.

### CT09 — Resolução sem descrição da solução

**Objetivo:** Verificar a obrigatoriedade da descrição da solução.

**Procedimento:**
1. Selecionar um incidente em atendimento.
2. Tentar alterar o status para Resolvido sem informar a solução.

**Resultado esperado:** O sistema deve impedir a resolução sem o preenchimento da descrição da solução.

### CT10 — Reabertura sem justificativa

**Objetivo:** Verificar a obrigatoriedade da justificativa de reabertura.

**Procedimento:**
1. Selecionar um incidente resolvido.
2. Tentar reabri-lo sem informar uma justificativa.

**Resultado esperado:** O sistema deve impedir a reabertura sem justificativa.

### CT11 — Reabertura com justificativa

**Objetivo:** Validar a reabertura de um incidente resolvido.

**Procedimento:**
1. Selecionar um incidente resolvido.
2. Informar uma justificativa.
3. Confirmar a reabertura.

**Resultado esperado:** O incidente deve retornar ao status Aberto, com a justificativa registrada no histórico e na auditoria.

### CT12 — Histórico de alterações

**Objetivo:** Verificar a rastreabilidade das alterações.

**Procedimento:**
1. Selecionar um incidente.
2. Consultar seu histórico.
3. Verificar os eventos de edição e atualização de status.

**Resultado esperado:** O histórico deve apresentar as informações disponíveis sobre as alterações realizadas, incluindo datas, transições de status e observações registradas.

### CT13 — Atualização dos indicadores

**Objetivo:** Verificar a consistência dos indicadores do dashboard.

**Procedimento:**
1. Registrar um novo incidente.
2. Consultar os indicadores.
3. Alterar o status de um incidente.
4. Verificar novamente os indicadores.

**Resultado esperado:** Os indicadores devem refletir os dados atuais dos incidentes disponíveis para o usuário.

### CT14 — Monitoramento demonstrativo

**Objetivo:** Verificar a apresentação dos indicadores de monitoramento.

**Procedimento:**
1. Acessar a tela Monitoramento.
2. Consultar os sistemas apresentados.
3. Verificar disponibilidade, tempo de resposta e situação operacional.

**Resultado esperado:** Os sistemas e indicadores simulados devem ser apresentados corretamente e identificados como demonstrativos.

### CT15 — Relatórios por prioridade, status e sistema

**Objetivo:** Verificar a consolidação dos incidentes nos relatórios.

**Procedimento:**
1. Acessar a tela Relatórios.
2. Consultar a distribuição por prioridade.
3. Consultar a distribuição por status.
4. Verificar o ranking por sistema.

**Resultado esperado:** As quantidades e percentuais devem corresponder aos incidentes disponíveis para o usuário.

### CT16 — Exportação CSV

**Objetivo:** Verificar a geração do arquivo de relatório.

**Procedimento:**
1. Acessar a tela Relatórios.
2. Selecionar Exportar CSV.
3. Abrir o arquivo gerado.

**Resultado esperado:** O arquivo deve ser exportado com os dados dos incidentes e suas respectivas informações, respeitando o conjunto de registros disponibilizado ao usuário.

### CT17 — Persistência dos dados

**Objetivo:** Verificar a manutenção dos registros no banco de dados.

**Procedimento:**
1. Cadastrar ou editar um incidente.
2. Atualizar a página do navegador.
3. Consultar novamente o registro.
4. Sair da conta e realizar novo acesso.

**Resultado esperado:** Os dados devem permanecer disponíveis após a atualização da página e um novo acesso à conta autenticada.

### CT18 — Isolamento de dados entre usuários

**Objetivo:** Verificar se cada usuário acessa somente seus próprios incidentes.

**Procedimento:**
1. Acessar a aplicação com uma primeira conta.
2. Cadastrar alguns incidentes.
3. Sair da conta.
4. Acessar com uma segunda conta.
5. Consultar a listagem de incidentes.

**Resultado esperado:** A segunda conta não deve visualizar ou alterar os incidentes pertencentes à primeira conta.

### CT19 — Controle de acesso por perfil

**Objetivo:** Verificar as permissões de Administradores e Analistas.

**Procedimento:**
1. Acessar a aplicação com uma conta Administrador.
2. Verificar a disponibilidade das opções Auditoria e Usuários.
3. Sair e acessar com uma conta Analista.
4. Verificar as opções disponíveis no menu.

**Resultado esperado:** Administradores devem ter acesso às funcionalidades administrativas. Analistas devem visualizar as funcionalidades operacionais permitidas, sem acesso às páginas de Auditoria e Gerenciamento de Usuários.

### CT20 — Consulta de auditoria

**Objetivo:** Verificar o registro e a consulta de operações auditáveis.

**Procedimento:**
1. Acessar a aplicação com uma conta Administrador.
2. Realizar uma edição, alteração de status ou exclusão de incidente em uma conta de teste.
3. Acessar a tela Auditoria.
4. Consultar os registros gerados.

**Resultado esperado:** A auditoria deve apresentar as operações registradas, identificando o usuário responsável e os detalhes disponíveis de cada ação.

### CT21 — Gerenciamento de usuários

**Objetivo:** Verificar a consulta e alteração dos perfis de acesso.

**Procedimento:**
1. Acessar a aplicação com uma conta Administrador.
2. Abrir a tela Usuários.
3. Consultar os usuários cadastrados.
4. Alterar o perfil de uma conta de teste.
5. Confirmar a alteração.

**Resultado esperado:** O sistema deve atualizar o perfil do usuário e aplicar as permissões correspondentes.

### CT22 — Proteção das alterações de perfil

**Objetivo:** Verificar as restrições administrativas sobre alteração de perfis.

**Procedimento:**
1. Tentar alterar o próprio perfil de Administrador.
2. Tentar remover o perfil do último Administrador cadastrado.
3. Verificar as mensagens de retorno.

**Resultado esperado:** O sistema deve impedir a alteração do próprio perfil e impedir a remoção do último Administrador.

## 4. Registro dos resultados

Os resultados dos testes devem ser registrados após sua execução.

| Status | Descrição |
|---|---|
| Aprovado | Resultado obtido conforme o esperado |
| Reprovado | Resultado diferente do esperado |
| Pendente | Teste ainda não executado |

## 5. Considerações finais

O plano de testes contempla os principais fluxos funcionais, regras de negócio, controles de acesso e mecanismos de persistência do OpsMonitor.

A execução dos cenários permite verificar o comportamento da aplicação, identificar possíveis falhas e avaliar a consistência das informações antes de futuras evoluções do projeto.

Os cenários devem ser considerados aprovados somente após sua execução e validação dos resultados.
