# WDE Engine — Roadmap de desenvolvimento

**Projeto:** Web Desktop Environment Engine  
**Revisão:** 1.0 — 05/12/2026  
**Objetivo:** Consolidar o WDE como um produto reutilizável, pronto para integrar o MVP em Rust.

## 1. Princípios de engenharia

- Segurança, estabilidade, previsibilidade e manutenção em primeiro lugar.
- HTML, CSS nativo e TypeScript, sem frameworks frontend.
- Nenhuma dependência externa necessária em runtime, CDN ou assets remotos.
- Bun como ferramenta de desenvolvimento; TypeScript (`tsc`) para verificação de tipos e emissão de JavaScript.
- JavaScript produzido em módulos ES nativos, executados pelo navegador; Rust poderá servir os arquivos estáticos.
- Separação entre estrutura, apresentação e comportamento.
- Módulos com responsabilidades claras, sem dependências circulares.
- Abstrações introduzidas apenas quando justificadas por necessidades reais.
- Interface sóbria, funcional, consistente e sem efeitos decorativos desnecessários.
- Desenvolvimento incremental: preservar o comportamento existente, testar e versionar cada etapa.

## 2. Roadmap

### Fase 00 — Proof of Concept (concluída)

- [x] Desktop Shell: menu superior, área de trabalho e estrutura da barra de tarefas.
- [x] Criação dinâmica de janelas.
- [x] Sobreposição e controle de z-index.
- [x] Identificação visual da janela ativa.
- [x] Movimentação com Pointer Events, captura do ponteiro e limites do desktop.
- [x] Fechamento de janelas.
- [x] Maximização e restauração individual.
- [x] Design System inicial: cores, tipografia, dimensões e estados de interação.
- [x] Separação inicial em módulos JavaScript.

### Fase 01 — Migração integral para TypeScript

- [ ] Preservar a versão JavaScript no Git.
- [ ] Criar branch de migração.
- [ ] Configurar Bun, TypeScript e scripts de desenvolvimento.
- [ ] Configurar o compilador para ambiente DOM, módulos ES e tipagem estrita.
- [ ] Separar fontes TypeScript dos arquivos JavaScript gerados.
- [ ] Migrar os módulos existentes incrementalmente:
  - `constants`
  - `window-factory`
  - `window-manager`
  - `window-drag`
  - `desktop`
- [ ] Tratar referências DOM potencialmente nulas e tipar eventos.
- [ ] Evitar `any`, supressões de erros e coerções injustificadas.
- [ ] Impedir emissão de novos arquivos quando houver erros de compilação.
- [ ] Executar testes de regressão de todas as funcionalidades existentes.

**Critério de conclusão:** comportamento equivalente à versão JavaScript, fontes 100% TypeScript, compilação sem erros e execução no navegador sem framework.

### Fase 02 — Refatoração arquitetural

- [ ] Definir as responsabilidades e fronteiras dos módulos.
- [ ] Modelar identidade, estado, posição e dimensões de cada janela.
- [ ] Introduzir classes somente onde encapsulamento, identidade ou ciclo de vida justificarem.
- [ ] Criar interfaces e tipos para contratos relevantes.
- [ ] Centralizar a composição dos módulos no orquestrador.
- [ ] Compartilhar contratos sem criar dependências diretas indevidas entre gerenciadores.
- [ ] Definir e automatizar regras de dependência para detectar imports proibidos e ciclos.
- [ ] Validar novamente o comportamento existente.

**Critério de conclusão:** responsabilidades explícitas, contratos tipados e arquitetura verificável, sem refatorações motivadas apenas por estética ou preferência por orientação a objetos.

### Fase 03 — Arquitetura CSS e Design System

- [ ] Modularizar os estilos por responsabilidade.
- [ ] Estabelecer uma ordem explícita de cascata com `@layer`.
- [ ] Padronizar a nomenclatura de classes com BEM e convenções consistentes de estado.
- [ ] Evoluir os Design Tokens: primitivos, semânticos e, onde necessário, específicos de componentes.
- [ ] Padronizar cores, tipografia, espaçamentos, dimensões, bordas, sombras e transições.
- [ ] Utilizar CSS Nesting nativo com moderação.
- [ ] Preservar estados de interação: hover, focus-visible, active e disabled.
- [ ] Verificar contraste, navegação por teclado e indicadores de foco.
- [ ] Manter aparência no CSS e estado/comportamento no TypeScript.
- [ ] Avaliar Stylelint como ferramenta de desenvolvimento, se necessário.

