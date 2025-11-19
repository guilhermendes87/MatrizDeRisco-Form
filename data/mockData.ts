import type { Option, CascadingData } from '../types';

export const empresaOptions: Option[] = [
  { value: 'agae', label: 'AGAE' },
  { value: 'betunel', label: 'BETUNEL' },
  { value: 'coal', label: 'COAL' },
  { value: 'hgv', label: 'HGV' },
  { value: 'probiplan', label: 'PROBIPLAN' },
];

export const filialOptions: Option[] = [
  { value: 'apucarana', label: 'APUCARANA' },
  { value: 'araucaria', label: 'ARAUCÁRIA' },
  { value: 'belem', label: 'BELÉM' },
  { value: 'brasilia', label: 'BRASÍLIA' },
  { value: 'campo_grande', label: 'CAMPO GRANDE' },
  { value: 'candeias', label: 'CANDEIAS' },
  { value: 'canoas', label: 'CANOAS' },
  { value: 'cuiaba', label: 'CUIABÁ' },
  { value: 'cuiaba_cd', label: 'CUIABÁ-CD' },
  { value: 'cuiaba_cp', label: 'CUIABÁ-CP' },
  { value: 'goiania', label: 'GOIÂNIA' },
  { value: 'gurupi', label: 'GURUPI' },
  { value: 'igarape', label: 'IGARAPÉ' },
  { value: 'jacarei', label: 'JACAREÍ' },
  { value: 'maracanau', label: 'MARACANAÚ' },
  { value: 'montenegro', label: 'MONTENEGRO' },
  { value: 'paulinia', label: 'PAULÍNIA' },
  { value: 'pavuna', label: 'PAVUNA' },
  { value: 'presidente_figueiredo', label: 'PRESIDENTE FIGUEIREDO' },
  { value: 'recife', label: 'RECIFE' },
  { value: 'ribeirao_preto', label: 'RIBEIRÃO PRETO' },
  { value: 'rio_de_janeiro', label: 'RIO DE JANEIRO' },
  { value: 'salvador', label: 'SALVADOR' },
  { value: 'todas', label: 'TODAS' },
  { value: 'uberlandia', label: 'UBERLÂNDIA' },
  { value: 'vitoria', label: 'VITÓRIA' },
];

export const tipoFilialOptions: Option[] = [
  { value: 'atividade_fabrica', label: 'Atividade de Fábrica' },
  { value: 'atividade_transporte', label: 'Atividade de Transporte' },
  { value: 'atividade_renda', label: 'Atividade de Renda' },
  { value: 'todas', label: 'Todas' },
];

export const ufOptions: Option[] = [
  { value: 'AC', label: 'AC' },
  { value: 'AL', label: 'AL' },
  { value: 'AM', label: 'AM' },
  { value: 'AP', label: 'AP' },
  { value: 'BA', label: 'BA' },
  { value: 'CE', label: 'CE' },
  { value: 'DF', label: 'DF' },
  { value: 'ES', label: 'ES' },
  { value: 'GO', label: 'GO' },
  { value: 'MA', label: 'MA' },
  { value: 'MG', label: 'MG' },
  { value: 'MS', label: 'MS' },
  { value: 'MT', label: 'MT' },
  { value: 'PA', label: 'PA' },
  { value: 'PB', label: 'PB' },
  { value: 'PE', label: 'PE' },
  { value: 'PI', label: 'PI' },
  { value: 'PR', label: 'PR' },
  { value: 'RJ', label: 'RJ' },
  { value: 'RN', label: 'RN' },
  { value: 'RO', label: 'RO' },
  { value: 'RR', label: 'RR' },
  { value: 'RS', label: 'RS' },
  { value: 'SC', label: 'SC' },
  { value: 'SE', label: 'SE' },
  { value: 'SP', label: 'SP' },
  { value: 'TO', label: 'TO' },
];

