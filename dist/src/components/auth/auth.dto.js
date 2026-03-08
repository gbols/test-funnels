"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginDto = exports.loginSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.loginSchema = joi_1.default.object({
    password: joi_1.default.string().required(),
    email: joi_1.default.string().required(),
});
class loginDto {
    email;
    password;
}
exports.loginDto = loginDto;
//# sourceMappingURL=auth.dto.js.map