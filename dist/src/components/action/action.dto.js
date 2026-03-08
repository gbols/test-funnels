"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateActionSchema = exports.queryActionSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.queryActionSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    invoiceNarration: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
exports.updateActionSchema = joi_1.default.object({
    name: joi_1.default.string()
        .valid('receipt', 'webhook', 'spreadsheet', 'email', 'sms', 'whatsapp')
        .required(),
});
//# sourceMappingURL=action.dto.js.map