"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppConfig = void 0;
const joi_1 = __importDefault(require("joi"));
exports.AppConfig = {
    DATABASE_URL: joi_1.default.string().required(),
    NODE_ENV: joi_1.default.string().required(),
    PORT: joi_1.default.number().optional(),
    BASE_URL: joi_1.default.string().optional(),
    GLOBAL_REFERRAL_AMOUNT: joi_1.default.number().required(),
    GLOBAL_REFERRAL_CODE: joi_1.default.string().required(),
    JWT_ACCESS_TOKEN_SECRET: joi_1.default.string().required(),
    JWT_REFRESH_TOKEN_SECRET: joi_1.default.string().required(),
};
//# sourceMappingURL=app.config.js.map