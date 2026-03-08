"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginationService = void 0;
const common_1 = require("@nestjs/common");
const kysely_1 = require("kysely");
let PaginationService = class PaginationService {
    async paginate(qb, options) {
        let { size = 10, page = 1 } = options;
        size = Number(size);
        page = Number(page);
        qb = qb
            .orderBy(kysely_1.sql.ref('created_at'), 'desc')
            .limit(size + 1)
            .offset((page - 1) * size);
        const rows = await qb.execute();
        const hasNextPage = rows.length > size;
        const hasPrevPage = page > 1;
        if (hasNextPage)
            rows.pop();
        return {
            meta: {
                size,
                page,
                count: rows.length,
                hasNextPage,
                hasPrevPage,
            },
            rows,
        };
    }
};
exports.PaginationService = PaginationService;
exports.PaginationService = PaginationService = __decorate([
    (0, common_1.Injectable)()
], PaginationService);
//# sourceMappingURL=pagination.js.map