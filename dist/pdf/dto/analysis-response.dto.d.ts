declare class MetadataDto {
    fonte: string;
    documento: string;
    data_emissao: string;
    pagina_inicial: string;
    observacoes: string;
}
declare class BeneficiarioDto {
    nome: string;
    beneficio: string;
    numero_beneficio: string;
    situacao: string;
    pago_em: string;
    meio: string;
    agencia: string;
    conta_corrente: string;
    procurador: string;
    representante_legal: string;
    pensao_alimenticia: string;
    liberado_para_emprestimo: string;
    elegivel: string;
}
declare class QuantitativoEmprestimosDto {
    ativos: number;
    suspensos: number;
    reservados_portabilidade: number;
    reservados_refinanciamento: number;
}
declare class ValoresBeneficioDto {
    base_calculo: string;
    max_comprometimento_permitido: string;
    total_comprometido: string;
    margem_extrapolada: string;
}
declare class MargemModalidadeDto {
    margem_consignavel: string;
    margem_utilizada: string;
    margem_reservada: string;
    margem_disponivel: string;
    margem_extrapolada: string;
}
declare class ValoresPorModalidadeDto {
    emprestimos: MargemModalidadeDto;
    rmc: MargemModalidadeDto;
    rcc: MargemModalidadeDto;
}
declare class MargemDto {
    valores_beneficio: ValoresBeneficioDto;
    valores_por_modalidade: ValoresPorModalidadeDto;
}
declare class ContratoAtivoDto {
    contrato: string;
    banco: string;
    situacao: string;
    origem_averbacao: string;
    data_inclusao: string;
    inicio_desconto: string;
    fim_desconto: string;
    qtd_parcelas: string;
    parcela: string;
    emprestado: string;
    liberado: string;
    iof: string;
    cet_mensal: string;
    cet_anual: string;
    taxa_juros_mensal: string;
    taxa_juros_anual: string;
    valor_pago: string;
    primeiro_desconto: string;
    suspensao_banco: string;
    suspensao_inss: string;
    reativacao_banco: string;
    reativacao_inss: string;
}
declare class ContratoExcluidoDto extends ContratoAtivoDto {
    data_exclusao: string;
    origem_da_exclusao: string;
    motivo_da_exclusao: string;
}
declare class EmprestimosBancariosDto {
    contratos_ativos_e_suspensos: ContratoAtivoDto[];
    contratos_excluidos_e_encerrados: ContratoExcluidoDto[];
}
declare class ContratoCartaoAtivoDto {
    contrato: string;
    tipo: string;
    banco: string;
    situacao: string;
    origem_averbacao: string;
    data_inclusao: string;
    limite_cartao: string;
    reservado_atualizado: string;
    suspensao_banco: string;
    suspensao_inss: string;
    reativacao_banco: string;
    reativacao_inss: string;
}
declare class DescontoCartaoDto {
    contrato: string;
    tipo: string;
    banco: string;
    situacao: string;
    competencia: string;
    saldo_devedor: string;
    desconto: string;
    utilizado_no_mes: string;
    iof: string;
    cet_mensal: string;
    cet_anual: string;
    taxa_juros_mensal: string;
    taxa_juros_anual: string;
}
declare class CartaoCreditoDto {
    contratos_ativos_e_suspensos: ContratoCartaoAtivoDto[];
    descontos_de_cartao: DescontoCartaoDto[];
}
export declare class AnalysisResponseDto {
    metadata: MetadataDto;
    beneficiario: BeneficiarioDto;
    quantitativo_emprestimos: QuantitativoEmprestimosDto;
    margem: MargemDto;
    emprestimos_bancarios: EmprestimosBancariosDto;
    cartao_de_credito: CartaoCreditoDto;
}
export declare class ContractAnalysisResponseDto {
    success: boolean;
    message: string;
    conversionId: string;
    analysis: AnalysisResponseDto;
    totalImages: number;
    timestamp: string;
}
export {};
