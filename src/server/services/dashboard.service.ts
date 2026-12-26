import 'server-only';

import { Prisma, StatusCategory, TaskPriority } from '@/generated/prisma/client';
import { prisma } from '@/lib/prisma';
import { startOfTodayUtc } from '@/lib/task.queries';
import { OrgContext } from '@/lib/validations/auth';

const DAY = 24 * 60 * 60 * 1000;
export const TREND_DAYS = 14;

/** `YYYY-MM-DD` in UTC — the bucket key the trend and the client agree on. */
function dayKey(date: Date) {
  return date.toISOString().slice(0, 10);
}


function payloadString(payload: Prisma.JsonValue, key: string) {
  const value =
    payload && typeof payload === 'object' && !Array.isArray(payload) ? payload[key] : undefined;
  return typeof value === 'string' ? value : null;
}

export async function overview(ctx: OrgContext) {
  const today = startOfTodayUtc();
  const weekEnd = new Date(today.getTime() + 7 * DAY);
  const trendStart = new Date(today.getTime() - (TREND_DAYS - 1) * DAY);
  const weekAgo = new Date(today.getTime() - 6 * DAY);
  const twoWeeksAgo = new Date(today.getTime() - 13 * DAY);

  return {
  }
}
