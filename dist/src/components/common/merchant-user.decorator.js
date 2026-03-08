"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MerchantUser = void 0;
const common_1 = require("@nestjs/common");
exports.MerchantUser = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const merchantUser = request.user;
    return data ? merchantUser?.[data] : merchantUser;
});
//# sourceMappingURL=merchant-user.decorator.js.map