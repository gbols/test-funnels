"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markAsReadNotificationSchema = exports.queryNotificationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.queryNotificationSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    event: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
exports.markAsReadNotificationSchema = joi_1.default.object({
    references: joi_1.default.array().items(joi_1.default.string()),
});
//# sourceMappingURL=notification.dto.js.map