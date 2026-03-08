import { HttpStatus } from '@nestjs/common';
import { EmailProvidersService } from './email-providers.service';
import { FastifyReply, FastifyRequest } from 'fastify';
import { CallBackOptions } from './email-providers.dto';
export declare class EmailProvidersController {
    private readonly emailProvidersService;
    constructor(emailProvidersService: EmailProvidersService);
    findOne(reply: FastifyReply, query: CallBackOptions): Promise<never>;
    resetConfiguration(merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
    }>;
    processRedirect(query: CallBackOptions): Promise<{
        statusCode: HttpStatus;
        message: string;
    }>;
    processCreditTransaction(request: FastifyRequest, reply: FastifyReply): Promise<undefined>;
}
