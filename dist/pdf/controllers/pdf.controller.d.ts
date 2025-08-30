import { PdfConversionService } from '../services/pdf-conversion.service';
import { OpenAIService } from '../services/openai.service';
import { ConversionResponseDto, ConversionsListResponseDto } from '../dto/conversion-response.dto';
import { ContractAnalysisResponseDto } from '../dto/analysis-response.dto';
export declare class PdfController {
    private readonly pdfConversionService;
    private readonly openaiService;
    private readonly logger;
    constructor(pdfConversionService: PdfConversionService, openaiService: OpenAIService);
    convertPdf(file: Express.Multer.File): Promise<ConversionResponseDto>;
    listConversions(): Promise<ConversionsListResponseDto>;
    listDocuments(): Promise<{
        success: boolean;
        data: any[];
        total: number;
    }>;
    analyzeContract(conversionId: string): Promise<ContractAnalysisResponseDto>;
}
