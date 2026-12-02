# Landing de matrícula — Colégio Motivo (desenho aprovado em 2026-12-02)

## Intenção
Landing page única de matrícula para a campanha 2027 (Programa de Bolsas) do Colégio Motivo. Objetivo: levar a família à pré-inscrição oficial no Atlas, escolhendo a etapa. Layout e ritmo inspirados na LP do Colégio EXIMIUS (hero em tela cheia, seções alternando fundos fortes, carrosséis com "+", modal de matrícula, botão flutuante) — com a identidade do Motivo, sem copiar textos, fotos ou marca do EXIMIUS.

## Objetivos / não-objetivos
- Objetivo: conversão para os formulários do Atlas por etapa; acesso ao edital; contato por telefone.
- Não-objetivo: site institucional completo, páginas por etapa/unidade, formulário próprio/back-end.
- Anti-objetivo: inventar números de resultados ou depoimentos; publicar em URL pública (direitos do Grupo Salta).

## Abordagens consideradas
- **Vite + React + TS + Tailwind + Motion (escolhida):** componentes do 21st.dev entram quase direto; build estático.
- HTML/CSS/JS puro: reescrever componentes à mão.
- Astro + ilhas React: mais configuração sem ganho numa página única.

## Decisões
- Matrícula: modal com 5 etapas → URLs do Atlas em `dados/colegio.json` (`ingresso.campanha_2027.acoes`); edital local em PDF.
- Cores (oklch): laranja `#EA721F` (destaque), grafite quente escuro (seções fortes), creme `#FCFEF1`/`#F1F3EA` (claras). Fonte Poppins 700/400.
- Botão flutuante: telefone (81) 2119-9777 (sem WhatsApp no material).
- Regras de acabamento do usuário: raios concêntricos, bordas semitransparentes, oklch e gradientes `in oklch`, traço do ícone conforme peso da fonte, máscara nas laterais dos carrosséis, troca de ícone com blur, superfícies elevadas no escuro, `100dvh`, `mix-blend-mode: multiply` para recortes.

## Seções
1. Hero 100dvh — foto (desktop/mobile) com zoom lento; "Inscrições 2027" + Programa de Bolsas; [Quero me inscrever] [Ver edital].
2. Faixa de fatos — desde 2001, 4 unidades, 3 cidades, Infantil ao Médio.
3. Proposta — card com sanfona + foto que troca. (Textos a revisar.)
4. Etapas — carrossel das 5 etapas; cada uma abre seu formulário no Atlas; Pré-ITA/IME "só em Boa Viagem".
5. Programas — cards escuros com "+" (Bilíngue, Integral, Escolinhas, LIV, Eventos, Projetos).
6. Unidades — 4 cards: foto, endereço, telefone, tour virtual.
7. Resultados — faixa laranja com ícones ENEM/SSA/olimpíadas/particulares. (Números a revisar.)
8. Depoimentos — pilha arrastável com as 4 imagens.
9. CTA final — título + botões + edital.
10. Rodapé — contato, redes, Portal Atlas.

## Deixado ao construtor
Copy fina, microinterações, breakpoints. Trechos sem fonte ficam marcados com `TODO(revisar)`.
