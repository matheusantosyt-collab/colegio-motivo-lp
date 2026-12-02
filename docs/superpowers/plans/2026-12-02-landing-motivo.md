# Landing Motivo — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing estática de matrícula 2027 do Colégio Motivo que leva a família ao formulário do Atlas da etapa certa.

**Architecture:** SPA de uma página em Vite + React. Todo conteúdo vem de `src/content.ts`, que tipa e reexporta `public/dados/colegio.json`. Cada seção é um componente em `src/sections/`; peças compartilhadas em `src/components/`. Estado global único: modal de matrícula aberto/fechado (contexto).

**Tech Stack:** Vite 6, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), `motion`, `lucide-react`, Vitest + Testing Library (jsdom).

**Spec:** `docs/superpowers/specs/2026-12-02-landing-motivo-design.md`

## Global Constraints
- Fonte Poppins 400/700 (Google Fonts). Idioma `pt-BR`.
- Tokens em oklch em `src/index.css` (`@theme`): `--color-brand` ≈ `#EA721F`, `--color-ink` grafite quente escuro, `--color-cream` `#FCFEF1`, `--color-sand` `#F1F3EA`, `--color-text` `#53565A`.
- Gradientes com `in oklch`; bordas `rgb(0 0 0 / 12%)` (claro) / `rgb(255 255 255 / 12%)` (escuro); raio interno = raio externo − padding.
- Carrosséis com `mask-image` nas laterais; seções de tela cheia com `min-h-dvh`.
- Telefone fixo: `(81) 2119-9777` → `tel:+558121199777`.
- Não inventar números/depoimentos: textos sem fonte recebem comentário `TODO(revisar)`.
- Assets copiados de `M:\Download\colegio-motivo-2026-12-02\{assets,dados}` para `public/`.
- Links externos: `target="_blank" rel="noopener noreferrer"`.

## Review Focus
- Celular 375px: nada vaza horizontalmente (`document.documentElement.scrollWidth <= innerWidth`).
- Modal: Esc fecha, clique fora fecha, foco vai para o modal e o scroll do body trava.
- "Turma Militar" e "Ensino Médio" apontam para o mesmo URL no JSON — exibir ambos, sem deduplicar.
- `prefers-reduced-motion`: desliga zoom do hero e animações de entrada.
- Imagens com `alt` descritivo pela função; logos/ícones decorativos com `alt=""`.

---

### Task 1: Projeto, assets e conteúdo tipado

**Files:** Create `package.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/index.css`, `src/content.ts`, `src/content.test.ts`; copy `public/assets`, `public/dados`.

**Interfaces — Produces:**
- `content.etapas: { nome: string; descricao: string; imagem: string; atlasUrl?: string; unidade?: string }[]` (5 itens; Pré-ITA com `unidade: "Boa Viagem"`, `atlasUrl` = Turma Militar)
- `content.inscricoes: { rotulo: string; url: string }[]` (5 etapas, sem o edital)
- `content.edital: string` (`/assets/campanha-2027/edital-...pdf`)
- `content.unidades`, `content.programas`, `content.contato`, `content.redes`, `content.portalAtlas`, `content.instituicao` (formas do JSON)

- [ ] Teste: `inscricoes` tem 5 itens com rótulos `Educação Infantil`, `Fundamental | Anos Iniciais`, `Fundamental | Anos Finais`, `Ensino Médio`, `Turma Militar`, todos `url` começando com `https://atlasedu.com.br/`; `edital` termina em `.pdf`; `etapas.length === 5`; `unidades.length === 4`.
- [ ] Rodar `npx vitest run` → FAIL; implementar; rodar → PASS. `npm run build` sem erro.
- [ ] `git init` + commit.

### Task 2: Shell — Nav, modal de matrícula, botão flutuante

**Files:** Create `src/App.tsx`, `src/components/EnrollContext.tsx`, `src/components/EnrollModal.tsx`, `src/components/Nav.tsx`, `src/components/FloatingPhone.tsx`, `src/components/EnrollModal.test.tsx`.

**Interfaces — Produces:** `useEnroll(): { open(): void; close(): void; isOpen: boolean }`; `<EnrollProvider>`.

- [ ] Teste: clicar em botão "Quero me inscrever" abre `role="dialog"` com 5 links cujos `href` batem com `content.inscricoes` e 1 link do edital; `Escape` fecha.
- [ ] FAIL → implementar (Nav transparente vira `ink` após 40px de scroll; ícone menu/fechar troca com blur) → PASS. Commit.

### Task 3: Hero, faixa de fatos, proposta

**Files:** `src/sections/Hero.tsx`, `Facts.tsx`, `Proposta.tsx`.

- [ ] Hero `min-h-dvh`, `<picture>` com `hero-mobile` (≤768px) e `bg-desktop`, zoom lento (desligado em reduced-motion), overlay em gradiente `in oklch`, título "Inscrições 2027" + "Programa de Bolsas" em laranja, botões [Quero me inscrever] (abre modal) e [Ver edital].
- [ ] Facts: "Desde 2001", "4 unidades", "3 cidades", "Da Educação Infantil ao Ensino Médio".
- [ ] Proposta: card com sanfona (Acolhimento, Ética, Proposta pedagógica) usando `assets/institucional/{acolhimento,etica,imagem-proposta-pedagogica}`; textos `TODO(revisar)`.
- [ ] Verificar no browser (desktop e 375px). Commit.

### Task 4: Etapas e programas

**Files:** `src/components/Carousel.tsx` (scroll-snap + setas + máscara lateral), `src/sections/Etapas.tsx`, `src/sections/Programas.tsx`.

- [ ] Etapas: card por etapa com foto, descrição, tag "Só em Boa Viagem" quando houver `unidade`, botão "Inscrever nesta etapa" → `atlasUrl`.
- [ ] Programas: fundo `ink`, cards com foto + gradiente + botão "+" que expande a descrição.
- [ ] Verificar no browser. Commit.

### Task 5: Unidades, resultados, depoimentos

**Files:** `src/sections/Unidades.tsx`, `Resultados.tsx`, `Depoimentos.tsx`.

- [ ] Unidades: 4 cards com foto, cidade, endereço, `tel:`, botão "Tour virtual".
- [ ] Resultados: faixa laranja, 4 ícones de `assets/icones/*-resultados-*` com rótulos ENEM, SSA, Olimpíadas, Universidades particulares; números `TODO(revisar)`.
- [ ] Depoimentos: pilha arrastável (motion `drag="x"`), 4 imagens de `assets/depoimentos`.
- [ ] Verificar no browser. Commit.

### Task 6: CTA final, rodapé e verificação

**Files:** `src/sections/CtaFinal.tsx`, `src/sections/Footer.tsx`.

- [ ] CTA: título forte, [Quero me inscrever] [Ver edital], telefone.
- [ ] Rodapé `ink`: logo, contato, e-mail, redes, Portal Atlas, unidades.
- [ ] `npx vitest run` e `npm run build` passam; no browser, checar os itens da Review Focus em 1366px e 375px. Commit.
