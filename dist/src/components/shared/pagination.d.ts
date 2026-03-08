import { SelectQueryBuilder } from 'kysely';
export type PaginationMeta = {
    size: number;
    page: number;
    count: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
};
export type PaginationResult<T> = {
    meta: PaginationMeta;
    rows: T[];
};
export declare class PaginationService {
    paginate<O, DB, TB extends keyof DB>(qb: SelectQueryBuilder<DB, TB, O>, options: {
        size?: number;
        page?: number;
    }): Promise<PaginationResult<O>>;
}
