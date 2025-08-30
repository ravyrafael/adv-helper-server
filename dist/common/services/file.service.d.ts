export declare class FileService {
    private readonly logger;
    ensureDirectoryExists(dirPath: string): Promise<void>;
    deleteFile(filePath: string): Promise<void>;
    writeFile(filePath: string, data: Buffer): Promise<void>;
    generateUniqueFileName(originalName: string): string;
    generateOutputDirectoryPath(filename: string): string;
    getDirectoryStats(dirPath: string): Promise<{
        imageFiles: number;
        totalSize: number;
        createdAt: Date;
    }>;
    listDirectories(basePath: string): Promise<string[]>;
}
