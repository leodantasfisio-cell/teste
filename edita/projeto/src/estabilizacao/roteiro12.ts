import type { Caption } from "@remotion/captions";

// Linha do tempo do vídeo 12 da pasta "Autocorreção Estabilização Funcional".
// Vista DE FRENTE (decisão do usuário, 23/12/2026 — necessária porque o
// movimento de abrir/fechar os braços para os lados não aparece de perfil).
// Mãos nas coxas -> eleva os braços à frente, juntos, inclinando o tronco
// levemente para trás (crescimento axial + estabilização abdominal) -> abre
// os braços para os lados (abdução) -> fecha de volta à frente (adução) ->
// repete o ciclo abre/fecha -> volta para a posição inicial.
//
// Timings vindos diretamente dos timestamps por palavra que o ElevenLabs
// devolveu na geração (23/12/2026), sem precisar de silencedetect.

type Trecho = [inicio: number, fim: number];

const DURACAO_A1 = 19.365;
const DURACAO_A2 = 44.768;
const DURACAO_A3 = 7.616;

const TRECHOS_A1: Trecho[] = [
  [0, 4.226],
  [4.957, 7.616],
  [8.348, 10.925],
  [12.968, 17.125],
];

const TRECHOS_A2: Trecho[] = [
  [0, 3.286],
  [5.329, 12.399],
  [14.454, 18.228],
  [20.271, 23.801],
  [25.856, 29.443],
  [31.487, 36.038],
  [38.093, 44.768],
];

const TRECHOS_A3: Trecho[] = [
  [0, 1.149],
  [2.206, 7.616],
];

const TEXTOS_A1 = [
  "Exercício de estabilização funcional, com autocorreção da postura.",
  "Faça tudo com calma, no seu tempo.",
  "Se sentir dor, pare o exercício.",
  "Sente-se em um banco, com os pés bem apoiados no chão.",
];

const TEXTOS_A2 = [
  "Coloque as mãos sobre as coxas e apoie o peso nelas.",
  "Eleve os braços à frente, até a altura dos ombros, com as mãos próximas, mantendo o crescimento axial.",
  "Agora, incline o tronco levemente para trás, contraindo o abdômen.",
  "Mantendo essa inclinação, abra os braços para os lados.",
  "Agora, traga os braços de volta para a frente, juntos.",
  "Continue repetindo esse movimento, abrindo e fechando os braços, bem devagar.",
  "Para terminar, pare o movimento, endireite o tronco, abaixe os braços e volte para a posição inicial.",
];

const TEXTOS_A3 = ["Pode relaxar.", "Muito bem! Se este exercício te ajudou, inscreva-se no canal para acompanhar os próximos."];

const legenda = (inicio: number, fim: number, text: string): Caption => ({
  text,
  startMs: Math.round(inicio * 1000),
  endMs: Math.round(fim * 1000),
  timestampMs: null,
  confidence: null,
});

const CICLO = 1.8; // duração de cada troca de pose no ciclo final abre/fecha

export const criarRoteiro12 = () => {
  const A1 = 0.5;
  const A2 = A1 + DURACAO_A1 + 0.42;
  const A3 = A2 + DURACAO_A2 + 0.4;
  const DURACAO = Math.ceil(A3 + DURACAO_A3 + 2.5);

  const f1 = (i: number) => A1 + TRECHOS_A1[i][0];
  const f2 = (i: number) => A2 + TRECHOS_A2[i][0];
  const f3 = (i: number) => A3 + TRECHOS_A3[i][0];

  const etapas = {
    bracosInicio: f2(1), // "Eleve os braços à frente..."
    inclinaInicio: f2(2), // "Agora, incline o tronco..."
    abreInicio: f2(3), // "Mantendo essa inclinação, abra os braços..."
    fechaInicio: f2(4), // "Agora, traga os braços de volta..."
    repiteInicio: f2(5), // "Continue repetindo esse movimento..."
    retornoInicio: f2(6), // "Para terminar..."
    fimA2: A2 + DURACAO_A2,
  };

  // Ciclo abre/fecha: primeiro abre e fecha uma vez nos tempos exatos da
  // narração, depois repete em ciclo (CICLO) até a instrução de retorno.
  const cicloSegmentos: { imagem: string; inicio: number; fim: number }[] = [
    { imagem: "bracos-abertos.jpg", inicio: etapas.abreInicio, fim: etapas.fechaInicio },
    { imagem: "bracos-frente.jpg", inicio: etapas.fechaInicio, fim: etapas.repiteInicio },
  ];
  {
    let t = etapas.repiteInicio;
    let aberto = true;
    while (etapas.retornoInicio - t > 0.9) {
      const fim = Math.min(t + CICLO, etapas.retornoInicio);
      cicloSegmentos.push({
        imagem: aberto ? "bracos-abertos.jpg" : "bracos-frente.jpg",
        inicio: t,
        fim,
      });
      t = fim;
      aberto = !aberto;
    }
    if (cicloSegmentos.length > 2) {
      cicloSegmentos[cicloSegmentos.length - 1].fim = etapas.retornoInicio;
    }
  }

  const legendas: Caption[] = [
    ...TEXTOS_A1.map((texto, i) => legenda(f1(i), A1 + TRECHOS_A1[i][1], texto)),
    ...TEXTOS_A2.map((texto, i) => legenda(f2(i), A2 + TRECHOS_A2[i][1], texto)),
    ...TEXTOS_A3.map((texto, i) => legenda(f3(i), A3 + TRECHOS_A3[i][1], texto)),
  ];

  return {
    A1,
    A2,
    A3,
    DURACAO,
    etapas,
    cicloSegmentos,
    legendas,
    pastaImagens: "esqueleto/estabilizacao12",
    narracao: {
      abertura: "narracao/estabilizacao12/audio1-abertura.mp3",
      exercicio: "narracao/estabilizacao12/audio2-exercicio.mp3",
      encerramento: "narracao/estabilizacao12/audio3-encerramento.mp3",
    },
  };
};

export type Roteiro12 = ReturnType<typeof criarRoteiro12>;
export const DURACAO_ESTABILIZACAO_12 = criarRoteiro12().DURACAO;
