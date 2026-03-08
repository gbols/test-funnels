import { HttpStatus } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { UpdateableCustomer, QueryableCustomer, CreateCustomerDto } from './customer.dto';
import { SelectableMerchantUserSetting } from '../merchant-user/merchant-user.dto';
export declare class CustomerController {
    private readonly CustomerService;
    constructor(CustomerService: CustomerService);
    create(createCustomerDto: CreateCustomerDto, merchantUser: SelectableMerchantUserSetting): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            phone: string | null;
            name: string | null;
            address: string | null;
            consent: boolean;
            isDeleted: Date | null;
        };
    }>;
    findAll(query: QueryableCustomer, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            email: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            phone: string | null;
            name: string | null;
            address: string | null;
            consent: boolean;
            isDeleted: Date | null;
        }>;
    }>;
    findOne(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            phone: string | null;
            name: string | null;
            address: string | null;
            consent: boolean;
            isDeleted: Date | null;
        };
    }>;
    update(reference: string, merchantReference: string, updateCustomerDto: UpdateableCustomer): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            phone: string | null;
            name: string | null;
            address: string | null;
            consent: boolean;
            isDeleted: Date | null;
        };
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            phone: string | null;
            name: string | null;
            address: string | null;
            consent: boolean;
            isDeleted: Date | null;
        };
    }>;
}
