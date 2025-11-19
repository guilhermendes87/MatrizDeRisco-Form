
import React from 'react';
import { useRiskMatrixForm } from './hooks/useRiskMatrixForm';
import { Card } from './components/Card';
import { InputField } from './components/InputField';
import { SelectField } from './components/SelectField';
import { MultiSelectField } from './components/MultiSelectField';
import { UserMentionField } from './components/UserMentionField';
import { FileUploader } from './components/FileUploader';
import { RiskIndicator } from './components/RiskIndicator';
import {
  empresaOptions,
  filialOptions,
  tipoFilialOptions,
  ufOptions,
  tipoMatrizOptions,
  situacaoOptions,
  categoriaOptions,
  impactoOptions,
  probabilidadeOptions,
  estrategiaRespostaOptions,
  statusPlanoAcaoOptions,
  periodicidadeOptions
} from './data/mockData';

const App: React.FC = () => {
  const {
    formData,
    riskInfo,
    cascadingOptions,
    handleInputChange,
    handleMultiSelectChange,
    handleFileChange,
    handleSubmit,
  } = useRiskMatrixForm();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Gestão de Matriz de Risco</h1>
          <p className="text-gray-600 mt-2">Preencha os campos abaixo para registrar e calcular o nível de risco.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          <Card title="Identificação Geral">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <MultiSelectField label="Empresa" name="empresa" options={empresaOptions} value={formData.empresa} onChange={handleMultiSelectChange} required />
              <MultiSelectField label="Filial" name="filial" options={filialOptions} value={formData.filial} onChange={handleMultiSelectChange} required />
              <SelectField label="Tipo de Filial" name="tipoFilial" options={tipoFilialOptions} value={formData.tipoFilial} onChange={handleInputChange} required placeholder="Selecione o tipo" />
              <MultiSelectField label="UF" name="uf" options={ufOptions} value={formData.uf} onChange={handleMultiSelectChange} required />
              <SelectField label="Situação" name="situacao" options={situacaoOptions} value={formData.situacao} onChange={handleInputChange} required placeholder="Selecione a situação" />
              <UserMentionField label="Responsável Compliance" name="responsavelCompliance" value={formData.responsavelCompliance} onChange={handleInputChange} required placeholder="Digite o nome do responsável" />
            </div>
          </Card>

          <Card title="Classificação do Risco">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="space-y-6">
                <SelectField label="Tipo de Matriz" name="tipoMatriz" options={tipoMatrizOptions} value={formData.tipoMatriz} onChange={handleInputChange} required placeholder="Selecione o tipo de matriz" />
                {formData.tipoMatriz && (
                  <>
                    <SelectField label="Macroprocesso" name="macroprocesso" options={cascadingOptions.macroprocesso} value={formData.macroprocesso} onChange={handleInputChange} required placeholder="Selecione o macroprocesso" />
                    {formData.macroprocesso && <SelectField label="Subprocesso" name="subprocesso" options={cascadingOptions.subprocesso} value={formData.subprocesso} onChange={handleInputChange} required placeholder="Selecione o subprocesso" />}
                    {formData.subprocesso && <SelectField label="Classificação N1" name="classificacaoN1" options={cascadingOptions.classificacaoN1} value={formData.classificacaoN1} onChange={handleInputChange} required placeholder="Selecione a classificação N1" />}
                    {formData.classificacaoN1 && <SelectField label="Classificação N2" name="classificacaoN2" options={cascadingOptions.classificacaoN2} value={formData.classificacaoN2} onChange={handleInputChange} required placeholder="Selecione a classificação N2" />}
                    {formData.classificacaoN2 && <SelectField label="Evento de Risco" name="eventoRisco" options={cascadingOptions.eventoRisco} value={formData.eventoRisco} onChange={handleInputChange} required placeholder="Selecione o evento de risco" />}
                  </>
                )}
                 <SelectField label="Categoria" name="categoria" options={categoriaOptions} value={formData.categoria} onChange={handleInputChange} required placeholder="Selecione uma categoria" />
              </div>
              <div className="space-y-6">
                <SelectField label="Impacto" name="impacto" options={impactoOptions} value={formData.impacto} onChange={handleInputChange} required placeholder="Selecione o impacto" />
                <SelectField label="Probabilidade" name="probabilidade" options={probabilidadeOptions} value={formData.probabilidade} onChange={handleInputChange} required placeholder="Selecione a probabilidade" />
                <div className="pt-2">
                  <h3 className="text-md font-semibold text-gray-700 mb-2">Nível de Risco Calculado</h3>
                  <RiskIndicator level={riskInfo.level} score={riskInfo.score} color={riskInfo.color} />
                </div>
              </div>
            </div>
          </Card>
          
          <Card title="Detalhes do Risco e Controle">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Base Legal" name="baseLegal" value={formData.baseLegal} onChange={handleInputChange} placeholder="Ex: Lei 12.345/2023" />
                <div className="grid grid-cols-2 gap-4">
                    <InputField label="Vigência Base Início" name="vigenciaBaseInicio" type="date" value={formData.vigenciaBaseInicio} onChange={handleInputChange} />
                    <InputField label="Vigência Base Fim" name="vigenciaBaseFim" type="date" value={formData.vigenciaBaseFim} onChange={handleInputChange} />
                </div>
                <SelectField label="Periodicidade" name="periodicidade" options={periodicidadeOptions} value={formData.periodicidade} onChange={handleInputChange} placeholder="Selecione a periodicidade"/>
                <InputField label="Data de Verificação" name="dataVerificacao" type="date" value={formData.dataVerificacao} onChange={handleInputChange} />
                <FileUploader label="Evidência" name="evidencia" onChange={handleFileChange} />
                <UserMentionField label="Quem está inserindo o evento" name="quemInsere" value={formData.quemInsere} onChange={handleInputChange} placeholder="Digite o nome do usuário" />
                <InputField as="textarea" label="Descrição do Controle" name="descricaoControle" value={formData.descricaoControle} onChange={handleInputChange} placeholder="Descreva as medidas de controle existentes" />
                <UserMentionField label="Responsável Controle" name="responsavelControle" value={formData.responsavelControle} onChange={handleInputChange} placeholder="Digite o nome do responsável" />
                <InputField as="textarea" label="Causa" name="causa" value={formData.causa} onChange={handleInputChange} placeholder="Descreva a causa raiz do risco" />
                <InputField as="textarea" label="Consequência" name="consequencia" value={formData.consequencia} onChange={handleInputChange} placeholder="Descreva as possíveis consequências" />
            </div>
          </Card>

          <Card title="Plano de Ação">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SelectField label="Estratégia de Resposta" name="estrategiaResposta" options={estrategiaRespostaOptions} value={formData.estrategiaResposta} onChange={handleInputChange} placeholder="Selecione a estratégia" />
                <InputField as="textarea" label="Plano de Mitigação" name="planoMitigacao" value={formData.planoMitigacao} onChange={handleInputChange} placeholder="Descreva o plano para reduzir o risco" />
                <InputField as="textarea" label="Plano de Contingência" name="planoContingencia" value={formData.planoContingencia} onChange={handleInputChange} placeholder="Descreva o plano caso o risco se materialize" />
                <UserMentionField label="Responsável Execução" name="responsavelExecucao" value={formData.responsavelExecucao} onChange={handleInputChange} placeholder="Digite o nome do responsável" />
                <SelectField label="Status Plano de Ação" name="statusPlanoAcao" options={statusPlanoAcaoOptions} value={formData.statusPlanoAcao} onChange={handleInputChange} placeholder="Selecione o status" />
                <InputField label="Número RNC" name="numeroRNC" value={formData.numeroRNC} onChange={handleInputChange} placeholder="Vincular a um RNC existente" />
            </div>
          </Card>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-colors duration-200"
            >
              Salvar Matriz de Risco
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default App;
