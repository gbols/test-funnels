"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryProductSchema = exports.createProductSchema = exports.updateProductSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.updateProductSchema = joi_1.default.object({
    images: joi_1.default.string(),
    name: joi_1.default.string(),
    price: joi_1.default.number(),
    units: joi_1.default.number(),
    categoryReference: joi_1.default.string(),
    currency: joi_1.default.string().valid('NGN'),
    description: joi_1.default.string(),
    type: joi_1.default.string().valid('goods', 'services'),
});
exports.createProductSchema = joi_1.default.object({
    images: joi_1.default.string(),
    categoryReference: joi_1.default.string(),
    name: joi_1.default.string().required(),
    units: joi_1.default.number().when('type', {
        is: 'goods',
        then: joi_1.default.number().required(),
        otherwise: joi_1.default.number().forbidden(),
    }),
    price: joi_1.default.number().required(),
    currency: joi_1.default.string().valid('NGN'),
    description: joi_1.default.string().required(),
    type: joi_1.default.string().valid('goods', 'services').required(),
});
exports.queryProductSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    name: joi_1.default.string(),
    description: joi_1.default.string(),
    type: joi_1.default.string().valid('goods', 'services'),
    categoryReference: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
    currency: joi_1.default.string().valid('NGN'),
    merchantReference: joi_1.default.string(),
    price: joi_1.default.number(),
});
//# sourceMappingURL=product.dto.js.map