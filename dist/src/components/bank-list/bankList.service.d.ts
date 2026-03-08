import { BankList } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreateBankListDto, QueryableBankList, UpdateableBankList, SelectableBankList } from './bankList.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
export declare class BankListService {
    private db;
    private readonly paginationService;
    baseFields: (keyof BankList)[];
    readonly model = "bankList";
    constructor(db: KyselyDB, paginationService: PaginationService);
    create(createBankListDto: CreateBankListDto): Promise<{
        createdAt: Date;
        email: string;
        logo: string | null;
        updatedAt: Date;
        name: string;
        id: number;
        inboundSupport: boolean;
        outboundSupport: boolean;
    }>;
    findAll(options: QueryableBankList): Promise<PaginationResult<SelectableBankList>>;
    findOne(id: number): Promise<{
        createdAt: Date;
        email: string;
        logo: string | null;
        updatedAt: Date;
        name: string;
        id: number;
        inboundSupport: boolean;
        outboundSupport: boolean;
    }>;
    update(id: number, updateBankListDto: UpdateableBankList): Promise<{
        createdAt: Date;
        email: string;
        logo: string | null;
        updatedAt: Date;
        name: string;
        id: number;
        inboundSupport: boolean;
        outboundSupport: boolean;
    }>;
    remove(id: number): Promise<{
        createdAt: Date;
        email: string;
        logo: string | null;
        updatedAt: Date;
        name: string;
        id: number;
        inboundSupport: boolean;
        outboundSupport: boolean;
    }>;
}