export const tipoMatrizOptions: Option[] = [
  { value: 'Regulatória', label: 'Regulatório' },
  { value: 'Trabalhista', label: 'Trabalhista' },
  { value: 'Tributária', label: 'Tributário' },
];

export const situacaoOptions: Option[] = [
  { value: 'ativa', label: 'Ativa' },
  { value: 'inativa', label: 'Inativa' },
  { value: 'revogado', label: 'Revogado' },
];

export const categoriaOptions: Option[] = [
    { value: 'conformidade', label: 'Conformidade' },
    { value: 'operacional', label: 'Operacional' },
    { value: 'financeiro', label: 'Financeiro' },
    { value: 'estrategico', label: 'Estratégico' },
    { value: 'reputacao', label: 'Reputação' },
    { value: 'juridico', label: 'Jurídico' },
];

export const impactoOptions: Option[] = [
  { value: '10', label: '10 - Muito Alto' },
  { value: '8', label: '8 - Alto' },
  { value: '5', label: '5 - Médio' },
  { value: '2', label: '2 - Baixo' },
  { value: '1', label: '1 - Muito Baixo' },
];

export const probabilidadeOptions: Option[] = [
  { value: '10', label: '10 - Muito Alto' },
  { value: '8', label: '8 - Alto' },
  { value: '5', label: '5 - Médio' },
  { value: '2', label: '2 - Baixo' },
  { value: '1', label: '1 - Muito Baixo' },
];


export const periodicidadeOptions: Option[] = [
    { value: 'semanal', label: 'Semanal' },
    { value: 'quinzenal', label: 'Quinzenal' },
    { value: 'mensal', label: 'Mensal' },
];

export const estrategiaRespostaOptions: Option[] = [
  { value: 'aceitar', label: 'Aceitar' },
  { value: 'mitigar', label: 'Mitigar' },
  { value: 'transferir', label: 'Transferir' },
  { value: 'evitar', label: 'Evitar' },
];

export const statusPlanoAcaoOptions: Option[] = [
  { value: 'nao_iniciado', label: 'Não Iniciado' },
  { value: 'em_andamento', label: 'Em Andamento' },
  { value: 'concluido', label: 'Concluído' },
  { value: 'cancelado', label: 'Cancelado' },
];


export const cascadingData: CascadingData = {
  Trabalhista: {
    'Recrutamento e Seleção': {
      'Admissão': {
        'Documentação': {
          'CLT': ['Falta de anotação na CTPS', 'Anotação incorreta na CTPS'],
          'Estagiário': ['Contrato de estágio irregular', 'Seguro de vida ausente'],
        },
      },
    },
    'Jornada de Trabalho': {
      'Controle de Ponto': {
        'Horas Extras': {
          'CLT': ['Não pagamento de horas extras', 'Cálculo incorreto de horas extras'],
        },
        'Banco de Horas': {
            'CLT': ['Acordo de banco de horas inválido', 'Não cumprimento do acordo'],
        }
      },
    },
  },
  Tributária: {
    'Apuração de Impostos': {
      'Impostos Diretos': {
        'IRPJ': {
          'Lucro Real': ['Erro na apuração do LALUR', 'Ganhos de capital não tributados'],
          'Lucro Presumido': ['Base de cálculo incorreta'],
        },
      },
      'Impostos Indiretos': {
        'ICMS': {
            'Normal': ['Crédito indevido de ICMS', 'Diferencial de alíquota não recolhido'],
            'ST': ['Cálculo incorreto do MVA'],
        }
      },
    },
  },
  Regulatória: {
    'Licenciamento': {
        'Ambiental': {
            'Operação': {
                'Federal': ['Falta de licença do IBAMA'],
                'Estadual': ['Licença de Operação vencida'],
            }
        }
    },
    'Vigilância Sanitária': {
        'Alimentos': {
            'Boas Práticas': {
                'Nacional': ['Manual de Boas Práticas desatualizado', 'Falta de controle de pragas'],
            }
        }
    }
  },
};