"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryCustomerSchema = exports.createCustomerSchema = exports.updateCustomerSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.updateCustomerSchema = joi_1.default.object({
    name: joi_1.default.string(),
    phone: joi_1.default.string(),
    address: joi_1.default.string(),
    email: joi_1.default.string(),
});
exports.createCustomerSchema = joi_1.default.object({
    name: joi_1.default.string().required(),
    phone: joi_1.default.string().required(),
    address: joi_1.default.string().required(),
    email: joi_1.default.string().required(),
});
exports.queryCustomerSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    name: joi_1.default.string(),
    phone: joi_1.default.string(),
    address: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
    email: joi_1.default.string(),
    merchantReference: joi_1.default.string(),
});
//# sourceMappingURL=customer.dto.js.map