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
var ActionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActionService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const platform_service_1 = require("../platform/platform.service");
const dbOrTx_1 = require("../shared/dbOrTx");
const extented_types_1 = require("../../utils/extented.types");
const invoice_service_1 = require("../invoices/invoice.service");
const customer_service_1 = require("../customers/customer.service");
let ActionService = ActionService_1 = class ActionService {
    db;
    paginationService;
    invoiceService;
    customerService;
    dbManager;
    platformService;
    baseFields = [
        'reference',
        'content',
        'status',
        'invoiceNarration',
        'merchantReference',
        'createdAt',
        'updatedAt',
    ];
    model = 'invoiceAction';
    logger = new common_1.Logger(ActionService_1.name);
    constructor(db, paginationService, invoiceService, customerService, dbManager, platformService) {
        this.db = db;
        this.paginationService = paginationService;
        this.invoiceService = invoiceService;
        this.customerService = customerService;
        this.dbManager = dbManager;
        this.platformService = platformService;
    }
    async create(createActionDto, merchantReference, options) {
        const platform = await this.platformService.findAll({
            isActive: true,
            merchantReference,
        });
        const dynamicContent = [
            {
                name: 'receipt',
                state: {
                    retries: 0,
                    status: 'pending',
                    response: '',
                },
            },
            ...platform.rows,
        ].map((content) => ({
            name: content.name,
            state: {
                retries: 0,
                status: 'pending',
                response: '',
            },
        }));
        const content = dynamicContent.reduce((content, currentContent) => {
            content[currentContent.name] = currentContent.state;
            return content;
        }, {});
        try {
            const data = {
                reference: (0, ulid_1.ulid)(),
                content: (0, extented_types_1.json)(content),
                merchantReference,
                invoiceNarration: createActionDto.invoiceNarration,
            };
            const action = await this.dbManager
                .dbOrTx(this.db, options?.trx)
                .insertInto(this.model)
                .values(data)
                .returning(this.baseFields)
                .executeTakeFirstOrThrow();
            return action;
        }
        catch (error) {
            throw new common_1.BadRequestException(error?.detail || error?.hint || error);
        }
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.status)
            query = query.where('status', '=', options.status);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, merchantReference) {
        const action = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .executeTakeFirst();
        if (!action)
            throw new common_1.NotFoundException(`action with ${reference} reference not found`);
        return action;
    }
    async update(reference, merchantReference, updateActionDto) {
        const conditions = {};
        if (updateActionDto.status) {
            conditions.status = updateActionDto.status;
        }
        if (updateActionDto.content) {
            const action = (await this.findOne(reference, merchantReference));
            if (updateActionDto.content?.receipt) {
                conditions.content = {
                    ...action.content,
                    receipt: {
                        status: updateActionDto.content.receipt.status,
                        response: updateActionDto.content?.receipt?.response,
                    },
                };
            }
            if (updateActionDto.content?.sms?.status) {
                conditions.content = {
                    ...action.content,
                    sms: {
                        status: updateActionDto.content.sms.status,
                        response: updateActionDto.content?.sms?.response,
                    },
                };
            }
            if (updateActionDto.content?.email?.status) {
                conditions.content = {
                    ...action.content,
                    email: {
                        status: updateActionDto.content.email.status,
                        response: updateActionDto.content?.email?.response,
                    },
                };
            }
            if (updateActionDto.content?.webhook?.status) {
                conditions.content = {
                    ...action.content,
                    webhook: {
                        status: updateActionDto.content.webhook.status,
                        response: updateActionDto.content?.webhook?.response,
                    },
                };
            }
            if (updateActionDto.content?.spreadsheet?.status) {
                conditions.content = {
                    ...action.content,
                    spreadsheet: {
                        status: updateActionDto.content.spreadsheet.status,
                        response: updateActionDto.content?.spreadsheet?.response,
                    },
                };
            }
            if (updateActionDto.content?.whatsapp?.status) {
                conditions.content = {
                    ...action.content,
                    spreadsheet: {
                        status: updateActionDto.content.whatsapp.status,
                        response: updateActionDto.content?.whatsapp?.response,
                    },
                };
            }
        }
        const result = await this.db
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.BadRequestException(`action with ${reference} reference not found`);
        return result;
    }
    async handleRetryReceipt(action, merchantReference) {
        let payload;
        try {
            const invoice = await this.invoiceService.findOne(action.invoiceNarration, {
                merchantReference,
            });
            const customer = await this.customerService.findOne(invoice.customerReference, merchantReference);
            const response = 'success';
            if (response === 'success') {
                payload = {
                    content: {
                        receipt: {
                            status: 'success',
                            response,
                        },
                    },
                };
                await this.update(action.reference, merchantReference, payload);
            }
        }
        catch (error) {
            this.logger.error('something went wrong when sending receipt', error);
            payload = {
                content: {
                    receipt: {
                        status: 'failed',
                        retries: action.content?.receipt?.retries + 1,
                        response: error,
                    },
                },
            };
            await this.update(action.reference, merchantReference, payload);
        }
    }
    async retryAction(reference, merchantReference, updateActionDto) {
        const action = await this.findOne(reference, merchantReference);
        if (updateActionDto.name === 'receipt') {
            await this.handleRetryReceipt(action, merchantReference);
        }
        return action;
    }
};
exports.ActionService = ActionService;
exports.ActionService = ActionService = ActionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        invoice_service_1.InvoiceService,
        customer_service_1.CustomerService,
        dbOrTx_1.DbManager,
        platform_service_1.PlatformService])
], ActionService);
//# sourceMappingURL=action.service.js.map