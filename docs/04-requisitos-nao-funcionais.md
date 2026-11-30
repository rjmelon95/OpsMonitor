# OpsMonitor — Requisitos Não Funcionais

## 1. Objetivo

Este documento descreve os requisitos não funcionais do OpsMonitor, estabelecendo características técnicas e critérios de qualidade esperados para a aplicação.

## 2. Requisitos

### RNF01 — Usabilidade
A aplicação deve apresentar uma interface intuitiva, organizada e de fácil utilização, permitindo que o usuário acesse as funcionalidades sem dificuldade.

### RNF02 — Identidade visual
O sistema deve manter uma identidade visual consistente, com componentes, cores, indicadores e elementos de navegação padronizados.

### RNF03 — Responsividade
A interface deve se adaptar a diferentes resoluções de tela, priorizando a utilização em computadores e mantendo suporte a dispositivos móveis.

### RNF04 — Desempenho
As operações de consulta, cadastro, edição e atualização de incidentes devem apresentar resposta adequada ao uso demonstrativo da aplicação.

### RNF05 — Persistência de dados
Os registros devem permanecer disponíveis após a atualização da página, desde que o armazenamento local do navegador não seja apagado.

### RNF06 — Compatibilidade
A aplicação deve funcionar em navegadores modernos compatíveis com os recursos utilizados no desenvolvimento.

### RNF07 — Integridade das informações
O sistema deve aplicar validações nos campos obrigatórios e nas alterações de status, reduzindo a possibilidade de registros inconsistentes.

### RNF08 — Manutenibilidade
O código deve ser organizado em componentes, páginas e módulos separados, facilitando a manutenção e a evolução da aplicação.

### RNF09 — Segurança e limitações
Por utilizar armazenamento local no navegador, a aplicação não oferece autenticação, controle de acesso ou compartilhamento seguro de dados entre usuários.

### RNF10 — Ambiente demonstrativo
A aplicação deve identificar claramente informações simuladas, especialmente os indicadores da tela de monitoramento, evitando que sejam interpretados como dados reais de produção.

## 3. Limitações técnicas atuais

- Não possui backend ou API própria.
- Não utiliza banco de dados centralizado.
- Não possui autenticação de usuários.
- Não realiza integração com ferramentas externas de monitoramento.
- Os dados são armazenados individualmente no navegador.

## 4. Evolução tecnológica

A arquitetura atual permite que o projeto seja utilizado como base para futuras melhorias, incluindo implementação de backend, banco de dados, autenticação e integração com serviços externos.