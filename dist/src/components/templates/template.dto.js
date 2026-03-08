"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicUpdateTemplateSchema = exports.queryTemplateSchema = exports.updateTemplateSchema = exports.createTemplateSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createTemplateSchema = joi_1.default.object({
    currency: joi_1.default.string().valid('NGN'),
    description: joi_1.default.string().required(),
    name: joi_1.default.string().when('type', {
        is: 'recurring',
        then: joi_1.default.forbidden(),
        otherwise: joi_1.default.string().required(),
    }),
    customerReference: joi_1.default.string().when('type', {
        is: 'multiple',
        then: joi_1.default.forbidden(),
        otherwise: joi_1.default.string().required(),
    }),
    interval: joi_1.default.string().valid('daily', 'weekly', 'monthly').when('type', {
        is: 'multiple',
        then: joi_1.default.forbidden(),
        otherwise: joi_1.default.string().required(),
    }),
    unit: joi_1.default.number().when('interval', [
        {
            is: 'weekly',
            then: joi_1.default.number().min(0).max(6).required(),
        },
        {
            is: 'monthly',
            then: joi_1.default.number().min(1).max(28).required(),
        },
        {
            is: 'daily',
            then: joi_1.default.optional(),
        },
    ]),
    type: joi_1.default.string().valid('recurring', 'multiple'),
    items: joi_1.default.array().items(joi_1.default.object({
        image: joi_1.default.string(),
        type: joi_1.default.string().valid('goods', 'services'),
        productReference: joi_1.default.string().required(),
        units: joi_1.default.number().when('type', {
            is: 'goods',
            then: joi_1.default.number().required().greater(joi_1.default.ref('quantity')).messages({
                'number.less': '"units" must be less than less than available "quantity"',
            }),
            otherwise: joi_1.default.optional(),
        }),
        categoryReference: joi_1.default.string().allow(null),
        name: joi_1.default.string().required(),
        quantity: joi_1.default.required(),
        price: joi_1.default.number().required(),
    }).required()),
});
exports.updateTemplateSchema = joi_1.default.object({
    currency: joi_1.default.string().valid('NGN'),
    description: joi_1.default.string(),
    customerReference: joi_1.default.string().when('type', {
        is: 'multiple',
        then: joi_1.default.forbidden(),
        otherwise: joi_1.default.string(),
    }),
    interval: joi_1.default.string().valid('daily', 'weekly', 'monthly').when('type', {
        is: 'multiple',
        then: joi_1.default.forbidden(),
        otherwise: joi_1.default.string(),
    }),
    unit: joi_1.default.number().when('interval', [
        {
            is: 'weekly',
            then: joi_1.default.number().min(0).max(6),
        },
        {
            is: 'monthly',
            then: joi_1.default.number().min(1).max(28),
        },
        {
            is: 'daily',
            then: joi_1.default.optional(),
        },
    ]),
    type: joi_1.default.string().valid('recurring', 'multiple'),
    items: joi_1.default.array().items(joi_1.default.object({
        image: joi_1.default.string(),
        type: joi_1.default.string().valid('goods', 'services'),
        productReference: joi_1.default.string().required(),
        units: joi_1.default.number().when('type', {
            is: 'goods',
            then: joi_1.default.number().required().greater(joi_1.default.ref('quantity')).messages({
                'number.less': '"units" must be less than less than available "quantity"',
            }),
            otherwise: joi_1.default.optional(),
        }),
        categoryReference: joi_1.default.string().allow(null),
        name: joi_1.default.string().required(),
        quantity: joi_1.default.required(),
        price: joi_1.default.number().required(),
    })),
});
exports.queryTemplateSchema = joi_1.default.object({
    type: joi_1.default.string().valid('recurring', 'multiple'),
    interval: joi_1.default.string().valid('daily', 'weekly', 'monthly'),
    merchantReference: joi_1.default.string(),
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
exports.publicUpdateTemplateSchema = joi_1.default.object({
    name: joi_1.default.string(),
    email: joi_1.default.string(),
    phone: joi_1.default.string(),
    address: joi_1.default.string(),
});
//# sourceMappingURL=template.dto.js.map