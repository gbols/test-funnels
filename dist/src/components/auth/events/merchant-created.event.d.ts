type MerchantCreatedPayload = {
    phone?: string;
    email: string;
    password?: string;
};
export declare class MerchantCreatedEvent {
    payload: MerchantCreatedPayload;
    constructor(payload: MerchantCreatedPayload);
}
export {};
