
export interface Option {
  value: string;
  label: string;
}

export enum RiskLevel {
  Critico = 'Crítico',
  Alto = 'Alto',
  Medio = 'Médio',
  Baixo = 'Baixo',
  NA = 'N/A',
}

export interface RiskInfo {
  score: number;
  level: RiskLevel;
  color: string;
}

export interface FormData {
  empresa: string[];
  filial: string[];
  tipoFilial: string;
  uf: string[];
  tipoMatriz: string;
  situacao: string;
  responsavelCompliance: string;
  categoria: string;
  impacto: string;
  probabilidade: string;
  macroprocesso: string;
  subprocesso: string;
  classificacaoN1: string;
  classificacaoN2: string;
  eventoRisco: string;
  baseLegal: string;
  vigenciaBaseInicio: string;
  vigenciaBaseFim: string;
  periodicidade: string;
  dataVerificacao: string;
  evidencia: File | null;
  quemInsere: string;
  descricaoControle: string;
  responsavelControle: string;
  causa: string;
  consequencia: string;
  estrategiaResposta: string;
  planoMitigacao: string;
  planoContingencia: string;
  responsavelExecucao: string;
  statusPlanoAcao: string;
  numeroRNC: string;
}

export interface CascadingData {
  [key: string]: { // Tipo de Matriz
    [key: string]: { // Macroprocesso
      [key: string]: { // Subprocesso
        [key: string]: { // Classificação N1
          [key: string]: string[]; // Classificação N2 -> Eventos de Risco
        };
      };
    };
  };
}
