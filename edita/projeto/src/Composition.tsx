import { Marcha, DURACAO_MARCHA } from "./amputacao/Marcha";
import { CalculateMetadataFunction, Composition } from "remotion";
import { Teste } from "./Teste";
import { CorrecaoPostural } from "./correcao/CorrecaoPostural";
import { Exercicio3 } from "./correcao/Exercicio3";
import { criarRoteiro } from "./correcao/roteiro";
import { DURACAO_3, DURACAO_4 } from "./correcao/roteiro3";
import { Exercicio5 } from "./correcao/Exercicio5";
import { DURACAO_5 } from "./correcao/roteiro5";
import { Exercicio6 } from "./correcao/Exercicio6";
import { InspecaoAmputacao } from "./amputacao/Inspecao";
import { PreviaAmputacao } from "./amputacao/PreviaAmputacao";
import {
  DURACAO_TRANSFERENCIA,
  Transferencia,
} from "./amputacao/Transferencia";
import { DURACAO_6 } from "./correcao/roteiro6";
import { ModeloTeste } from "./modelo3d/ModeloTeste";
import { Previa3D } from "./modelo3d/Previa3D";
import { Exercicio1 } from "./estabilizacao/Exercicio1";
import { DURACAO_ESTABILIZACAO_1 } from "./estabilizacao/roteiro1";
import { Exercicio2 } from "./estabilizacao/Exercicio2";
import { DURACAO_ESTABILIZACAO_2 } from "./estabilizacao/roteiro2";
import { Exercicio3 as ExercicioEstabilizacao3 } from "./estabilizacao/Exercicio3";
import { DURACAO_ESTABILIZACAO_3 } from "./estabilizacao/roteiro3";
import { Exercicio4 } from "./estabilizacao/Exercicio4";
import { DURACAO_ESTABILIZACAO_4 } from "./estabilizacao/roteiro4";
import { Exercicio5 as ExercicioEstabilizacao5 } from "./estabilizacao/Exercicio5";
import { DURACAO_ESTABILIZACAO_5 } from "./estabilizacao/roteiro5";
import { Exercicio6 as ExercicioEstabilizacao6 } from "./estabilizacao/Exercicio6";
import { DURACAO_ESTABILIZACAO_6 } from "./estabilizacao/roteiro6";
import { Exercicio7 as ExercicioEstabilizacao7 } from "./estabilizacao/Exercicio7";
import { DURACAO_ESTABILIZACAO_7 } from "./estabilizacao/roteiro7";
import { Exercicio8 as ExercicioEstabilizacao8 } from "./estabilizacao/Exercicio8";
import { DURACAO_ESTABILIZACAO_8 } from "./estabilizacao/roteiro8";
import { Exercicio9 as ExercicioEstabilizacao9 } from "./estabilizacao/Exercicio9";
import { DURACAO_ESTABILIZACAO_9 } from "./estabilizacao/roteiro9";
import { Exercicio12 as ExercicioEstabilizacao12 } from "./estabilizacao/Exercicio12";
import { DURACAO_ESTABILIZACAO_12 } from "./estabilizacao/roteiro12";
import { Exercicio10 as ExercicioEstabilizacao10 } from "./estabilizacao/Exercicio10";
import { DURACAO_ESTABILIZACAO_10 } from "./estabilizacao/roteiro10";
import { Exercicio11 as ExercicioEstabilizacao11 } from "./estabilizacao/Exercicio11";
import { DURACAO_ESTABILIZACAO_11 } from "./estabilizacao/roteiro11";
import { Exercicio13 as ExercicioEstabilizacao13 } from "./estabilizacao/Exercicio13";
import { DURACAO_ESTABILIZACAO_13 } from "./estabilizacao/roteiro13";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComponent}
        durationInFrames={60}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateMetadata}
      />
      <Composition
        id="Teste"
        component={Teste}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CorrecaoPostural"
        component={CorrecaoPostural}
        durationInFrames={criarRoteiro("esquerdo").DURACAO * 30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ lado: "esquerdo" as const }}
      />
      <Composition
        id="CorrecaoPosturalDireito"
        component={CorrecaoPostural}
        durationInFrames={criarRoteiro("direito").DURACAO * 30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ lado: "direito" as const }}
      />
      <Composition
        id="Exercicio3"
        component={Exercicio3}
        durationInFrames={DURACAO_3 * 30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ lado: "direito" as const }}
      />
      <Composition
        id="Exercicio4"
        component={Exercicio3}
        durationInFrames={DURACAO_4 * 30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ lado: "esquerdo" as const }}
      />
      <Composition
        id="Exercicio5"
        component={Exercicio5}
        durationInFrames={DURACAO_5 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Exercicio6"
        component={Exercicio6}
        durationInFrames={DURACAO_6 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="InspecaoAmputacao"
        component={InspecaoAmputacao}
        durationInFrames={30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AmputacaoTransferencia"
        component={Transferencia}
        durationInFrames={DURACAO_TRANSFERENCIA * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AmputacaoMarcha"
        component={Marcha}
        durationInFrames={DURACAO_MARCHA * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PreviaAmputacao"
        component={PreviaAmputacao}
        durationInFrames={30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      <Composition
        id="ModeloTeste"
        component={ModeloTeste}
        durationInFrames={30}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          arquivo: "modelos3d/lowpoly/skeleton.glb",
          vista: "costas" as const,
          marfim: false,
        }}
      />
      <Composition
        id="EstabilizacaoFuncional1"
        component={Exercicio1}
        durationInFrames={DURACAO_ESTABILIZACAO_1 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional2"
        component={Exercicio2}
        durationInFrames={DURACAO_ESTABILIZACAO_2 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional3"
        component={ExercicioEstabilizacao3}
        durationInFrames={DURACAO_ESTABILIZACAO_3 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional4"
        component={Exercicio4}
        durationInFrames={DURACAO_ESTABILIZACAO_4 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional5"
        component={ExercicioEstabilizacao5}
        durationInFrames={DURACAO_ESTABILIZACAO_5 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional6"
        component={ExercicioEstabilizacao6}
        durationInFrames={DURACAO_ESTABILIZACAO_6 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional7"
        component={ExercicioEstabilizacao7}
        durationInFrames={DURACAO_ESTABILIZACAO_7 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional8"
        component={ExercicioEstabilizacao8}
        durationInFrames={DURACAO_ESTABILIZACAO_8 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional9"
        component={ExercicioEstabilizacao9}
        durationInFrames={DURACAO_ESTABILIZACAO_9 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional10"
        component={ExercicioEstabilizacao10}
        durationInFrames={DURACAO_ESTABILIZACAO_10 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional11"
        component={ExercicioEstabilizacao11}
        durationInFrames={DURACAO_ESTABILIZACAO_11 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional13"
        component={ExercicioEstabilizacao13}
        durationInFrames={DURACAO_ESTABILIZACAO_13 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EstabilizacaoFuncional12"
        component={ExercicioEstabilizacao12}
        durationInFrames={DURACAO_ESTABILIZACAO_12 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Previa3D"
        component={Previa3D}
        durationInFrames={14 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

export const MyComponent: React.FC<Props> = () => {
  return null;
};
