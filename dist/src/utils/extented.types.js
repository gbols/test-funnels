"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.json = json;
const kysely_1 = require("kysely");
function json(value) {
    return (0, kysely_1.sql) `CAST(${JSON.stringify(value)} AS JSONB)`;
}
//# sourceMappingURL=extented.types.js.map