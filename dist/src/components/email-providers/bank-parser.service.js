"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BanksParserService = void 0;
const common_1 = require("@nestjs/common");
const cheerio_1 = require("cheerio");
let BanksParserService = class BanksParserService {
    getTransactionData(name, html, prefix) {
        if (name === 'Guaranty Trust Bank(GTB)' || name === 'VFD MFB')
            return this.parseGTBankHTML(html, prefix, name);
        if (name === 'Moniepoint')
            return this.parseMoniepointHTML(html, prefix);
        if (name === 'kuda')
            return this.parseKudaHTML(html, prefix);
    }
    getValue($, label, tag = 'td') {
        label = label.toLowerCase();
        let value = '';
        $(tag).each((_, el) => {
            const text = $(el).text().trim().replace(/\s+/g, ' ').toLowerCase();
            if (text === label) {
                const valueCell = $(el).next().next();
                value = valueCell.text().trim().replace(/\s+/g, ' ');
            }
        });
        return value;
    }
    parseGTBankHTML(html, prefix, bankName) {
        console.log({ html });
        const $ = (0, cheerio_1.load)(html);
        const action = $.text().includes('CREDIT') ? 'credit' : 'debit';
        if (action === 'debit')
            return { action: 'debit' };
        const description = this.getValue($, 'Description');
        const regex = new RegExp(`(${prefix}-?[A-Z0-9]+)`);
        const match = description.match(regex);
        const narration = match ? match[1] : '';
        const remarks = this.getValue($, 'Remarks').trim();
        console.log({ narration, remarks, action, description, match });
        if (remarks)
            return { action: 'debit' };
        const data = {
            amount: this.configureAmount(this.getValue($, 'Amount'), bankName),
            description,
            resolution: narration ? 'auto' : 'linked',
            invoiceNarration: narration ? this.configureNarration(narration.trim(), prefix) : '',
            action,
            metadata: {
                data: html,
            },
        };
        console.log({ data });
        return data;
    }
    configureNarration(narration, prefix) {
        if (narration.includes('-'))
            return narration;
        const uniquePart = narration.substring(prefix.length + 1);
        return `${prefix}-${uniquePart}`;
    }
    configureAmount(amount, bankName) {
        if (bankName === 'Guaranty Trust Bank(GTB)') {
            return Number(amount.split(' ')[1]);
        }
        if (bankName === 'VFD MFB') {
            const newAmount = amount.substring(1);
            return Number(newAmount.replace(',', ''));
        }
        return 0;
    }
    parseMoniepointHTML(html, prefix) {
        const $ = (0, cheerio_1.load)(html);
        const action = $.text().includes('CREDIT') ? 'credit' : 'debit';
        const invoiceNarration = this.getValue($, 'Narration', 'p').trim();
        const amount = this.getValue($, 'Credit Amount', 'p').trim();
        console.log({ invoiceNarration, action, amount });
        const data = {
            amount: +amount,
            resolution: invoiceNarration ? 'auto' : 'linked',
            invoiceNarration,
            action,
            metadata: {
                data: html,
            },
        };
        console.log({ data });
        return data;
    }
    parseKudaHTML(html, prefix) {
        const $ = (0, cheerio_1.load)(html);
        console.log({ html });
        const action = $.text().includes('just sent you') ? 'credit' : 'debit';
        const regex = /\u20A6\s*([0-9,]+(?:\.[0-9]{2})?)/;
        const match = $.text().match(regex);
        const amount = match ? +match[1].replace(',', '') : 0;
        const narrationRegex = new RegExp(`(${prefix}-?[A-Z0-9]+)`);
        const narrationMatch = $.text().match(narrationRegex);
        const narration = narrationMatch ? narrationMatch[1] : '';
        console.log({ amount, action, narration });
        const data = {
            amount: +amount,
            resolution: narration ? 'auto' : 'linked',
            invoiceNarration: narration,
            action,
            metadata: {
                data: html,
            },
        };
        console.log({ data });
        return data;
    }
};
exports.BanksParserService = BanksParserService;
exports.BanksParserService = BanksParserService = __decorate([
    (0, common_1.Injectable)()
], BanksParserService);
//# sourceMappingURL=bank-parser.service.js.map