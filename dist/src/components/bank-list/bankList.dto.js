"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryBankListSchema = exports.createBankListSchema = exports.updateBankListSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.updateBankListSchema = joi_1.default.object({
    name: joi_1.default.string(),
    email: joi_1.default.string(),
    logo: joi_1.default.string(),
    inboundSupport: joi_1.default.boolean(),
    outboundSupport: joi_1.default.boolean(),
});
exports.createBankListSchema = joi_1.default.object({
    name: joi_1.default.string().required(),
    logo: joi_1.default.string(),
    email: joi_1.default.string().required(),
    inboundSupport: joi_1.default.boolean(),
    outboundSupport: joi_1.default.boolean(),
});
exports.queryBankListSchema = joi_1.default.object({
    id: joi_1.default.number(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    name: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
    email: joi_1.default.string(),
    inboundSupport: joi_1.default.boolean(),
    outboundSupport: joi_1.default.boolean(),
});
//# sourceMappingURL=bankList.dto.js.map