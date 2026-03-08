import { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { PostgresErrorCode } from './postgresErrorCode.enum';
export declare class CatchAllFilter implements ExceptionFilter {
    private readonly httpAdapterHost;
    private readonly logger;
    constructor(httpAdapterHost: HttpAdapterHost);
    catch(exception: ErrorResponse, host: ArgumentsHost): void;
}
interface ErrorResponse {
    error: any;
    code: PostgresErrorCode;
    detail: string;
}
export {};
