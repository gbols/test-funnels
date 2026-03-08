"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryPlatformSchema = exports.updatePlatformSchema = exports.createPlatformSchema = void 0;
const joi_1 = __importDefault(require("joi"));
const numberRegex = joi_1.default.string()
    .length(14)
    .pattern(/^\+234\d{10}$/)
    .required();
exports.createPlatformSchema = joi_1.default.object({
    setting: joi_1.default.required().when('name', [
        {
            is: 'whatsapp',
            then: joi_1.default.object({
                phoneNumbers: joi_1.default.array().items(numberRegex).required(),
            }),
        },
        {
            is: 'sms',
            then: joi_1.default.object({
                phoneNumbers: joi_1.default.array().items(numberRegex).required(),
            }),
        },
        {
            is: 'email',
            then: joi_1.default.object({
                emails: joi_1.default.array().items(joi_1.default.string()).required(),
            }),
        },
        {
            is: 'webhook',
            then: joi_1.default.object({
                url: joi_1.default.string().uri().required(),
                authKey: joi_1.default.string(),
                authValue: joi_1.default.string(),
            }),
        },
        {
            is: 'spreadsheet',
            then: joi_1.default.object({
                url: joi_1.default.string().uri().required(),
                authKey: joi_1.default.string(),
                authValue: joi_1.default.string(),
            }),
        },
    ]),
    name: joi_1.default.string().valid('whatsapp', 'email', 'sms', 'webhook', 'spreadsheet').required(),
    isActive: joi_1.default.boolean(),
});
exports.updatePlatformSchema = joi_1.default.object({
    setting: joi_1.default.when('name', [
        {
            is: 'whatsapp',
            then: joi_1.default.object({
                phoneNumbers: joi_1.default.array().items(numberRegex).required(),
            }),
        },
        {
            is: 'sms',
            then: joi_1.default.object({
                phoneNumbers: joi_1.default.array().items(numberRegex).required(),
            }),
        },
        {
            is: 'email',
            then: joi_1.default.object({
                emails: joi_1.default.array().items(joi_1.default.string()).required(),
            }),
        },
        {
            is: 'webhook',
            then: joi_1.default.object({
                url: joi_1.default.string().uri().required(),
                authKey: joi_1.default.string(),
                authValue: joi_1.default.string(),
            }),
        },
        {
            is: 'spreadsheet',
            then: joi_1.default.object({
                url: joi_1.default.string().uri().required(),
                authKey: joi_1.default.string(),
                authValue: joi_1.default.string(),
            }),
        },
    ]),
    isActive: joi_1.default.boolean(),
});
exports.queryPlatformSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    name: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
//# sourceMappingURL=platform.dto.js.map