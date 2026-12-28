# Briefing de Vídeo — Autocorreção Estabilização Funcional, Vídeo 13

28/12/2026 · modelo: `AU1133_1.MP4` (enviado pelo usuário, 28 s, sem título no arquivo)

| Item | Definição |
| --- | --- |
| Título (provisório) | Mão na curva com abdução de braço — **nome a confirmar com o usuário** |
| Posição inicial | Sentada, mãos apoiadas nas coxas, mantendo crescimento axial e autocorreção das curvas |
| Exercício | Uma mão vai para as costas, apoiada perto da coluna (ápice da curva); o outro braço estende reto para o lado, na altura do ombro (abdução), e mantém a posição |
| Retorno | Volta o braço para o lado do corpo, solta a mão das costas, volta para a posição inicial |
| Visual | Vista DE COSTAS, igual aos vídeos 7 e 8 |
| Voz | ElevenLabs, Multilingual v2, Henrique, stability 70, similarity 75, style 0, speed 0.95 |

## Análise do vídeo-modelo

Filmado de costas, igual aos vídeos 7 e 8 (fisioterapeuta ao lado posicionando o braço da paciente).
Sentada, uma mão apoiada nas costas, perto da coluna (ápice da curva) — mesma posição de mão do vídeo 8
— e o outro braço estende reto para o lado, na altura do ombro (abdução), mantendo essa posição por
alguns segundos. Mais simples que o vídeo 8: não tem a mão na nuca nem crescimento axial explícito, só a
mão na curva e o braço aberto para o lado.

## Imagens necessárias

Reaproveita a vista de costas dos vídeos 7/8. Pode reaproveitar `maos-posicao.jpg`/pose base do vídeo 8
como ponto de partida para editar o braço livre (em vez de ir à nuca, abre para o lado). 2 imagens em
`edita/projeto/public/esqueleto/estabilizacao13/`:

**1 — mão nas costas (ápice da curva) + braço estendido para o lado (abdução)**

```
A 3D anatomical skeleton model with ivory-white bones, photographed from directly BEHIND, sitting upright on
a backless wooden stool, feet flat on the floor, knees bent at 90 degrees, spine straight and tall, viewed
dead-center from the back (the back of the ribcage, spine and skull facing the camera; no part of the face is
visible). One hand rests flat against the back, at mid-back height (around the lower ribs / upper lumbar
area), elbow bent and pointing out to that side. The other arm is raised straight out to the side at shoulder
height, fully extended, like a "T" — not overhead, not forward, straight sideways. Dark-gray studio
background, soft even studio lighting, photorealistic render, camera centered and level with the torso.
```

**2 — posição inicial, mãos nas coxas, de costas (para abrir o vídeo antes do corte)**

```
From this image, change only the arms: bring both hands down to rest on top of the thighs, arms relaxed at
the sides, elbows bent naturally. Keep the stool, the back view, background and camera exactly the same.
```

## Narração (ElevenLabs, Henrique) — rascunho

**Áudio 1 — Abertura** (igual aos anteriores)

```
Exercício de estabilização funcional, com autocorreção da postura. Faça tudo com calma, no seu tempo. Se sentir dor, pare o exercício. <break time="2s" />
Sente-se em um banco, com os pés bem apoiados no chão. <break time="2s" />
```

**Áudio 2 — Exercício**

```
Apoie uma das mãos nas costas, no ápice da curva. <break time="2s" />
Com o outro braço, abra para o lado, na altura do ombro. <break time="2s" />
Fique nessa posição por alguns segundos e continue respirando. <break time="2s" />
Para terminar, volte o braço para o lado do corpo, solte a mão das costas e volte para a posição inicial.
```

**Áudio 3 — Encerramento** (igual aos anteriores)

```
Pode relaxar. <break time="1s" />
Muito bem! Se este exercício te ajudou, inscreva-se no canal para acompanhar os próximos.
```

## Em aberto

- [ ] Confirmar o nome do exercício com o usuário.
- [ ] Aguardando as 2 imagens novas do Gemini.
