"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NextRunAt = void 0;
const common_1 = require("@nestjs/common");
const dayjs_1 = __importDefault(require("dayjs"));
let NextRunAt = class NextRunAt {
    getNextRunDate(interval, unit) {
        if (interval === 'weekly')
            return this.getNextWeeklyOccurrence(unit);
        else if (interval === 'daily')
            return this.getNextDayOccurrence();
        else
            return this.getNextMonthlyOccurrence(unit);
    }
    getNextWeeklyOccurrence(targetWeekday) {
        const today = (0, dayjs_1.default)();
        const currentWeekday = today.day();
        let daysToAdd = targetWeekday - currentWeekday;
        if (daysToAdd <= 0) {
            daysToAdd += 7;
        }
        return today.add(daysToAdd, 'day');
    }
    getNextMonthlyOccurrence(targetDay) {
        const today = (0, dayjs_1.default)();
        const thisMonthOccurrence = today.date(targetDay);
        if (thisMonthOccurrence.isAfter(today)) {
            return thisMonthOccurrence;
        }
        return thisMonthOccurrence.add(1, 'month');
    }
    getNextDayOccurrence() {
        const today = (0, dayjs_1.default)();
        return today.add(1, 'day');
    }
};
exports.NextRunAt = NextRunAt;
exports.NextRunAt = NextRunAt = __decorate([
    (0, common_1.Injectable)()
], NextRunAt);
//# sourceMappingURL=nextRunDate.js.map