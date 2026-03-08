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
exports.ActionController = void 0;
const common_1 = require("@nestjs/common");
const action_service_1 = require("./action.service");
const action_dto_1 = require("./action.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let ActionController = class ActionController {
    actionService;
    constructor(actionService) {
        this.actionService = actionService;
    }
    async findAll(query) {
        const data = await this.actionService.findAll(query);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'actions successfully retrieved',
            data,
        };
    }
    async findOne(reference, merchantReference) {
        const data = await this.actionService.findOne(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'action successfully retrieved',
            data,
        };
    }
    update(reference, merchantReference, updateActionDto) {
        return this.actionService.retryAction(reference, merchantReference, updateActionDto);
    }
};
exports.ActionController = ActionController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(action_dto_1.queryActionSchema)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ActionController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ActionController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(2, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(action_dto_1.updateActionSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], ActionController.prototype, "update", null);
exports.ActionController = ActionController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('actions'),
    __metadata("design:paramtypes", [action_service_1.ActionService])
], ActionController);
//# sourceMappingURL=action.controller.js.map