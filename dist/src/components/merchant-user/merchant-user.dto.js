"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = exports.forgotPasswordSchema = exports.resendCodeMerchantUserSchema = exports.verifyMerchantUserSchema = exports.queryMerchantUserSchema = exports.createMerchantUserSchema = exports.updateMerchantUserSchema = exports.roles = exports.ResendCodeMerchantUserDto = exports.ChangePasswordDto = exports.ForgotPasswordDto = exports.VerifyMerchantUserDto = exports.CreateMerchantUserUserDto = void 0;
class CreateMerchantUserUserDto {
}
exports.CreateMerchantUserUserDto = CreateMerchantUserUserDto;
const joi_1 = __importDefault(require("joi"));
class VerifyMerchantUserDto {
    token;
    email;
}
exports.VerifyMerchantUserDto = VerifyMerchantUserDto;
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
class ResendCodeMerchantUserDto {
    email;
}
exports.ResendCodeMerchantUserDto = ResendCodeMerchantUserDto;
exports.roles = ['admin', 'supervisor', 'worker'];
exports.updateMerchantUserSchema = joi_1.default.object({
    role: joi_1.default.string().valid(...exports.roles),
    lastName: joi_1.default.string(),
    firstName: joi_1.default.string(),
    phone: joi_1.default.string(),
});
exports.createMerchantUserSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    role: joi_1.default.string()
        .valid(...exports.roles)
        .required(),
    phone: joi_1.default.string()
        .length(14)
        .pattern(/^\+234\d{10}$/)
        .required(),
    password: joi_1.default.string(),
    firstName: joi_1.default.string().required(),
    lastName: joi_1.default.string().required(),
});
exports.queryMerchantUserSchema = joi_1.default.object({
    reference: joi_1.default.string(),
    page: joi_1.default.number(),
    size: joi_1.default.number(),
    lastName: joi_1.default.string(),
    firstName: joi_1.default.string(),
    email: joi_1.default.string().email(),
    phone: joi_1.default.string(),
    to: joi_1.default.date(),
    from: joi_1.default.date(),
});
exports.verifyMerchantUserSchema = joi_1.default.object({
    token: joi_1.default.string().length(6).required(),
    email: joi_1.default.string().email().required(),
});
exports.resendCodeMerchantUserSchema = joi_1.default.object({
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
//# sourceMappingURL=merchant-user.dto.js.map