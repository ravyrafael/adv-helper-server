export declare class AppController {
    getAppInfo(): {
        message: string;
        version: string;
        framework: string;
        endpoints: {
            convert: string;
            conversions: string;
            auth: string;
            health: string;
            docs: string;
        };
        features: string[];
    };
    getHealth(): {
        status: string;
        timestamp: string;
        uptime: number;
    };
}
