import { betterAuth } from 'better-auth';
import { twoFactor } from 'better-auth/plugins';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from '@/lib/prisma';
import { nextCookies } from 'better-auth/next-js';

export const auth = betterAuth({
  appName: 'DailyTM',
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  advanced: {
    database: {
      generateId: 'serial', // Let the database generate auto-incrementing numeric IDs
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies(), twoFactor()],
});
