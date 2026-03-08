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
exports.NotificationsController = void 0;
const common_1 = require("@nestjs/common");
const notifications_service_1 = require("./notifications.service");
const notification_dto_1 = require("./notification.dto");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let NotificationsController = class NotificationsController {
    notificationsService;
    constructor(notificationsService) {
        this.notificationsService = notificationsService;
    }
    async findAll(merchantReference, query) {
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'notifications successfully retrieved',
            data: await this.notificationsService.findAll({ ...query, merchantReference }),
        };
    }
    async markAsRead(merchantReference, markAsReadNotificationDto) {
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'notifications successfully retrieved',
            data: await this.notificationsService.markAsRead(markAsReadNotificationDto, merchantReference),
        };
    }
    findOne(reference, merchantReference) {
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'notification successfully retrieved',
            data: this.notificationsService.findOne(reference, merchantReference),
        };
    }
    remove(reference, merchantReference) {
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'notification successfully deleted',
            data: this.notificationsService.remove(reference, merchantReference),
        };
    }
};
exports.NotificationsController = NotificationsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(notification_dto_1.queryNotificationSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(notification_dto_1.markAsReadNotificationSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "markAsRead", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "remove", null);
exports.NotificationsController = NotificationsController = __decorate([
    (0, common_1.Controller)('notifications'),
    __metadata("design:paramtypes", [notifications_service_1.NotificationsService])
], NotificationsController);
//# sourceMappingURL=notifications.controller.js.map