import { FileService } from '../../common/services/file.service';
import { ConvertedImage, ConversionResult, ConversionSummary } from '../interfaces/pdf-conversion.interface';
export declare class PdfConversionService {
    private readonly fileService;
    private readonly logger;
    constructor(fileService: FileService);
    convertPdfToImages(file: Express.Multer.File, outputDir: string): Promise<ConvertedImage[]>;
    processUploadedPdf(file: Express.Multer.File): Promise<ConversionResult>;
    listConversions(): Promise<ConversionSummary[]>;
}
