import { Audio } from "@remotion/media";
import { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  clamp,
  EtiquetaPasso,
  rampa,
  type Passo,
} from "../correcao/CorrecaoPostural";
import { Chamada } from "../correcao/Chamada";
import { cores } from "../correcao/cores";
import { EsqueletoFoto, naFoto } from "../correcao/EsqueletoFoto";
import { fonteTexto } from "../correcao/fontes";
import { Logo } from "../correcao/Logo";
import { criarRoteiro13, type Roteiro13 } from "./roteiro13";

// Vídeo 13 da pasta "Autocorreção Estabilização Funcional": vista DE COSTAS,
// igual aos vídeos 7 e 8. Abre sentada de lado e corta para a vista de
// costas. Uma mão vai para as costas (ápice da curva), o outro braço estende
// para o lado (abdução) -> segura alguns segundos -> solta e volta para a
// posição inicial.

const PONTO_MAO_COSTAS = { x: 950, y: 420 };
const PONTO_BRACO_ABERTO = { x: 1500, y: 300 };

const criarPassos = (r: Roteiro13): Passo[] => {
  const { etapas: e } = r;
  return [
    {
      inicio: r.A2,
      fim: e.sustInicio,
      kicker: "PASSO 1 DE 2",
      titulo: "Mão na curva, braço aberto",
      sub: "Mão no ápice da curva, braço estendido para o lado",
    },
    {
      inicio: e.sustInicio,
      fim: e.retornoInicio,
      kicker: "PASSO 2 DE 2",
      titulo: "Segure a posição",
      sub: "Alguns segundos, continue respirando",
    },
  ];
};

const Legendas: React.FC<{ r: Roteiro13 }> = ({ r }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const atual = r.legendas.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!atual) return null;
  const opacidade = interpolate(
    ms,
    [atual.startMs, atual.startMs + 130, atual.endMs - 130, atual.endMs],
    [0, 1, 1, 0],
    clamp,
  );
  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        opacity: opacidade,
      }}
    >
      <div
        style={{
          maxWidth: 1300,
          textAlign: "center",
          backgroundColor: "rgba(0, 0, 0, 0.66)",
          color: cores.texto,
          fontSize: 40,
          fontWeight: 600,
          lineHeight: 1.3,
          padding: "12px 28px",
          borderRadius: 12,
        }}
      >
        {atual.text}
      </div>
    </div>
  );
};

const Conteudo: React.FC<{ r: Roteiro13 }> = ({ r }) => {
  const { A2, etapas: e, pastaImagens: pasta } = r;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const paraCostas = rampa(t, A2, A2 + 1.0);
  const paraAbre = rampa(t, e.abreInicio, e.abreInicio + 1.0);
  const paraRetorno = rampa(t, e.retornoInicio, e.retornoInicio + 1.0);

  const opLado = 1 - paraCostas;
  const opPosicaoInicialCostas = Math.max(
    Math.min(paraCostas, 1 - paraAbre),
    paraRetorno,
  );
  const opMaosAbducao = Math.min(paraAbre, 1 - paraRetorno);

  const passos = criarPassos(r);

  return (
    <AbsoluteFill
      style={{ backgroundColor: cores.fundo, fontFamily: fonteTexto }}
    >
      {opLado > 0 ? (
        <AbsoluteFill style={{ opacity: opLado }}>
          <EsqueletoFoto pasta={pasta} imagem="posicao-inicial-lado.jpg" />
        </AbsoluteFill>
      ) : null}
      {opPosicaoInicialCostas > 0 ? (
        <AbsoluteFill style={{ opacity: opPosicaoInicialCostas }}>
          <EsqueletoFoto pasta={pasta} imagem="posicao-inicial-costas.jpg" />
        </AbsoluteFill>
      ) : null}
      {opMaosAbducao > 0 ? (
        <AbsoluteFill style={{ opacity: opMaosAbducao }}>
          <EsqueletoFoto pasta={pasta} imagem="maos-abducao.jpg" />
        </AbsoluteFill>
      ) : null}

      {passos.map((p) => (
        <EtiquetaPasso key={p.kicker} passo={p} />
      ))}

      <Chamada
        texto="Mão no ápice da curva"
        alvo={naFoto(PONTO_MAO_COSTAS.x, PONTO_MAO_COSTAS.y)}
        ancora={{ x: 1500, y: 650 }}
        inicio={e.abreInicio + 0.3}
        fim={e.sustInicio}
      />
      <Chamada
        texto="Braço estendido para o lado"
        alvo={naFoto(PONTO_BRACO_ABERTO.x, PONTO_BRACO_ABERTO.y)}
        ancora={{ x: 1600, y: 200 }}
        inicio={e.sustInicio}
        fim={e.retornoInicio}
      />

      <Logo left={120} top={110} largura={440} inicio={r.A1} fim={A2 - 0.1} />
      <Logo right={40} top={34} largura={230} inicio={A2} fim={r.DURACAO} />
      <Legendas r={r} />

      <Audio src={staticFile(r.narracao.abertura)} from={Math.round(r.A1 * fps)} premountFor={fps} />
      <Audio src={staticFile(r.narracao.exercicio)} from={Math.round(A2 * fps)} premountFor={fps} />
      <Audio
        src={staticFile(r.narracao.encerramento)}
        from={Math.round(r.A3 * fps)}
        premountFor={fps}
      />
      <Audio src={staticFile("musica/fundo-calmo.wav")} volume={0.22} />
    </AbsoluteFill>
  );
};

export const Exercicio13: React.FC = () => {
  const roteiro = useMemo(() => criarRoteiro13(), []);
  return <Conteudo r={roteiro} />;
};
