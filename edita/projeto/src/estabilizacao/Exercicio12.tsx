import { Audio } from "@remotion/media";
import { useMemo } from "react";
import {
  AbsoluteFill,
  Img,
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
import { cores } from "../correcao/cores";
import { fonteTexto } from "../correcao/fontes";
import { Logo } from "../correcao/Logo";
import { criarRoteiro12, type Roteiro12 } from "./roteiro12";

// Vídeo 12 da pasta "Autocorreção Estabilização Funcional": vista DE FRENTE
// (única da série, necessária para mostrar o movimento de abrir/fechar os
// braços). Imagens em retrato (1500x2000), diferente do padrão paisagem
// (2000x1116) das imagens de perfil/costas — por isso não usa o componente
// EsqueletoFoto (feito para o formato paisagem) e sim um layout próprio.
//
// Mãos nas coxas -> eleva os braços à frente, inclinando o tronco levemente
// para trás -> abre os braços para os lados (abdução) -> fecha de volta
// (adução) -> repete o ciclo -> volta para a posição inicial.

const LARGURA_FOTO = 735;
const ALTURA_FOTO = 980;
const FOTO_LEFT = (1920 - LARGURA_FOTO) / 2;
const FOTO_TOP = 70;

const Foto: React.FC<{ pasta: string; imagem: string; opacidade: number }> = ({
  pasta,
  imagem,
  opacidade,
}) =>
  opacidade > 0 ? (
    <div
      style={{
        position: "absolute",
        left: FOTO_LEFT,
        top: FOTO_TOP,
        width: LARGURA_FOTO,
        height: ALTURA_FOTO,
        opacity: opacidade,
      }}
    >
      <Img
        src={staticFile(`${pasta}/${imagem}`)}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
  ) : null;

const criarPassos = (r: Roteiro12): Passo[] => {
  const { etapas: e } = r;
  return [
    {
      inicio: r.A2,
      fim: e.bracosInicio,
      kicker: "PASSO 1 DE 3",
      titulo: "Mãos nas coxas",
      sub: "Cresça a coluna e mantenha a autocorreção",
    },
    {
      inicio: e.bracosInicio,
      fim: e.abreInicio,
      kicker: "PASSO 2 DE 3",
      titulo: "Braços à frente, tronco para trás",
      sub: "Crescimento axial, contraindo o abdômen",
    },
    {
      inicio: e.abreInicio,
      fim: e.retornoInicio,
      kicker: "PASSO 3 DE 3",
      titulo: "Abra e feche os braços",
      sub: "Abdução e adução, bem devagar",
    },
  ];
};

const Legendas: React.FC<{ r: Roteiro12 }> = ({ r }) => {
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

const Conteudo: React.FC<{ r: Roteiro12 }> = ({ r }) => {
  const { A2, etapas: e, cicloSegmentos, pastaImagens: pasta } = r;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const paraBracos = rampa(t, e.bracosInicio, e.bracosInicio + 0.6);
  const paraRetorno = rampa(t, e.retornoInicio, e.retornoInicio + 0.6);

  const opPosicaoInicial = Math.max(1 - paraBracos, paraRetorno);

  // Durante o ciclo abre/fecha, cada segmento faz um crossfade rápido para o
  // próximo, em vez de trocar abruptamente.
  const DURACAO_CROSSFADE = 0.35;
  let opBracosFrente = 0;
  let opBracosAbertos = 0;
  for (let i = 0; i < cicloSegmentos.length; i++) {
    const seg = cicloSegmentos[i];
    const entra = rampa(t, seg.inicio, seg.inicio + DURACAO_CROSSFADE);
    const sai = rampa(t, seg.fim, seg.fim + DURACAO_CROSSFADE);
    const op = Math.max(0, Math.min(entra, 1 - sai));
    if (seg.imagem === "bracos-abertos.jpg") opBracosAbertos = Math.max(opBracosAbertos, op);
    else opBracosFrente = Math.max(opBracosFrente, op);
  }
  // Mantém braços-à-frente visível entre "eleva os braços" e o primeiro
  // "abre" (antes do ciclo começar).
  const seguraAntesDoCiclo = Math.min(
    paraBracos,
    1 - rampa(t, e.abreInicio, e.abreInicio + DURACAO_CROSSFADE),
  );
  opBracosFrente = Math.max(opBracosFrente, seguraAntesDoCiclo);

  const passos = criarPassos(r);

  return (
    <AbsoluteFill
      style={{ backgroundColor: cores.fundo, fontFamily: fonteTexto }}
    >
      <Foto pasta={pasta} imagem="posicao-inicial.jpg" opacidade={opPosicaoInicial} />
      <Foto pasta={pasta} imagem="bracos-frente.jpg" opacidade={opBracosFrente} />
      <Foto pasta={pasta} imagem="bracos-abertos.jpg" opacidade={opBracosAbertos} />

      {passos.map((p) => (
        <EtiquetaPasso key={p.kicker} passo={p} />
      ))}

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

export const Exercicio12: React.FC = () => {
  const roteiro = useMemo(() => criarRoteiro12(), []);
  return <Conteudo r={roteiro} />;
};
