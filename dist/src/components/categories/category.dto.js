"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryCategorySchema = exports.createCategorySchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createCategorySchema = joi_1.default.object({
    name: joi_1.default.string(),
});
exports.queryCategorySchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    name: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
    withProductCount: joi_1.default.boolean(),
});
//# sourceMappingURL=category.dto.js.map