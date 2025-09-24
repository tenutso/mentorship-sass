import { DateTime } from "luxon"

export function toUserTZ(date: Date, tz: string) {
  return DateTime.fromJSDate(date).setZone(tz).toFormat("yyyy-LL-dd HH:mm");
}
