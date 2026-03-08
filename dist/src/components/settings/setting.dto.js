"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.querySettingSchema = exports.updateSettingSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.updateSettingSchema = joi_1.default.object({
    slogan: joi_1.default.string(),
    description: joi_1.default.string(),
    bankListId: joi_1.default.number(),
    accountNumber: joi_1.default.string(),
    accountName: joi_1.default.string(),
    customerEmail: joi_1.default.boolean(),
    customerName: joi_1.default.boolean(),
    customerPhone: joi_1.default.boolean(),
    customerAddress: joi_1.default.boolean(),
    biometricEnabled: joi_1.default.boolean(),
    termsAndConditions: joi_1.default.string(),
    primaryColor: joi_1.default.string(),
    secondaryColor: joi_1.default.string(),
    instagram: joi_1.default.string(),
    twitter: joi_1.default.string(),
    whatsapp: joi_1.default.string(),
    notification: joi_1.default.array().items(joi_1.default.string().valid('email', 'sms')),
    merchantStatusEnabled: joi_1.default.boolean(),
    merchantStatus: joi_1.default.array().items(joi_1.default.string().valid()).max(4).when('merchantStatusEnabled', {
        is: true,
        then: joi_1.default.required(),
    }),
    location: joi_1.default.string(),
    email: joi_1.default.string()
        .email({ minDomainSegments: 2 })
        .pattern(/@gmail\.com$/)
        .messages({
        'string.pattern.base': 'Email must end with @gmail.com, only supported provider',
    }),
    logo: joi_1.default.binary(),
});
exports.querySettingSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    slogan: joi_1.default.string(),
    description: joi_1.default.string(),
    biometricEnabled: joi_1.default.boolean(),
    location: joi_1.default.string(),
    email: joi_1.default.string().email(),
    logo: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
//# sourceMappingURL=setting.dto.js.map