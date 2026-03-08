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
exports.TemplatesController = void 0;
const common_1 = require("@nestjs/common");
const templates_service_1 = require("./templates.service");
const template_dto_1 = require("./template.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
const public_guard_1 = require("../common/public.guard");
let TemplatesController = class TemplatesController {
    templatesService;
    constructor(templatesService) {
        this.templatesService = templatesService;
    }
    async create(createTemplateDto, merchantUser) {
        const data = await this.templatesService.create(createTemplateDto, merchantUser);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'template successfully created',
            data,
        };
    }
    async findAll(query, merchantReference) {
        const data = await this.templatesService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'templates successfully retrieved',
            data,
        };
    }
    async findOne(reference, merchantReference) {
        const data = await this.templatesService.findOne(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'template successfully retrieved',
            data,
        };
    }
    async findOnePublic(reference) {
        const data = await this.templatesService.findOnePublic(reference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'template successfully retrieved',
            data,
        };
    }
    async publicUpdate(reference, updateTemplateDto, request) {
        const publicKey = request.headers['public-key'];
        const data = await this.templatesService.publicUpdate(reference, updateTemplateDto, publicKey);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'invoice successfully created',
            data,
        };
    }
    async update(reference, merchantReference, updateTemplateDto) {
        const data = await this.templatesService.update(reference, merchantReference, updateTemplateDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'template successfully updated',
            data,
        };
    }
    async remove(reference, merchantReference) {
        const data = await this.templatesService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'template successfully deleted',
            data,
        };
    }
};
exports.TemplatesController = TemplatesController;
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(template_dto_1.createTemplateSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "create", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(template_dto_1.queryTemplateSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "findAll", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('public/:reference'),
    __param(0, (0, common_1.Param)('reference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "findOnePublic", null);
__decorate([
    (0, common_1.UseGuards)(public_guard_1.PublicGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)('public/:reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(template_dto_1.publicUpdateTemplateSchema))),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "publicUpdate", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TemplatesController.prototype, "remove", null);
exports.TemplatesController = TemplatesController = __decorate([
    (0, common_1.Controller)('templates'),
    __metadata("design:paramtypes", [templates_service_1.TemplateService])
], TemplatesController);
//# sourceMappingURL=templates.controller.js.map