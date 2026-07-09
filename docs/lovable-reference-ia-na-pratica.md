# Referência visual — IA na prática (Lovable publicado)

Fonte inspecionada:

- site: [https://iatirandodopapel.lovable.app/slides/1](https://iatirandodopapel.lovable.app/slides/1)
- screenshots analisados:
  - `/tmp/iatirando-slide-1.png`
  - `/tmp/iatirando-slide-6.png`
  - `/tmp/iatirando-slide-12.png`

## Tipografia

- família principal: `Plus Jakarta Sans`
- peso dominante de títulos: `800`
- peso de subtítulos e corpo: `400` a `500`
- peso do chrome e paginação: `600`
- tracking dos kickers: `0.18em`
- tracking de títulos:
  - `slide-title-xl`: `-0.055em`
  - `slide-title-lg`: `-0.05em`
  - `slide-title`: `-0.04em`

## Escala tipográfica do deck original

- `slide-title-xl`: `168px`, `line-height: 0.95`
- `slide-title-lg`: `128px`, `line-height: 0.98`
- `slide-title`: `104px`, `line-height: 1.02`
- `slide-subtitle`: `56px`, `line-height: 1.15`
- `slide-body-lg`: `42px`, `line-height: 1.25`
- `slide-body`: `34px`, `line-height: 1.3`
- `slide-caption`: `26px`, `line-height: 1.3`
- `slide-kicker`: `24px`, `line-height: 1.1`
- `slide-chrome`: `22px`, `line-height: 1.15`

## Paleta

- laranja principal: `#FF7A3D`
- laranja queimado: `#D96524`
- laranja profundo: `#B94E17`
- amarelo de apoio: `#FFD07A`
- creme base: `#FFFAF5`
- areia: `#F8EFE5`
- areia densa / borda suave: `#F1E3D4`
- carvão: `#1F1D1A`
- grafite: `#5F5A53`
- verde: `#1F8A4C`
- vermelho: `#C94A38`

## Layout e espaçamentos-base

- canvas nativo: `1920x1080`
- header:
  - `padding-inline: 96px`
  - `padding-top: 64px`
- footer:
  - `left/right: 96px`
  - `bottom: 56px`
- conteúdo principal:
  - `padding-inline: 120px`
  - `padding-top: 180px`
  - `padding-bottom: 140px`
- barra superior de progresso: `3px`
- linha do kicker: `64px x 3px`
- linha decorativa inferior do cover: `160px x 2px`

## Geometria e componentes

- navegação flutuante:
  - fundo creme translúcido
  - `rounded-full`
  - botões circulares `40x40`
  - sombra suave: `0 8px 28px -12px rgba(31,29,26,0.2)`
- cards claros do slide 6:
  - fundo entre `cream` e `sand`
  - borda sutil `sand-dense`
  - raio alto, visualmente entre `24px` e `28px`
  - título pequeno em laranja queimado
  - bloco com divisor horizontal suave no rodapé

## Regras visuais percebidas

- o deck trabalha com muito vazio à direita em slides hero
- títulos são o principal elemento de composição
- destaque laranja é usado com parcimônia:
  - palavra final
  - linha do kicker
  - pequenos acentos
- o fundo claro nunca é branco puro; é creme quente
- no slide final, o fundo muda para carvão e a tipografia vira creme
- os kickers servem como âncoras editoriais, não como badges decorativos

## Padrões de composição por tipo de slide

### Slide 1 — cover editorial

- logo pequeno no topo esquerdo
- paginação no topo direito
- kicker alinhado à esquerda
- headline em bloco grande, com quebra manual forte
- subtítulo largo logo abaixo
- assinatura no canto inferior esquerdo
- micro-linha decorativa no canto inferior direito

### Slide 6 — caso + trio de ferramentas

- abertura editorial na metade superior
- subtítulo explicativo em largura larga
- grade de 3 cards iguais na base
- cada card usa:
  - ícone da ferramenta
  - nome forte
  - verbo-kicker em laranja
  - descrição curta
  - linha divisória
  - microtag com ícone

### Slide 12 — fechamento manifesto

- fundo escuro
- headline enorme de alto contraste
- parte central da frase em laranja
- divisor horizontal largo
- bloco de assinatura à esquerda
- contatos empilhados à direita

## Síntese para reutilização

- direção visual: editorial-apresentação, com cara de keynote autoral
- sensação: quente, humana, direta e segura
- princípio principal: poucos elementos, muito peso tipográfico e respiro generoso
- risco a evitar ao adaptar: encher o template com cards, molduras e ornamentos que o original não usa
