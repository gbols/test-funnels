import { PipeTransform } from '@nestjs/common';
import { ObjectSchema } from 'joi';
export declare class ValidationPipe<T> implements PipeTransform<T> {
    private readonly schema;
    constructor(schema: ObjectSchema<T>);
    transform(value: T): T;
}
