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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailProvidersService = void 0;
const common_1 = require("@nestjs/common");
const googleapis_1 = require("googleapis");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const mailparser_1 = require("mailparser");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const config_1 = require("@nestjs/config");
const merchants_service_1 = require("../merchants/merchants.service");
const transactions_service_1 = require("../transactions/transactions.service");
const postgres_1 = require("kysely/helpers/postgres");
const bank_parser_service_1 = require("./bank-parser.service");
const settings_service_1 = require("../settings/settings.service");
const dbOrTx_1 = require("../shared/dbOrTx");
const pagination_1 = require("../shared/pagination");
const SCOPES = [
    'https://www.googleapis.com/auth/gmail.readonly',
    'https://www.googleapis.com/auth/gmail.labels',
    'https://www.googleapis.com/auth/gmail.settings.basic',
];
let EmailProvidersService = class EmailProvidersService {
    db;
    configService;
    merchantsService;
    transactionsService;
    banksParserService;
    settingsService;
    dbManager;
    paginationService;
    baseFields = [
        'reference',
        'merchantReference',
        'accessToken',
        'refreshToken',
        'tokenType',
        'refreshTokenExpiresIn',
        'scope',
        'expiryDate',
        'createdAt',
        'updatedAt',
        'merchantReference',
        'historyId',
        'stopWatch',
    ];
    model = 'emailProvider';
    globalPrefix = 'Funnels_';
    constructor(db, configService, merchantsService, transactionsService, banksParserService, settingsService, dbManager, paginationService) {
        this.db = db;
        this.configService = configService;
        this.merchantsService = merchantsService;
        this.transactionsService = transactionsService;
        this.banksParserService = banksParserService;
        this.settingsService = settingsService;
        this.dbManager = dbManager;
        this.paginationService = paginationService;
    }
    getRedirectUri(credential) {
        return this.configService.get('NODE_ENV') === 'local'
            ? credential.redirect_uris[1]
            : credential.redirect_uris[0];
    }
    getOAuthClientConfig() {
        const CREDENTIALS = JSON.parse(fs_1.default.readFileSync(path_1.default.join(process.cwd(), 'oauth2credentials.json'), 'utf8')).web;
        return {
            oAuth2Client: new googleapis_1.google.auth.OAuth2(CREDENTIALS.client_id, CREDENTIALS.client_secret, this.getRedirectUri(CREDENTIALS)),
            credential: CREDENTIALS,
        };
    }
    async getOAuthClient(query) {
        const { oAuth2Client, credential } = this.getOAuthClientConfig();
        const merchantReference = query?.reference;
        const merchant = await this.merchantsService.findOne(merchantReference);
        if (!merchant)
            throw new common_1.BadRequestException('You are not authorized');
        const authUrl = oAuth2Client.generateAuthUrl({
            access_type: 'offline',
            prompt: 'consent',
            scope: SCOPES,
            redirect_uri: this.getRedirectUri(credential),
            state: merchantReference,
        });
        return authUrl;
    }
    async storeToken({ code, state }) {
        const merchant = await this.merchantsService.findOne(state);
        if (!merchant.setting.email && !merchant.setting.bankListId) {
            throw new common_1.BadRequestException('Email and Bank Type is required to configure');
        }
        const { oAuth2Client } = this.getOAuthClientConfig();
        const { tokens } = await oAuth2Client.getToken(code);
        const typedTokens = tokens;
        await this.db.transaction().execute(async (trx) => {
            const emailProvider = await this.create({
                expiryDate: tokens.expiry_date,
                refreshTokenExpiresIn: typedTokens.refresh_token_expires_in,
                accessToken: tokens.access_token,
                refreshToken: tokens.refresh_token,
                tokenType: tokens.token_type,
                scope: tokens.scope,
                merchantReference: state,
            }, {
                trx,
            });
            await this.createLabelAndFilter(emailProvider, merchant, {
                trx,
            });
        });
        return tokens;
    }
    async createLabelAndFilter(emailProvider, merchant, options) {
        const { oAuth2Client } = this.getOAuthClientConfig();
        oAuth2Client.setCredentials({
            refresh_token: emailProvider.refreshToken,
        });
        const labelName = `${this.globalPrefix}${merchant.prefix}`;
        const gmail = googleapis_1.google.gmail({ version: 'v1', auth: oAuth2Client });
        const { data } = await gmail.users.labels.list({ userId: 'me' });
        let label = data?.labels?.find((l) => l.name === labelName);
        if (!label) {
            const labelRes = await gmail.users.labels.create({
                userId: 'me',
                requestBody: {
                    name: labelName,
                    labelListVisibility: 'labelShow',
                    messageListVisibility: 'show',
                },
            });
            label = labelRes.data;
        }
        const bankList = await this.db
            .selectFrom('bankList')
            .select(['name', 'email'])
            .where('id', '=', merchant.setting.bankListId)
            .executeTakeFirstOrThrow();
        const params = {
            userId: 'me',
            requestBody: {
                criteria: {
                    from: bankList.email,
                },
                action: {
                    addLabelIds: [label.id],
                },
            },
        };
        const filters = await gmail.users.settings.filters.list({ userId: 'me' });
        for (const f of filters.data.filter ?? []) {
            if (f.criteria?.from === bankList.email) {
                await gmail.users.settings.filters.delete({ userId: 'me', id: f.id });
            }
        }
        const existingFilter = filters.data.filter?.find((f) => f.criteria?.from === bankList.email && f.action?.addLabelIds?.includes(label.id));
        if (!existingFilter) {
            await gmail.users.settings.filters.create(params);
        }
        await this.startGmailWatch(gmail, label.id, merchant, {
            trx: options?.trx,
        });
        return label.id;
    }
    async stopGmailWatch(gmail, merchant, options) {
        const stop = await gmail.users.stop({
            userId: 'me',
        });
        if (options?.watchOnly)
            return stop;
        await this.update(merchant.reference, { stopWatch: true }, {
            trx: options?.trx,
        });
    }
    async startGmailWatch(gmail, labelId, merchant, options) {
        const watch = await gmail.users.watch({
            userId: 'me',
            requestBody: {
                topicName: this.configService.get('PUBSUB_TOPIC'),
                labelIds: [labelId],
                labelFilterAction: 'include',
            },
        });
        if (options?.watchOnly)
            return watch;
        if (!merchant)
            throw new Error('Merchant is required when watchOnly is false');
        await this.update(merchant.reference, { historyId: watch.data.historyId }, {
            trx: options?.trx,
        });
        await this.settingsService.update(merchant.reference, { emailSync: true }, {
            trx: options?.trx,
        });
        return watch;
    }
    async create(emailProviderDto, options) {
        const data = {
            ...emailProviderDto,
            reference: (0, ulid_1.ulid)(),
        };
        const emailProvider = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return emailProvider;
    }
    async update(reference, updateEmailProviderDto, options) {
        const conditions = {};
        if (updateEmailProviderDto.historyId) {
            conditions.historyId = updateEmailProviderDto.historyId;
        }
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`email provider with ${reference} reference not found`);
        return result;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select((eb) => [
            ...this.baseFields,
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('merchant')
                .select(['merchant.prefix', 'merchant.reference'])
                .whereRef('merchant.reference', '=', 'emailProvider.merchantReference'))
                .$notNull()
                .as('merchant'),
        ]);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        if (options.stopWatch !== undefined)
            query = query.where('stopWatch', '=', options.stopWatch);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference) {
        const provider = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where((eb) => eb.or([eb('reference', '=', reference), eb('merchantReference', '=', reference)]))
            .executeTakeFirst();
        if (!provider)
            throw new common_1.NotFoundException(`provider with ${reference} reference not found`);
        return provider;
    }
    async processCreditTransaction(token, historyData) {
        try {
            const { oAuth2Client } = this.getOAuthClientConfig();
            const ticket = await oAuth2Client.verifyIdToken({
                idToken: token,
                audience: this.configService.get('AUDIENCE'),
            });
            const payload = ticket.getPayload();
            console.log(payload);
            const settings = await this.db
                .selectFrom('setting')
                .where('setting.email', '=', historyData.emailAddress)
                .select((eb) => [
                (0, postgres_1.jsonObjectFrom)(eb
                    .selectFrom('merchant')
                    .select(['merchant.prefix', 'merchant.reference'])
                    .whereRef('merchant.reference', '=', 'setting.merchantReference')).as('merchant'),
                (0, postgres_1.jsonObjectFrom)(eb
                    .selectFrom('bankList')
                    .select(['bankList.name'])
                    .whereRef('setting.bankListId', '=', 'bankList.id')).as('bankList'),
            ])
                .executeTakeFirstOrThrow();
            const emailProviderSetting = await this.db
                .selectFrom(this.model)
                .where('merchantReference', '=', settings.merchant.reference)
                .selectAll()
                .executeTakeFirstOrThrow();
            oAuth2Client.setCredentials({
                refresh_token: emailProviderSetting.refreshToken,
            });
            const gmail = googleapis_1.google.gmail({ version: 'v1', auth: oAuth2Client });
            const labelPrefix = `${this.globalPrefix}${settings.merchant.prefix}`;
            const { data } = await gmail.users.labels.list({ userId: 'me' });
            const label = data?.labels?.find((l) => l.name === labelPrefix);
            const historyList = await gmail.users.history.list({
                userId: 'me',
                historyTypes: ['messageAdded'],
                startHistoryId: emailProviderSetting.historyId,
                labelId: label.id ?? undefined,
            });
            for (const historyItem of historyList.data.history || []) {
                for (const msg of historyItem.messagesAdded || []) {
                    const messageId = msg.message?.id;
                    const previousMessage = await this.db
                        .selectFrom('mailLogs')
                        .where('messageId', '=', messageId)
                        .where('merchantReference', '=', settings.merchant.reference)
                        .select(['messageId'])
                        .executeTakeFirst();
                    console.log('🐔', { previousMessage }, '🌽');
                    if (previousMessage)
                        continue;
                    const fullMsg = await gmail.users.messages.get({
                        userId: 'me',
                        id: messageId ?? undefined,
                        format: 'raw',
                    });
                    if (!fullMsg.data.raw) {
                        throw new Error('Missing raw email data');
                    }
                    const parsed = await (0, mailparser_1.simpleParser)(Buffer.from(fullMsg.data.raw, 'base64'));
                    const data = {
                        plainText: parsed.text || '',
                        html: parsed.html || '',
                    };
                    const transactionData = this.banksParserService.getTransactionData(settings.bankList.name, data.html, settings.merchant.prefix);
                    if (transactionData?.action === 'credit') {
                        await this.transactionsService.create({
                            ...transactionData,
                            merchantReference: settings.merchant.reference,
                        });
                    }
                    await this.db
                        .insertInto('mailLogs')
                        .values({
                        reference: (0, ulid_1.ulid)(),
                        messageId,
                        merchantReference: settings.merchant.reference,
                    })
                        .execute();
                }
            }
            await this.db
                .updateTable(this.model)
                .where('merchantReference', '=', settings.merchant.reference)
                .set({ historyId: historyData.historyId, updatedAt: new Date() })
                .execute();
            return true;
        }
        catch (error) {
            console.log(error);
        }
    }
    async resetConfigurationHandler(merchantReference) {
        await this.db.transaction().execute(async (trx) => {
            await this.resetConfiguration(merchantReference, {
                trx,
            });
        });
    }
    async resetConfiguration(reference, options) {
        const merchant = await this.merchantsService.findOne(reference);
        const emailProvider = await this.findOne(merchant.reference);
        const bankList = await this.db
            .selectFrom('bankList')
            .select(['name', 'email'])
            .where('bankList.id', '=', merchant.setting.bankListId)
            .executeTakeFirstOrThrow();
        const { oAuth2Client } = this.getOAuthClientConfig();
        oAuth2Client.setCredentials({
            refresh_token: emailProvider.refreshToken,
        });
        const gmail = googleapis_1.google.gmail({ version: 'v1', auth: oAuth2Client });
        const filters = await gmail.users.settings.filters.list({ userId: 'me' });
        for (const f of filters.data.filter ?? []) {
            if (f.criteria?.from === bankList.email) {
                await gmail.users.settings.filters.delete({ userId: 'me', id: f.id });
            }
        }
        await this.settingsService.update(merchant.reference, { emailSync: false }, {
            trx: options?.trx,
        });
        await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .deleteFrom(this.model)
            .where('merchantReference', '=', reference)
            .execute();
    }
};
exports.EmailProvidersService = EmailProvidersService;
exports.EmailProvidersService = EmailProvidersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        config_1.ConfigService,
        merchants_service_1.MerchantsService,
        transactions_service_1.TransactionsService,
        bank_parser_service_1.BanksParserService,
        settings_service_1.SettingsService,
        dbOrTx_1.DbManager,
        pagination_1.PaginationService])
], EmailProvidersService);
//# sourceMappingURL=email-providers.service.js.map