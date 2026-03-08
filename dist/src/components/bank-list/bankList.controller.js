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
exports.BankListController = void 0;
const common_1 = require("@nestjs/common");
const bankList_service_1 = require("./bankList.service");
const bankList_dto_1 = require("./bankList.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const validation_pipe_1 = require("../../pipes/validation.pipe");
let BankListController = class BankListController {
    BankListService;
    constructor(BankListService) {
        this.BankListService = BankListService;
    }
    async create(createBankListDto) {
        const data = await this.BankListService.create(createBankListDto);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'bankList successfully created',
            data,
        };
    }
    async findAll(query) {
        const data = await this.BankListService.findAll(query);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'bankLists successfully retrieved',
            data,
        };
    }
    async findOne(id) {
        const data = await this.BankListService.findOne(+id);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'bankList successfully retrieved',
            data,
        };
    }
    async update(id, updateBankListDto) {
        const data = await this.BankListService.update(id, updateBankListDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'bankList successfully updated',
            data,
        };
    }
    async remove(id) {
        const data = await this.BankListService.remove(id);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'bankList successfully deleted',
            data,
        };
    }
};
exports.BankListController = BankListController;
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(bankList_dto_1.createBankListSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankListController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(bankList_dto_1.queryBankListSchema)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankListController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BankListController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(bankList_dto_1.updateBankListSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], BankListController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BankListController.prototype, "remove", null);
exports.BankListController = BankListController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('bank-lists'),
    __metadata("design:paramtypes", [bankList_service_1.BankListService])
], BankListController);
//# sourceMappingURL=bankList.controller.js.map