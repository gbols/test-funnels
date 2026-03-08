import { HttpStatus } from '@nestjs/common';
import { BankListService } from './bankList.service';
import { UpdateableBankList, QueryableBankList, CreateBankListDto } from './bankList.dto';
export declare class BankListController {
    private readonly BankListService;
    constructor(BankListService: BankListService);
    create(createBankListDto: CreateBankListDto): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string;
            logo: string | null;
            updatedAt: Date;
            name: string;
            id: number;
            inboundSupport: boolean;
            outboundSupport: boolean;
        };
    }>;
    findAll(query: QueryableBankList): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            email: string;
            logo: string | null;
            updatedAt: Date;
            name: string;
            id: number;
            inboundSupport: boolean;
            outboundSupport: boolean;
        }>;
    }>;
    findOne(id: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string;
            logo: string | null;
            updatedAt: Date;
            name: string;
            id: number;
            inboundSupport: boolean;
            outboundSupport: boolean;
        };
    }>;
    update(id: number, updateBankListDto: UpdateableBankList): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string;
            logo: string | null;
            updatedAt: Date;
            name: string;
            id: number;
            inboundSupport: boolean;
            outboundSupport: boolean;
        };
    }>;
    remove(id: number): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string;
            logo: string | null;
            updatedAt: Date;
            name: string;
            id: number;
            inboundSupport: boolean;
            outboundSupport: boolean;
        };
    }>;
}
