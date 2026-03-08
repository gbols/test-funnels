"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const kysely_1 = require("kysely");
const kysely_ctl_1 = require("kysely-ctl");
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
dotenv_1.default.config();
const certB64 = process.env.DATABASE_CA_B64;
const certPath = '/tmp/ca.pem';
if (certB64) {
    fs_1.default.writeFileSync(certPath, Buffer.from(certB64, 'base64'));
    const existingUrl = process.env.DATABASE_URL;
    const separator = existingUrl?.includes('?') ? '&' : '?';
    process.env.DATABASE_URL = `${existingUrl}${separator}sslmode=verify-ca&sslrootcert=${certPath}`;
}
const config = (0, kysely_ctl_1.defineConfig)({
    dialect: {
        createAdapter() {
            return new kysely_1.PostgresAdapter();
        },
        createDriver() {
            return new kysely_1.PostgresDriver({
                pool: new pg_1.Pool({
                    connectionString: process.env.DATABASE_URL,
                }),
            });
        },
        createIntrospector(db) {
            return new kysely_1.PostgresIntrospector(db);
        },
        createQueryCompiler() {
            return new kysely_1.PostgresQueryCompiler();
        },
    },
    migrations: {
        migrationFolder: './migrations',
    },
    seeds: {
        seedFolder: './seeds',
    },
});
exports.default = config;
module.exports = config;
//# sourceMappingURL=kysely.config.js.map