Estrutura proposta (criar arquivos conforme a necessidade):

```text
css/
├── main.css
├── tokens.css
├── reset.css
├── base.css
├── layout/
│   ├── shell.css
│   └── desktop.css
└── components/
    ├── window.css
    ├── button.css
    ├── taskbar.css
    ├── menu.css
    └── dialog.css
```

Ordem proposta das camadas:

```css
@layer reset, tokens, base, layout, components, utilities;
```

**Critério de conclusão:** estilos modulares, identidade visual centralizada e estados previsíveis, sem preprocessadores ou frameworks CSS.

### Fase 04 — Comunicação entre módulos

- [ ] Definir contratos de eventos tipados.
- [ ] Implementar Event Bus com APIs nativas do navegador ou abstração própria.
- [ ] Definir publicação, inscrição e cancelamento de inscrições.
- [ ] Integrar o barramento aos gerenciadores pelo orquestrador.
- [ ] Validar a comunicação sem dependências circulares.
- [ ] Testar os eventos de criação, ativação, fechamento e mudança de estado das janelas.

**Critério de conclusão:** gerenciadores comunicam mudanças por contratos explícitos, sem precisar importar uns aos outros.

### Fase 05 — Evolução funcional

- [ ] **Taskbar Manager:** representar janelas abertas, ativar, minimizar, restaurar e remover itens.
- [ ] **Window Manager:** concluir minimização, restauração e redimensionamento; validar limites e alternância entre janelas.
- [ ] **Menu Manager:** organizar rotinas e comandos disponíveis.
- [ ] **Application Manager:** registrar e iniciar aplicações, controlar seus ciclos de vida e integração com janelas.
- [ ] **Desktop Manager:** consolidar a área de trabalho e sua coordenação com o shell.

**Critério de conclusão:** fluxo completo de abertura, utilização, alternância e encerramento de aplicações no desktop.

## 3. Arquitetura funcional alvo

```text
Desktop Shell
├── Desktop Manager
├── Window Manager
├── Menu Manager
├── Taskbar Manager
└── Application Manager
```

O orquestrador compõe os gerenciadores. Contratos compartilhados e o Event Bus permitem comunicação sem acoplamento direto indevido.

## 4. Stack tecnológica

| Tecnologia | Responsabilidade |
| --- | --- |
| HTML | Estrutura e semântica |
| CSS nativo | Apresentação e Design System |
| TypeScript | Comportamento e contratos |
| tsc | Verificação estática e emissão de JavaScript |
| Bun | Gerenciamento de dependências de desenvolvimento e execução de scripts |
| Rust | Backend e integração com o MVP |
| Git | Versionamento e preservação da evolução |

Sass, PostCSS, Tailwind, Bootstrap, frameworks frontend e bundlers não fazem parte da arquitetura inicial. Sua adoção futura dependeria de justificativa técnica concreta.

## 5. Condições para integração com o MVP

- [ ] Compilação TypeScript estrita sem erros.
- [ ] Fluxos essenciais testados, incluindo múltiplas janelas simultâneas.
- [ ] Validação de acessibilidade e comportamento por teclado.
- [ ] Assets locais, sem serviços externos obrigatórios.
- [ ] Integração com o servidor Rust sem necessidade de Bun ou Node em produção.
- [ ] Autenticação, autorização, validação e regras de negócio sob responsabilidade do backend; estado visual não constitui controle de segurança.
- [ ] Documentação mínima dos contratos, convenções e processo de build.
- [ ] Versão estável identificada no Git.

---

**Modo de trabalho:** o desenvolvedor implementa e mantém o código. A IA atua como mentora, tech lead e revisora. O objetivo não é transformar o WDE em um projeto de engenharia infinita, mas entregar um produto robusto, compreensível e utilizável no MVP.
