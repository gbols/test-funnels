import dayjs from 'dayjs';
export declare class NextRunAt {
    getNextRunDate(interval: 'weekly' | 'monthly' | 'daily', unit: number): dayjs.Dayjs;
    getNextWeeklyOccurrence(targetWeekday: number): dayjs.Dayjs;
    getNextMonthlyOccurrence(targetDay: number): dayjs.Dayjs;
    getNextDayOccurrence(): dayjs.Dayjs;
}
