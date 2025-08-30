export declare class ConvertedImageDto {
    page: number;
    filename: string;
    path: string;
    size: number;
}
export declare class ConversionResponseDto {
    success: boolean;
    message: string;
    originalFile: string;
    totalPages: number;
    outputDirectory: string;
    images: ConvertedImageDto[];
    timestamp: string;
}
export declare class ConversionSummaryDto {
    id: string;
    createdAt: Date;
    totalPages: number;
    imageFiles: number;
    totalSize: number;
    path: string;
}
export declare class ConversionsListResponseDto {
    conversions: ConversionSummaryDto[];
}
