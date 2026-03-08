"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fundWalletSchema = exports.queryWalletSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.queryWalletSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    currency: joi_1.default.string().valid('NGN'),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
exports.fundWalletSchema = joi_1.default.object({
    totalAmount: joi_1.default.number().positive().required(),
});
//# sourceMappingURL=wallet.dto.js.map