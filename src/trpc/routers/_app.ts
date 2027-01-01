import { createTRPCRouter } from '../init';
import { dashboardRouter } from './dashboard.router';
import { projectRouter } from './project.router';
import { taskRouter } from './task.router';
import { workflowStatusRouter } from './workflow.router';

export const appRouter = createTRPCRouter({
  project: projectRouter,
  task: taskRouter,
  workflow: workflowStatusRouter,
  dashboard: dashboardRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
