import { Category } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreateCategoryDto, QueryableCategory, UpdateableCategory, SelectableCategory } from './category.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
import { DbManager } from '../shared/dbOrTx';
import { Options } from 'src/types/options.types';
export declare class CategoriesService {
    private db;
    private readonly paginationService;
    private readonly dbManager;
    baseFields: (keyof Category)[];
    readonly model = "category";
    constructor(db: KyselyDB, paginationService: PaginationService, dbManager: DbManager);
    create(createCategoryDto: CreateCategoryDto, options?: Options): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        name: string | null;
    }>;
    findAll(options: QueryableCategory): Promise<PaginationResult<SelectableCategory>>;
    findOne(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        name: string | null;
    }>;
    update(reference: string, merchantReference: string, updateCategoryDto: UpdateableCategory): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        name: string | null;
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        name: string | null;
    }>;
}
