"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const common_1 = require("@nestjs/common");
const database_database_module_definition_1 = require("./database.database.module-definition");
const kysely_1 = require("kysely");
const pg_1 = require("pg");
const database_1 = require("./database");
const config_1 = require("@nestjs/config");
let DatabaseModule = class DatabaseModule extends database_database_module_definition_1.ConfigurableDatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        exports: [database_1.KyselyDB],
        providers: [
            {
                inject: [database_database_module_definition_1.DATABASE_OPTIONS, config_1.ConfigService],
                provide: database_1.KyselyDB,
                useFactory: (options, configService) => {
                    const logger = new common_1.Logger(DatabaseModule.name);
                    return new database_1.KyselyDB({
                        dialect: new kysely_1.PostgresDialect({
                            pool: new pg_1.Pool({
                                connectionString: options.connectionString,
                            }),
                        }),
                        plugins: [new kysely_1.CamelCasePlugin()],
                        log: (event) => {
                            if (event.level === 'error') {
                                console.error('❌ SQL ERROR:', event.error);
                            }
                            const environment = configService.get('NODE_ENV');
                            if (environment !== 'development')
                                return;
                            logger.log('Query executed : ', {
                                durationMs: event.queryDurationMillis,
                                sql: event.query.sql,
                                params: event.query.parameters,
                            });
                        },
                    });
                },
            },
        ],
    })
], DatabaseModule);
//# sourceMappingURL=database.module.js.map