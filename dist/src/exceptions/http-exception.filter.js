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
var CatchAllFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatchAllFilter = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const postgresErrorCode_enum_1 = require("./postgresErrorCode.enum");
let CatchAllFilter = CatchAllFilter_1 = class CatchAllFilter {
    httpAdapterHost;
    logger = new common_1.Logger(CatchAllFilter_1.name);
    constructor(httpAdapterHost) {
        this.httpAdapterHost = httpAdapterHost;
    }
    catch(exception, host) {
        const { httpAdapter } = this.httpAdapterHost;
        const ctx = host.switchToHttp();
        const reply = ctx.getResponse();
        let httpStatus = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let responseBody = {};
        if (exception instanceof common_1.HttpException) {
            httpStatus = exception.getStatus();
            responseBody.message = exception.message;
            responseBody.statusCode = httpStatus;
        }
        else if (exception?.code === postgresErrorCode_enum_1.PostgresErrorCode.UniqueViolation ||
            exception?.code === postgresErrorCode_enum_1.PostgresErrorCode.ForeignKeyViolation ||
            exception?.code === postgresErrorCode_enum_1.PostgresErrorCode.NotNullViolation ||
            exception?.code === postgresErrorCode_enum_1.PostgresErrorCode.CheckViolation) {
            httpStatus = common_1.HttpStatus.BAD_REQUEST;
            responseBody = {
                message: exception.detail,
                statusCode: common_1.HttpStatus.BAD_REQUEST,
            };
        }
        else {
            responseBody = {
                message: 'Internal server error',
                statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            };
            this.logger.log('something went wrong', exception);
        }
        httpAdapter.reply(reply, responseBody, httpStatus);
    }
};
exports.CatchAllFilter = CatchAllFilter;
exports.CatchAllFilter = CatchAllFilter = CatchAllFilter_1 = __decorate([
    (0, common_1.Catch)(),
    __metadata("design:paramtypes", [core_1.HttpAdapterHost])
], CatchAllFilter);
//# sourceMappingURL=http-exception.filter.js.map