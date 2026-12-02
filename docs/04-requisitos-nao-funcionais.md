# OpsMonitor — Requisitos Não Funcionais

## 1. Objetivo

Este documento descreve os requisitos não funcionais do OpsMonitor, estabelecendo características técnicas, critérios de qualidade, segurança e condições de utilização esperadas para a aplicação.

## 2. Requisitos

### RNF01 — Usabilidade
A aplicação deve apresentar uma interface intuitiva, organizada e de fácil utilização, permitindo que o usuário acesse as funcionalidades de acordo com seu perfil de acesso.

### RNF02 — Identidade visual
O sistema deve manter uma identidade visual consistente, com componentes, cores, indicadores e elementos de navegação padronizados.

### RNF03 — Responsividade
A interface deve se adaptar a diferentes resoluções de tela, priorizando a utilização em computadores e mantendo suporte a dispositivos móveis.

### RNF04 — Desempenho
As operações de consulta, cadastro, edição e atualização de incidentes devem apresentar resposta adequada ao uso demonstrativo da aplicação e à comunicação com o banco de dados.

### RNF05 — Persistência de dados
Os registros devem permanecer disponíveis após a atualização da página ou novo acesso à aplicação, utilizando o banco de dados PostgreSQL disponibilizado pelo Supabase.

### RNF06 — Compatibilidade
A aplicação deve funcionar em navegadores modernos compatíveis com os recursos utilizados no desenvolvimento.

### RNF07 — Integridade das informações
O sistema deve aplicar validações nos campos obrigatórios e nas alterações de status, reduzindo a possibilidade de registros inconsistentes.

### RNF08 — Manutenibilidade
O código deve ser organizado em componentes, páginas e módulos separados, facilitando a manutenção e a evolução da aplicação.

### RNF09 — Segurança e autenticação
O acesso às funcionalidades deve exigir autenticação. As credenciais e sessões são gerenciadas pelo Supabase Auth, enquanto as permissões de acesso aos dados são protegidas por políticas de Row Level Security (RLS).

### RNF10 — Isolamento de dados
Os registros de incidentes devem respeitar o usuário autenticado, impedindo que um usuário comum consulte ou altere dados pertencentes a outras contas.

### RNF11 — Controle de acesso
A aplicação deve implementar controle de permissões por perfil, diferenciando usuários Administradores e Analistas, tanto na interface quanto nas operações protegidas do backend.

### RNF12 — Ambiente demonstrativo
A aplicação deve identificar claramente informações simuladas, especialmente os indicadores da tela de monitoramento, evitando que sejam interpretados como dados reais de produção.

### RNF13 — Auditoria
Os registros de auditoria devem permitir identificar ações realizadas no sistema, o usuário responsável e os detalhes disponíveis da operação, respeitando as permissões de acesso.

## 3. Tecnologias e segurança

- Supabase Auth para autenticação de usuários.
- PostgreSQL para persistência dos dados.
- Row Level Security (RLS) para controle de acesso aos registros.
- Funções do banco de dados para operações administrativas e registros específicos de auditoria.
- Variáveis de ambiente para configuração das credenciais de conexão.
- Git e GitHub para versionamento do código-fonte.

## 4. Limitações técnicas atuais

- A aplicação depende da disponibilidade dos serviços Supabase para autenticação e persistência de dados.
- Não possui backend próprio independente do Supabase.
- Não realiza integração direta com ferramentas externas de monitoramento, como Grafana.
- Os indicadores apresentados na área de monitoramento são demonstrativos e não representam telemetria real de infraestrutura.
- O desempenho depende também da conexão com os serviços externos utilizados.

## 5. Evolução tecnológica

A arquitetura atual permite futuras evoluções, incluindo integração com ferramentas reais de monitoramento, notificações automáticas, ampliação dos recursos de auditoria e implementação de novas funcionalidades de gestão operacional.
