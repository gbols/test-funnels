import { HttpStatus } from '@nestjs/common';
import { ProductService } from './product.service';
import { UpdateableProduct, QueryableProduct, CreateProductDto } from './product.dto';
import { SelectableMerchantUserSetting } from '../merchant-user/merchant-user.dto';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    create(createProductDto: CreateProductDto, merchantUser: SelectableMerchantUserSetting): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string;
            currency: "NGN";
            type: "goods" | "services";
            units: number | null;
            categoryReference: string | null;
            price: string;
            images: string[] | null;
        };
    }>;
    findAll(query: QueryableProduct, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            description: string;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string;
            currency: "NGN";
            type: "goods" | "services";
            units: number | null;
            categoryReference: string | null;
            price: string;
            images: string[] | null;
        }>;
    }>;
    findOne(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string;
            currency: "NGN";
            type: "goods" | "services";
            units: number | null;
            categoryReference: string | null;
            price: string;
            images: string[] | null;
        };
    }>;
    update(reference: string, merchantReference: string, updateProductDto: UpdateableProduct): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string;
            currency: "NGN";
            type: "goods" | "services";
            units: number | null;
            categoryReference: string | null;
            price: string;
            images: string[] | null;
        };
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            name: string;
            currency: "NGN";
            type: "goods" | "services";
            units: number | null;
            categoryReference: string | null;
            price: string;
            images: string[] | null;
        }[];
    }>;
}
