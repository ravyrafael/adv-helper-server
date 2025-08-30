"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContractAnalysisResponseDto = exports.AnalysisResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class MetadataDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'INSS' }),
    __metadata("design:type", String)
], MetadataDto.prototype, "fonte", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Historico de Emprestimo Consignado' }),
    __metadata("design:type", String)
], MetadataDto.prototype, "documento", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '29/08/2025' }),
    __metadata("design:type", String)
], MetadataDto.prototype, "data_emissao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1/11' }),
    __metadata("design:type", String)
], MetadataDto.prototype, "pagina_inicial", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], MetadataDto.prototype, "observacoes", void 0);
class BeneficiarioDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'João da Silva' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Aposentadoria por Idade' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "beneficio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456789' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "numero_beneficio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Ativo' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "situacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '25/01/2024' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "pago_em", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Depósito em Conta' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "meio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1234' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "agencia", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12345-6' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "conta_corrente", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "procurador", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "representante_legal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Não' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "pensao_alimenticia", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Sim' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "liberado_para_emprestimo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Sim' }),
    __metadata("design:type", String)
], BeneficiarioDto.prototype, "elegivel", void 0);
class QuantitativoEmprestimosDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2 }),
    __metadata("design:type", Number)
], QuantitativoEmprestimosDto.prototype, "ativos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    __metadata("design:type", Number)
], QuantitativoEmprestimosDto.prototype, "suspensos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    __metadata("design:type", Number)
], QuantitativoEmprestimosDto.prototype, "reservados_portabilidade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    __metadata("design:type", Number)
], QuantitativoEmprestimosDto.prototype, "reservados_refinanciamento", void 0);
class ValoresBeneficioDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 1.500,00' }),
    __metadata("design:type", String)
], ValoresBeneficioDto.prototype, "base_calculo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 525,00' }),
    __metadata("design:type", String)
], ValoresBeneficioDto.prototype, "max_comprometimento_permitido", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 300,00' }),
    __metadata("design:type", String)
], ValoresBeneficioDto.prototype, "total_comprometido", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 0,00' }),
    __metadata("design:type", String)
], ValoresBeneficioDto.prototype, "margem_extrapolada", void 0);
class MargemModalidadeDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 450,00' }),
    __metadata("design:type", String)
], MargemModalidadeDto.prototype, "margem_consignavel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 300,00' }),
    __metadata("design:type", String)
], MargemModalidadeDto.prototype, "margem_utilizada", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 0,00' }),
    __metadata("design:type", String)
], MargemModalidadeDto.prototype, "margem_reservada", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 150,00' }),
    __metadata("design:type", String)
], MargemModalidadeDto.prototype, "margem_disponivel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 0,00' }),
    __metadata("design:type", String)
], MargemModalidadeDto.prototype, "margem_extrapolada", void 0);
class ValoresPorModalidadeDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ type: MargemModalidadeDto }),
    __metadata("design:type", MargemModalidadeDto)
], ValoresPorModalidadeDto.prototype, "emprestimos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: MargemModalidadeDto }),
    __metadata("design:type", MargemModalidadeDto)
], ValoresPorModalidadeDto.prototype, "rmc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: MargemModalidadeDto }),
    __metadata("design:type", MargemModalidadeDto)
], ValoresPorModalidadeDto.prototype, "rcc", void 0);
class MargemDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ type: ValoresBeneficioDto }),
    __metadata("design:type", ValoresBeneficioDto)
], MargemDto.prototype, "valores_beneficio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ValoresPorModalidadeDto }),
    __metadata("design:type", ValoresPorModalidadeDto)
], MargemDto.prototype, "valores_por_modalidade", void 0);
class ContratoAtivoDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456789' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "contrato", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Banco do Brasil' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Ativo' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "situacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Portal' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "origem_averbacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '15/01/2024' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "data_inclusao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '25/01/2024' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "inicio_desconto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '25/12/2026' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "fim_desconto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '36' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "qtd_parcelas", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 150,00' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "parcela", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 5.000,00' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "emprestado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 4.500,00' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "liberado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 200,00' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "iof", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2,50%' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "cet_mensal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '30,00%' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "cet_anual", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2,00%' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "taxa_juros_mensal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '24,00%' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "taxa_juros_anual", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 1.200,00' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "valor_pago", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '25/01/2024' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "primeiro_desconto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "suspensao_banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "suspensao_inss", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "reativacao_banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoAtivoDto.prototype, "reativacao_inss", void 0);
class ContratoExcluidoDto extends ContratoAtivoDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '15/01/2025' }),
    __metadata("design:type", String)
], ContratoExcluidoDto.prototype, "data_exclusao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Portal' }),
    __metadata("design:type", String)
], ContratoExcluidoDto.prototype, "origem_da_exclusao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Quitação antecipada' }),
    __metadata("design:type", String)
], ContratoExcluidoDto.prototype, "motivo_da_exclusao", void 0);
class EmprestimosBancariosDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ContratoAtivoDto] }),
    __metadata("design:type", Array)
], EmprestimosBancariosDto.prototype, "contratos_ativos_e_suspensos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ContratoExcluidoDto] }),
    __metadata("design:type", Array)
], EmprestimosBancariosDto.prototype, "contratos_excluidos_e_encerrados", void 0);
class ContratoCartaoAtivoDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456789' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "contrato", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'RMC' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "tipo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Banco do Brasil' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Ativo' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "situacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Portal' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "origem_averbacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '15/01/2024' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "data_inclusao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 1.000,00' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "limite_cartao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 500,00' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "reservado_atualizado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "suspensao_banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "suspensao_inss", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "reativacao_banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '' }),
    __metadata("design:type", String)
], ContratoCartaoAtivoDto.prototype, "reativacao_inss", void 0);
class DescontoCartaoDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456789' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "contrato", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'RMC' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "tipo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Banco do Brasil' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "banco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Ativo' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "situacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '01/2024' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "competencia", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 800,00' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "saldo_devedor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 150,00' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "desconto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 200,00' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "utilizado_no_mes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'R$ 5,00' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "iof", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2,50%' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "cet_mensal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '30,00%' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "cet_anual", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2,00%' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "taxa_juros_mensal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '24,00%' }),
    __metadata("design:type", String)
], DescontoCartaoDto.prototype, "taxa_juros_anual", void 0);
class CartaoCreditoDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ContratoCartaoAtivoDto] }),
    __metadata("design:type", Array)
], CartaoCreditoDto.prototype, "contratos_ativos_e_suspensos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [DescontoCartaoDto] }),
    __metadata("design:type", Array)
], CartaoCreditoDto.prototype, "descontos_de_cartao", void 0);
class AnalysisResponseDto {
}
exports.AnalysisResponseDto = AnalysisResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: MetadataDto }),
    __metadata("design:type", MetadataDto)
], AnalysisResponseDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: BeneficiarioDto }),
    __metadata("design:type", BeneficiarioDto)
], AnalysisResponseDto.prototype, "beneficiario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: QuantitativoEmprestimosDto }),
    __metadata("design:type", QuantitativoEmprestimosDto)
], AnalysisResponseDto.prototype, "quantitativo_emprestimos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: MargemDto }),
    __metadata("design:type", MargemDto)
], AnalysisResponseDto.prototype, "margem", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: EmprestimosBancariosDto }),
    __metadata("design:type", EmprestimosBancariosDto)
], AnalysisResponseDto.prototype, "emprestimos_bancarios", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: CartaoCreditoDto }),
    __metadata("design:type", CartaoCreditoDto)
], AnalysisResponseDto.prototype, "cartao_de_credito", void 0);
class ContractAnalysisResponseDto {
}
exports.ContractAnalysisResponseDto = ContractAnalysisResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], ContractAnalysisResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Análise de contrato concluída com sucesso' }),
    __metadata("design:type", String)
], ContractAnalysisResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'ac3df69e-f171-462d-8b71-fc099ef72d2e_extrato_emprestimo_consignado_completo_260324',
    }),
    __metadata("design:type", String)
], ContractAnalysisResponseDto.prototype, "conversionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: AnalysisResponseDto }),
    __metadata("design:type", AnalysisResponseDto)
], ContractAnalysisResponseDto.prototype, "analysis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 11 }),
    __metadata("design:type", Number)
], ContractAnalysisResponseDto.prototype, "totalImages", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-08-29T17:20:15.352Z' }),
    __metadata("design:type", String)
], ContractAnalysisResponseDto.prototype, "timestamp", void 0);
//# sourceMappingURL=analysis-response.dto.js.map