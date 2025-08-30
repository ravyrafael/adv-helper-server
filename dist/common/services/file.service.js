"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var FileService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const fsExtra = require("fs-extra");
const path = require("path");
const uuid_1 = require("uuid");
let FileService = FileService_1 = class FileService {
    constructor() {
        this.logger = new common_1.Logger(FileService_1.name);
    }
    async ensureDirectoryExists(dirPath) {
        try {
            await fsExtra.ensureDir(dirPath);
            this.logger.debug(`Directory ensured: ${dirPath}`);
        }
        catch (error) {
            this.logger.error(`Failed to ensure directory: ${dirPath}`, error);
            throw error;
        }
    }
    async deleteFile(filePath) {
        try {
            await fs_1.promises.unlink(filePath);
            this.logger.debug(`File deleted: ${filePath}`);
        }
        catch (error) {
            this.logger.warn(`Failed to delete file: ${filePath}`, error);
        }
    }
    async writeFile(filePath, data) {
        try {
            await fs_1.promises.writeFile(filePath, data);
            this.logger.debug(`File written: ${filePath}`);
        }
        catch (error) {
            this.logger.error(`Failed to write file: ${filePath}`, error);
            throw error;
        }
    }
    generateUniqueFileName(originalName) {
        const ext = path.extname(originalName);
        const name = path.basename(originalName, ext);
        return `${(0, uuid_1.v4)()}_${name}${ext}`;
    }
    generateOutputDirectoryPath(filename) {
        const nameWithoutExt = path.parse(filename).name;
        return path.join('output', nameWithoutExt);
    }
    async getDirectoryStats(dirPath) {
        try {
            const stat = await fs_1.promises.stat(dirPath);
            const files = await fs_1.promises.readdir(dirPath);
            const imageFiles = files.filter((file) => file.endsWith('.png'));
            let totalSize = 0;
            for (const file of imageFiles) {
                const fileStat = await fs_1.promises.stat(path.join(dirPath, file));
                totalSize += fileStat.size;
            }
            return {
                imageFiles: imageFiles.length,
                totalSize,
                createdAt: stat.birthtime,
            };
        }
        catch (error) {
            this.logger.error(`Failed to get directory stats: ${dirPath}`, error);
            return {
                imageFiles: 0,
                totalSize: 0,
                createdAt: new Date(),
            };
        }
    }
    async listDirectories(basePath) {
        try {
            const items = await fs_1.promises.readdir(basePath);
            const directories = [];
            for (const item of items) {
                const itemPath = path.join(basePath, item);
                const stat = await fs_1.promises.stat(itemPath);
                if (stat.isDirectory()) {
                    directories.push(item);
                }
            }
            return directories;
        }
        catch (error) {
            this.logger.error(`Failed to list directories: ${basePath}`, error);
            return [];
        }
    }
};
exports.FileService = FileService;
exports.FileService = FileService = FileService_1 = __decorate([
    (0, common_1.Injectable)()
], FileService);
//# sourceMappingURL=file.service.js.map