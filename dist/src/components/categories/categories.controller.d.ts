import { HttpStatus } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, QueryableCategory } from './category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(createCategoryDto: CreateCategoryDto, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string | null;
        };
    }>;
    findOne(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string | null;
        };
    }>;
    findAll(query: QueryableCategory, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string | null;
        }>;
    }>;
    update(reference: string, updateCategoryDto: CreateCategoryDto, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string | null;
        };
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string | null;
        };
    }>;
}
