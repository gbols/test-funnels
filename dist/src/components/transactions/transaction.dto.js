"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransactionSchema = exports.updateTransactionSchema = exports.queryTransactionSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.queryTransactionSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    action: joi_1.default.string().valid('credit', 'debit'),
    amount: joi_1.default.number(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
    currency: joi_1.default.string().valid('NGN'),
    merchantReference: joi_1.default.string(),
    status: joi_1.default.string(),
    resolution: joi_1.default.string(),
    invoiceNarration: joi_1.default.string(),
    customerReference: joi_1.default.string(),
});
exports.updateTransactionSchema = joi_1.default.object({
    invoiceNarration: joi_1.default.string(),
});
exports.createTransactionSchema = joi_1.default.object({
    amount: joi_1.default.number(),
    currency: joi_1.default.string().valid('NGN'),
    invoiceNarration: joi_1.default.string(),
});
//# sourceMappingURL=transaction.dto.js.map