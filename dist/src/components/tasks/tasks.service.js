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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var TasksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const email_providers_service_1 = require("../email-providers/email-providers.service");
const googleapis_1 = require("googleapis");
const database_1 = require("../../database/database");
const transactions_service_1 = require("../transactions/transactions.service");
const invoice_service_1 = require("../invoices/invoice.service");
const action_service_1 = require("../action/action.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const tasks_events_1 = require("./tasks.events");
const kysely_1 = require("kysely");
const dayjs_1 = __importDefault(require("dayjs"));
const wallet_service_1 = require("../wallet/wallet.service");
const threeDaysAgo = (0, dayjs_1.default)().subtract(3, 'days').toDate();
let TasksService = TasksService_1 = class TasksService {
    emailProviderService;
    transactionsService;
    invoiceService;
    actionService;
    eventEmitter;
    db;
    walletService;
    logger = new common_1.Logger(TasksService_1.name);
    globalPrefix = 'Funnels_';
    constructor(emailProviderService, transactionsService, invoiceService, actionService, eventEmitter, db, walletService) {
        this.emailProviderService = emailProviderService;
        this.transactionsService = transactionsService;
        this.invoiceService = invoiceService;
        this.actionService = actionService;
        this.eventEmitter = eventEmitter;
        this.db = db;
        this.walletService = walletService;
    }
    onModuleInit() {
        this.logger.log('Starting job processors... 🌽🌽🌽🌽');
    }
    async handleActions(page = 1) {
        try {
            this.logger.log('handling actions');
            const invoiceAction = await this.actionService.findAll({
                status: 'pending',
                page,
                size: 500,
            });
            if (!invoiceAction.rows.length)
                return;
            for (const action of invoiceAction.rows) {
                const content = action.content;
                let status = 'completed';
                if (content?.receipt?.status !== 'success' && content?.receipt?.retries < 3) {
                    status = 'pending';
                    void this.handleReceiptActions(action);
                }
                if (content?.email?.status !== 'success' && content?.receipt?.retries < 3) {
                    status = 'pending';
                    void this.handleEmailActions(action);
                }
                if (content?.sms?.status !== 'success' && content?.receipt?.retries < 3) {
                    status = 'pending';
                    void this.handleSMSActions(action);
                }
                if (content?.whatsapp?.status !== 'success' && content?.receipt?.retries < 3) {
                    status = 'pending';
                    void this.handleWhatsAppActions(action);
                }
                if (content?.webhook?.status !== 'success' && content?.receipt?.retries < 3) {
                    status = 'pending';
                    void this.handleWebhookActions(action);
                }
                if (status === 'completed') {
                    await this.actionService.update(action.reference, action.merchantReference, {
                        status,
                    });
                }
            }
            this.logger.log('handling actions concluded');
            if (invoiceAction.meta.hasNextPage)
                await this.handleActions(page++);
        }
        catch (error) {
            this.logger.error('something went wrong when handling actions', error);
        }
    }
    async handleGMailWatchRefresh(page = 1) {
        this.logger.log('refreshing gmail watch');
        const emailClients = await this.emailProviderService.findAll({
            page,
            size: 1000,
            stopWatch: false,
        });
        const { oAuth2Client } = this.emailProviderService.getOAuthClientConfig();
        if (!emailClients.rows.length)
            return;
        for (const emailClient of emailClients.rows) {
            try {
                oAuth2Client.setCredentials({
                    refresh_token: emailClient.refreshToken,
                });
                const gmail = googleapis_1.google.gmail({ version: 'v1', auth: oAuth2Client });
                const { data } = await gmail.users.labels.list({ userId: 'me' });
                const labelName = `${this.globalPrefix}${emailClient.merchant.prefix}`;
                const label = data?.labels?.find((l) => l.name === labelName);
                await this.emailProviderService.startGmailWatch(gmail, label.id, undefined, {
                    watchOnly: true,
                });
            }
            catch (error) {
                this.logger.debug(error);
                await this.db.transaction().execute(async (trx) => {
                    await this.emailProviderService.resetConfiguration(emailClient.merchant.reference, {
                        trx,
                    });
                });
            }
        }
        if (emailClients.meta.hasNextPage) {
            await this.handleGMailWatchRefresh(page++);
        }
    }
    async deleteStaleLinkedTransactions() {
        try {
            this.logger.log('Deleting stale linked transactions');
            const result = await this.db
                .deleteFrom('transaction')
                .where((0, kysely_1.sql) `(metadata->>'notificationCount')::int`, '>=', 2)
                .where((0, kysely_1.sql) `(metadata->>'lastModified')::timestamptz`, '<=', threeDaysAgo)
                .executeTakeFirst();
            this.logger.log(`Deleted ${result?.numDeletedRows ?? 0} stale linked transactions`);
        }
        catch (error) {
            this.logger.error('something went wrong when deleting stale linked transactions', error);
        }
    }
    async handlePostTransaction() {
        this.logger.log('Handling post transaction hook');
        const transactions = await this.db
            .selectFrom('transaction')
            .selectAll()
            .where('status', '=', 'pending')
            .execute();
        if (!transactions.length)
            return;
        const transactionGroups = Object.groupBy(transactions, ({ resolution }) => resolution);
        if (transactionGroups.manual?.length) {
            void this.handleManualAutoTransaction(transactionGroups.manual);
        }
        if (transactionGroups.auto?.length)
            void this.handleManualAutoTransaction(transactionGroups.auto);
        if (transactionGroups.linked?.length) {
            const linkedTransactionGroups = Object.groupBy(transactionGroups.linked, ({ invoiceNarration }) => (invoiceNarration ? 'reconciled' : 'unreconciled'));
            if (linkedTransactionGroups.reconciled?.length) {
                this.logger.log('Handling linked transaction that as been reconciled as auto or manual');
                void this.handleManualAutoTransaction(linkedTransactionGroups.reconciled);
            }
            if (linkedTransactionGroups.unreconciled?.length) {
                void this.handleLinkedTransaction(linkedTransactionGroups.unreconciled);
            }
        }
    }
    async handleReceiptActions(action) {
        this.logger.log('Handling receipt actions to send');
        await this.actionService.handleRetryReceipt(action, action.merchantReference);
    }
    handleEmailActions(action) {
        this.logger.log('Handling email actions to deliver', action);
    }
    handleSMSActions(action) {
        this.logger.log('Handling sms actions to deliver', action);
    }
    handleWhatsAppActions(action) {
        this.logger.log('Handling whatsapp actions to deliver', action);
    }
    handleWebhookActions(action) {
        this.logger.log('Handling whatsapp actions to deliver', action);
    }
    async handleCreditMerchantWallet(invoice, options) {
        this.logger.log('Handling flow for topping up merchant wallet');
        const wallet = await this.walletService.findOne(invoice.walletReference);
        await this.walletService.update(invoice.walletReference, wallet.merchantReference, {
            balance: +invoice.totalAmount,
        }, {
            trx: options?.trx,
        });
        this.eventEmitter.emit('wallet.topup', new tasks_events_1.SendPartialInvoiceReceipt(invoice));
    }
    async handleManualAutoTransaction(transactions) {
        this.logger.log('handling manual transaction hook');
        for (const transaction of transactions) {
            const invoice = await this.db
                .selectFrom('invoice')
                .selectAll()
                .where('narration', '=', transaction.invoiceNarration)
                .where((eb) => eb.or([eb('status', '=', 'pending'), eb('status', '=', 'partially_paid')]))
                .executeTakeFirstOrThrow();
            const currentAmount = +invoice.paidAmount + +transaction.amount;
            const updateToMake = {
                status: Math.round(+currentAmount * 100) === Math.round(+invoice.totalAmount * 100)
                    ? 'paid'
                    : 'partially_paid',
                paidAmount: +transaction.amount,
            };
            await this.db.transaction().execute(async (trx) => {
                await this.transactionsService.update(transaction.reference, transaction.merchantReference, {
                    status: 'completed',
                }, { trx });
                await this.invoiceService.update(invoice.reference, updateToMake, {
                    merchantReference: invoice.merchantReference,
                }, {
                    trx,
                });
                if (updateToMake.status === 'paid') {
                    if (invoice.narration.startsWith('TOPUP-')) {
                        void this.handleCreditMerchantWallet(invoice, {
                            trx,
                        });
                    }
                    else {
                        await this.actionService.create({
                            invoiceNarration: invoice.narration,
                        }, invoice.merchantReference, {
                            trx,
                        });
                    }
                }
                else {
                    this.eventEmitter.emit('partial.invoice.receipt', new tasks_events_1.SendPartialInvoiceReceipt(invoice));
                }
            });
        }
    }
    async handleLinkedTransaction(transactions) {
        this.logger.log('handling unreconciled linked transaction hook');
        for (const transaction of transactions) {
            const invoices = await this.invoiceService.findAll({
                status: 'pending',
                merchantReference: transaction.merchantReference,
            });
            if (!invoices.rows.length) {
                this.logger.log("merchant in question doesn't have a pending invoice");
                await this.transactionsService.remove(transaction.reference, transaction.merchantReference);
            }
            else {
                await this.transactionsService.update(transaction.reference, transaction.merchantReference, {
                    metadata: {
                        notificationCount: true,
                    },
                });
                this.eventEmitter.emit('linked.transaction.created', new tasks_events_1.LinkTransactionEvent(transaction));
            }
        }
    }
};
exports.TasksService = TasksService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TasksService.prototype, "handleActions", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_1AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TasksService.prototype, "handleGMailWatchRefresh", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_4AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TasksService.prototype, "deleteStaleLinkedTransactions", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TasksService.prototype, "handlePostTransaction", null);
exports.TasksService = TasksService = TasksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [email_providers_service_1.EmailProvidersService,
        transactions_service_1.TransactionsService,
        invoice_service_1.InvoiceService,
        action_service_1.ActionService,
        event_emitter_1.EventEmitter2,
        database_1.KyselyDB,
        wallet_service_1.WalletService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map