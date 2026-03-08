export declare class TokenService {
    generateToken(): string;
    generatePassword(): string;
    generateNarration(bankName: string, merchantPrefix: string): Promise<string>;
}
