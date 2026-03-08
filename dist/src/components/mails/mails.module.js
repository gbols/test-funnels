"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var MailsModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailsModule = void 0;
const common_1 = require("@nestjs/common");
const mails_service_1 = require("./mails.service");
let MailsModule = MailsModule_1 = class MailsModule {
    static registerAsync(options) {
        const module = {
            module: MailsModule_1,
            imports: options.imports || [],
            exports: [mails_service_1.MailsService],
            providers: [
                {
                    provide: 'MAILS_CONFIG_OPTIONS',
                    useFactory: options.useFactory,
                    inject: options.inject || [],
                },
                mails_service_1.MailsService,
            ],
        };
        return module;
    }
};
exports.MailsModule = MailsModule;
exports.MailsModule = MailsModule = MailsModule_1 = __decorate([
    (0, common_1.Module)({})
], MailsModule);
//# sourceMappingURL=mails.module.js.map