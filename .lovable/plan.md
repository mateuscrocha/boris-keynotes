
# contexto que mudou

hoje as etapas (slides 6, 7, 8) estão genéricas: "pensar / construir / criar com ia". o público vai assistir 30 min sem entender **o que exatamente você está construindo ali, ao vivo**.

a virada é simples: as três etapas viram **um único caso de uso real**, contado em três atos. o exemplo é meta — você está usando ia pra divulgar a próxima aula de ia.

```text
caso de uso fio condutor:
"aula prática de ia, semana que vem"
   │
   ├─ etapa 1 · chatgpt   → pensar a aula (nome, promessa, público, copy do convite)
   ├─ etapa 2 · lovable   → construir a página de cadastro → cta vai pro grupo do whatsapp
   └─ etapa 3 · gemini    → gerar as imagens pra divulgar nas redes
```

# o que muda em cada slide

## slide 4 · a proposta (Slide05Proposal)
- adicionar uma faixa abaixo dos 3 passos: **"tudo isso, ao vivo, pra um caso real: a próxima aula de ia."**
- mantém os 3 cards (pensar / construir / criar), só amarra o fio condutor antes de entrar nas etapas.

## slide 7 · etapa 01 chatgpt (Slide06ChatGPT)
- título passa de "pensar com ia" pra algo concreto: **"pensar a aula."** (mantém kicker "etapa 01 · chatgpt")
- bullets viram entregáveis reais da etapa, não verbos abstratos:
  - **nome** — como chamar a aula
  - **promessa** — o que a pessoa leva
  - **público** — pra quem é (e pra quem não é)
  - **convite** — copy do post / do whatsapp pronto
- substituir o painel direito por um "rascunho ao vivo" curto (mock de chat com 1 prompt + resposta resumida sobre a aula), em vez dos 4 blocos `kicker/valor` atuais.

## slide 8 · etapa 02 lovable (Slide07Lovable)
- título: **"construir a página."** + linha de apoio: "cadastro → grupo do whatsapp, no mesmo dia."
- o mock de browser à direita deixa de ser "do conceito ao site" genérico e vira a **landing real da aula**:
  - headline da aula
  - 1 linha de promessa
  - cta **"entrar no grupo do whatsapp"** (com ícone whatsapp, verde)
  - microcopy "vagas limitadas · gratuito" (ou o que você quiser)
- bloco esquerdo (conceito) vira **"ideia em uma frase"** com a frase real da aula, não placeholder.

## slide 9 · etapa 03 gemini (Slide08Image)
- título: **"divulgar com imagem."** + linha de apoio: "4 capas em segundos, pronto pra post e stories."
- prompt card usa o **prompt real** da divulgação (capa da aula, identidade frattz/bóris, formatos pra feed/story).
- as 4 variações continuam, mas com labels mais úteis pra divulgação: **feed · story · whatsapp · banner** (ou: editorial / vibrante / noturno / minimal se preferir manter direção estética). escolha sua, te pergunto antes de implementar se quiser.
- adicionar uma microlinha embaixo: "mesma ideia, 4 formatos, 1 identidade."

## slide 5 · síntese (Slide09Synthesis) — opcional, leve
- amarrar o fechamento das etapas com uma frase: **"em 30 minutos você viu uma aula sair do zero e ir pro ar."** (não preciso reescrever os 6 cards de hábito, só a chamada superior).

# o que NÃO muda
- ordem dos slides, navegação, tokens, tipografia, identidade bóris.
- slides 1, 2, 3 (problema), 5/6 (bóris estudo de caso), 11 (ética), 12 (fechamento) ficam como estão.
- nada de backend / lógica nova — é só copy + 2-3 ajustes visuais nos mocks.

# pergunta antes de implementar
quer que as 4 variações do slide 9 fiquem como **formatos de divulgação** (feed/story/whatsapp/banner) ou **direções estéticas** (editorial/vibrante/noturno/minimal, como está hoje)? as duas funcionam, mudam a leitura.
