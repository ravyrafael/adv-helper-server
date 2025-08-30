import { AuthService } from '../services/auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    getAuthStatus(): {
        status: string;
        message: string;
    };
}
