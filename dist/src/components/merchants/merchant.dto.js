"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = exports.forgotPasswordSchema = exports.resendCodeMerchantSchema = exports.verifyMerchantSchema = exports.queryMerchantSchema = exports.createMerchantSchema = exports.updateMerchantSchema = exports.ResendCodeMerchantDto = exports.ChangePasswordDto = exports.ForgotPasswordDto = exports.VerifyMerchantDto = void 0;
const joi_1 = __importDefault(require("joi"));
class VerifyMerchantDto {
    token;
    email;
}
exports.VerifyMerchantDto = VerifyMerchantDto;
class ForgotPasswordDto {
    token;
    email;
    password;
}
exports.ForgotPasswordDto = ForgotPasswordDto;
class ChangePasswordDto {
    currentPassword;
    newPassword;
    email;
}
exports.ChangePasswordDto = ChangePasswordDto;
class ResendCodeMerchantDto {
    email;
}
exports.ResendCodeMerchantDto = ResendCodeMerchantDto;
exports.updateMerchantSchema = joi_1.default.object({
    lastName: joi_1.default.string(),
    firstName: joi_1.default.string(),
    businessName: joi_1.default.string(),
    businessRegistrationNumber: joi_1.default.string(),
    phone: joi_1.default.string(),
});
exports.createMerchantSchema = joi_1.default.object({
    prefix: joi_1.default.string().required().max(10),
    email: joi_1.default.string().email().required(),
    tin: joi_1.default.string(),
    phone: joi_1.default.string()
        .length(14)
        .pattern(/^\+234\d{10}$/)
        .required(),
    password: joi_1.default.string().required(),
    firstName: joi_1.default.string().required(),
    businessName: joi_1.default.string().required(),
    businessType: joi_1.default.string().valid('hotel', 'commerce', 'basic').required(),
    businessRegistrationNumber: joi_1.default.string(),
    lastName: joi_1.default.string().required(),
    referralCode: joi_1.default.string(),
    nin: joi_1.default.string().required(),
    termsAndConditions: joi_1.default.boolean().allow(true).required(),
});
exports.queryMerchantSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    businessType: joi_1.default.string().valid('hotel', 'commerce', 'basic'),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    prefix: joi_1.default.string(),
    businessName: joi_1.default.string(),
    businessRegistrationNumber: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
exports.verifyMerchantSchema = joi_1.default.object({
    token: joi_1.default.string().length(6).required(),
    email: joi_1.default.string().email().required(),
});
exports.resendCodeMerchantSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
});
exports.forgotPasswordSchema = joi_1.default.object({
    token: joi_1.default.string().length(6).required(),
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().required(),
});
exports.changePasswordSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    currentPassword: joi_1.default.string().required(),
    newPassword: joi_1.default.string().required(),
});
//# sourceMappingURL=merchant.dto.js.map