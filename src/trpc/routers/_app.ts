import { createTRPCRouter } from '../init';
import { dashboardRouter } from './dashboard.router';

export const appRouter = createTRPCRouter({
  dashboard: dashboardRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
