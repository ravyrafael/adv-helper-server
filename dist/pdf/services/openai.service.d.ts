export interface ContractData {
    metadata: {
        fonte: string;
        documento: string;
        data_emissao: string;
        pagina_inicial: string;
        observacoes: string;
    };
    beneficiario: {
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
    };
    quantitativo_emprestimos: {
        ativos: number;
        suspensos: number;
        reservados_portabilidade: number;
        reservados_refinanciamento: number;
    };
    margem: {
        valores_beneficio: {
            base_calculo: string;
            max_comprometimento_permitido: string;
            total_comprometido: string;
            margem_extrapolada: string;
        };
        valores_por_modalidade: {
            emprestimos: {
                margem_consignavel: string;
                margem_utilizada: string;
                margem_reservada: string;
                margem_disponivel: string;
                margem_extrapolada: string;
            };
            rmc: {
                margem_consignavel: string;
                margem_utilizada: string;
                margem_reservada: string;
                margem_disponivel: string;
                margem_extrapolada: string;
            };
            rcc: {
                margem_consignavel: string;
                margem_utilizada: string;
                margem_reservada: string;
                margem_disponivel: string;
                margem_extrapolada: string;
            };
        };
    };
    emprestimos_bancarios: {
        contratos_ativos_e_suspensos: Array<{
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
        }>;
        contratos_excluidos_e_encerrados: Array<{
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
            data_exclusao: string;
            origem_da_exclusao: string;
            motivo_da_exclusao: string;
        }>;
    };
    cartao_de_credito: {
        contratos_ativos_e_suspensos: Array<{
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
        }>;
        descontos_de_cartao: Array<{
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
        }>;
    };
}
export declare class OpenAIService {
    private readonly logger;
    private openai;
    constructor();
    analyzeContractImages(imagePaths: string[]): Promise<ContractData>;
    private saveCache;
    private consolidateExtractedData;
}
