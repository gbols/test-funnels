"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedModule = void 0;
const common_1 = require("@nestjs/common");
const pagination_1 = require("./pagination");
const dbOrTx_1 = require("./dbOrTx");
const mails_module_1 = require("../mails/mails.module");
const config_1 = require("@nestjs/config");
let SharedModule = class SharedModule {
};
exports.SharedModule = SharedModule;
exports.SharedModule = SharedModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            mails_module_1.MailsModule.registerAsync({
                useFactory: (configService) => ({
                    postmarkApiKey: configService.get('POSTMARK_API_KEY'),
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        providers: [pagination_1.PaginationService, dbOrTx_1.DbManager],
        exports: [pagination_1.PaginationService, dbOrTx_1.DbManager, mails_module_1.MailsModule],
    })
], SharedModule);
//# sourceMappingURL=shared.module.js.map