export declare class AuthService {
    private readonly logger;
    validateUser(username: string, password: string): Promise<any>;
    login(user: any): Promise<any>;
    getAuthStatus(): {
        status: string;
        message: string;
    };
}
