// Fix: Import React to resolve errors for event types like React.ChangeEvent and React.FormEvent.
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { FormData, RiskInfo, Option } from '../types';
import { RiskLevel } from '../types';
import { cascadingData } from '../data/mockData';

const initialFormData: FormData = {
  empresa: [],
  filial: [],
  tipoFilial: '',
  uf: [],
  tipoMatriz: '',
  situacao: '',
  responsavelCompliance: '',
  categoria: '',
  impacto: '',
  probabilidade: '',
  macroprocesso: '',
  subprocesso: '',
  classificacaoN1: '',
  classificacaoN2: '',
  eventoRisco: '',
  baseLegal: '',
  vigenciaBaseInicio: '',
  vigenciaBaseFim: '',
  periodicidade: '',
  dataVerificacao: '',
  evidencia: null,
  quemInsere: '',
  descricaoControle: '',
  responsavelControle: '',
  causa: '',
  consequencia: '',
  estrategiaResposta: '',
  planoMitigacao: '',
  planoContingencia: '',
  responsavelExecucao: '',
  statusPlanoAcao: '',
  numeroRNC: '',
};

const getRiskInfo = (impacto: string, probabilidade: string): RiskInfo => {
  const imp = parseInt(impacto, 10);
  const prob = parseInt(probabilidade, 10);

  if (isNaN(imp) || isNaN(prob)) {
    return { score: 0, level: RiskLevel.NA, color: 'bg-gray-400' };
  }

  const score = imp * prob;
  if (score === 100) return { score, level: RiskLevel.Critico, color: 'bg-red-700' }; // Vermelho Escuro
  if (score >= 80) return { score, level: RiskLevel.Critico, color: 'bg-red-500' };   // Vermelho
  if (score >= 50) return { score, level: RiskLevel.Alto, color: 'bg-red-400' };      // Vermelho Claro
  if (score >= 25) return { score, level: RiskLevel.Medio, color: 'bg-orange-500' }; // Laranja
  if (score > 0) return { score, level: RiskLevel.Baixo, color: 'bg-green-500' };     // Verde

  return { score: 0, level: RiskLevel.NA, color: 'bg-gray-400' };
};

export const useRiskMatrixForm = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [riskInfo, setRiskInfo] = useState<RiskInfo>(getRiskInfo('', ''));

  useEffect(() => {
    setRiskInfo(getRiskInfo(formData.impacto, formData.probabilidade));
  }, [formData.impacto, formData.probabilidade]);
  
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
        const newState = {...prev, [name]: value};

        if (name === 'tipoMatriz') {
            return { ...newState, macroprocesso: '', subprocesso: '', classificacaoN1: '', classificacaoN2: '', eventoRisco: '' };
        }
        if (name === 'macroprocesso') {
            return { ...newState, subprocesso: '', classificacaoN1: '', classificacaoN2: '', eventoRisco: '' };
        }
        if (name === 'subprocesso') {
            return { ...newState, classificacaoN1: '', classificacaoN2: '', eventoRisco: '' };
        }
        if (name === 'classificacaoN1') {
            return { ...newState, classificacaoN2: '', eventoRisco: '' };
        }
        if (name === 'classificacaoN2') {
            return { ...newState, eventoRisco: '' };
        }

        return newState;
    });
  }, []);

  const handleMultiSelectChange = useCallback((name: string, value: string[]) => {
    setFormData(prev => ({...prev, [name]: value}));
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
        setFormData(prev => ({...prev, [name]: files[0]}));
    } else {
        setFormData(prev => ({...prev, [name]: null}));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Formulário enviado com sucesso! Verifique o console para ver os dados.');
  };
  
  const cascadingOptions = useMemo(() => {
    const { tipoMatriz, macroprocesso, subprocesso, classificacaoN1, classificacaoN2 } = formData;
    
    const toOptions = (arr: string[] | undefined): Option[] => (arr || []).map(item => ({ value: item, label: item }));
    
    const macroOptions = tipoMatriz ? Object.keys(cascadingData[tipoMatriz] || {}) : [];
    const subOptions = tipoMatriz && macroprocesso ? Object.keys(cascadingData[tipoMatriz][macroprocesso] || {}) : [];
    const n1Options = tipoMatriz && macroprocesso && subprocesso ? Object.keys(cascadingData[tipoMatriz][macroprocesso][subprocesso] || {}) : [];
    const n2Options = tipoMatriz && macroprocesso && subprocesso && classificacaoN1 ? Object.keys(cascadingData[tipoMatriz][macroprocesso][subprocesso][classificacaoN1] || {}) : [];
    const eventoOptions = tipoMatriz && macroprocesso && subprocesso && classificacaoN1 && classificacaoN2 ? (cascadingData[tipoMatriz][macroprocesso][subprocesso][classificacaoN1][classificacaoN2] || []) : [];

    return {
        macroprocesso: toOptions(macroOptions),
        subprocesso: toOptions(subOptions),
        classificacaoN1: toOptions(n1Options),
        classificacaoN2: toOptions(n2Options),
        eventoRisco: toOptions(eventoOptions),
    };

  }, [formData]);


  return {
    formData,
    riskInfo,
    cascadingOptions,
    handleInputChange,
    handleMultiSelectChange,
    handleFileChange,
    handleSubmit,
  };
};
