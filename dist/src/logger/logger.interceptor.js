"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggerInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let LoggerInterceptor = class LoggerInterceptor {
    logger = new common_1.Logger('HTTP');
    intercept(context, next) {
        const httpContext = context.switchToHttp();
        const request = httpContext.getRequest();
        const reply = httpContext.getResponse();
        const { method, url } = request;
        const start = Date.now();
        return next.handle().pipe((0, rxjs_1.tap)(() => {
            const { statusCode } = reply;
            const duration = Date.now() - start;
            const message = `${method} ${url} ${statusCode} +${duration}ms`;
            if (statusCode >= 500) {
                console.log('🌽');
                this.logger.error(message);
            }
            else if (statusCode >= 400) {
                console.log('🌽 ⛽️');
                this.logger.warn(message);
            }
            else {
                this.logger.log(message, '🚀');
            }
        }));
    }
};
exports.LoggerInterceptor = LoggerInterceptor;
exports.LoggerInterceptor = LoggerInterceptor = __decorate([
    (0, common_1.Injectable)()
], LoggerInterceptor);
//# sourceMappingURL=logger.interceptor.js.map