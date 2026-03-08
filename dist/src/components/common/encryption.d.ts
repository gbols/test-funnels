export declare class CryptoService {
    generatePublicKey(type: string): Promise<string>;
    arrayBufferToBase64(buffer: ArrayBuffer): string;
}
