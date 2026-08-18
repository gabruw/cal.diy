import dayjs from "@calcom/dayjs";

/** Default business hours: Monday–Friday, 9:00 AM – 5:00 PM */
export const BUSINESS_HOURS_START = 9;
export const BUSINESS_HOURS_END = 17;
export const BUSINESS_DAYS = [1, 2, 3, 4, 5] as const;

/**
 * Returns true when the given datetime falls outside standard business hours
 * (Mon–Fri, 9:00–17:00) in the provided timezone.
 */
export function isOutsideBusinessHours(dateTime: string | Date, timeZone: string): boolean {
  const localTime = dayjs(dateTime).tz(timeZone);
  const dayOfWeek = localTime.day();
  const hour = localTime.hour();
  const minute = localTime.minute();

  if (!BUSINESS_DAYS.includes(dayOfWeek as (typeof BUSINESS_DAYS)[number])) {
    return true;
  }

  const minutesSinceMidnight = hour * 60 + minute;
  const startMinutes = BUSINESS_HOURS_START * 60;
  const endMinutes = BUSINESS_HOURS_END * 60;

  return minutesSinceMidnight < startMinutes || minutesSinceMidnight >= endMinutes;
}
