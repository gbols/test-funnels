"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryInvoiceSchema = exports.createInvoiceSchema = exports.publicUpdateInvoiceSchema = exports.updateInvoiceSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.updateInvoiceSchema = joi_1.default.object({
    items: joi_1.default.array().items(joi_1.default.object({
        image: joi_1.default.string(),
        units: joi_1.default.number().allow(null),
        categoryReference: joi_1.default.string().allow(null),
        productReference: joi_1.default.string(),
        name: joi_1.default.string(),
        quantity: joi_1.default.number(),
        price: joi_1.default.number(),
    }).required()),
    merchantStatus: joi_1.default.string(),
    description: joi_1.default.string(),
    customerReference: joi_1.default.string(),
});
exports.publicUpdateInvoiceSchema = joi_1.default.object({
    customer: joi_1.default.object({
        name: joi_1.default.string(),
        email: joi_1.default.string(),
        phone: joi_1.default.string(),
        address: joi_1.default.string(),
    }),
});
exports.createInvoiceSchema = joi_1.default.object({
    items: joi_1.default.array()
        .items(joi_1.default.object({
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
    }).required())
        .required()
        .min(1),
    currency: joi_1.default.string().valid('NGN'),
    description: joi_1.default.string(),
    type: joi_1.default.string().valid('single').default('single'),
    customerReference: joi_1.default.string().required(),
});
exports.queryInvoiceSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    description: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
    narration: joi_1.default.string(),
    currency: joi_1.default.string().valid('NGN'),
    merchantReference: joi_1.default.string(),
    walletReference: joi_1.default.string(),
    customerReference: joi_1.default.number(),
    type: joi_1.default.string().valid('single', 'multiple'),
    name: joi_1.default.string(),
    status: joi_1.default.string().valid('pending', 'paid', 'partially_paid'),
});
//# sourceMappingURL=invoice.dto.js.map