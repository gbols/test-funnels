"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsController = void 0;
const common_1 = require("@nestjs/common");
const settings_service_1 = require("./settings.service");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const setting_dto_1 = require("./setting.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let SettingsController = class SettingsController {
    settingsService;
    constructor(settingsService) {
        this.settingsService = settingsService;
    }
    async findOne(merchantReference) {
        const data = await this.settingsService.findOne(merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'setting successfully retrieved',
            data,
        };
    }
    async update(merchantReference, updateSettingDto) {
        if (updateSettingDto.logo) {
            updateSettingDto.logo = '';
        }
        const data = await this.settingsService.update(merchantReference, updateSettingDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'Setting successfully updated',
            data,
        };
    }
};
exports.SettingsController = SettingsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(setting_dto_1.updateSettingSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "update", null);
exports.SettingsController = SettingsController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('settings'),
    __metadata("design:paramtypes", [settings_service_1.SettingsService])
], SettingsController);
//# sourceMappingURL=settings.controller.js.map