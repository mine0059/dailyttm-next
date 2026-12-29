import { createTRPCRouter } from '../init';
import { dashboardRouter } from './dashboard.router';
import { projectRouter } from './project.router';

export const appRouter = createTRPCRouter({
  project: projectRouter,
  dashboard: dashboardRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
