import { DynamicModule } from '@nestjs/common';
export declare class MailsModule {
    static registerAsync(options: {
        useFactory: (...args: any[]) => Record<string, any>;
        inject?: any[];
        imports?: any[];
    }): DynamicModule;
}
