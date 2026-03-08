import { Merchant } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreateMerchantDto, SelectableMerchant, UpdateableMerchant, QueryableMerchant, SelectableMerchantSetting } from './merchant.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
import { ConfigService } from '@nestjs/config';
import { Options } from 'src/types/options.types';
import { DbManager } from '../shared/dbOrTx';
export declare class MerchantsService {
    private readonly db;
    private readonly paginationService;
    private readonly configService;
    private readonly dbManager;
    baseFields: (keyof Merchant)[];
    readonly model = "merchant";
    constructor(db: KyselyDB, paginationService: PaginationService, configService: ConfigService, dbManager: DbManager);
    create(createMerchantDto: CreateMerchantDto, options?: Options): Promise<SelectableMerchant>;
    findAll(options: QueryableMerchant): Promise<PaginationResult<SelectableMerchant>>;
    findOne(reference: string, publicKey?: string): Promise<SelectableMerchantSetting>;
    update(reference: string, updateMerchantDto: UpdateableMerchant, options?: Options): Promise<SelectableMerchant>;
    remove(reference: string): Promise<SelectableMerchant>;
}
