'use client';

import { startOfTodayUtc } from '@/lib/task.queries';
import { useTRPC } from '@/trpc/client';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Skeleton } from '../ui/skeleton';


export function Dashboard({ orgSlug, userName }: { orgSlug: string; userName: string }) {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.dashboard.overview.queryOptions());
  const today = startOfTodayUtc();
  const firstName = userName.split(/\s+/)[0] || 'there';

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
      <header className="animate-in fade-in-0 slide-in-from-bottom-1 duration-500">
        <h1
          className="text-2xl font-semibold tracking-[var(--tracking-heading)]"
          suppressHydrationWarning
        >
          {greeting()}, {firstName}
        </h1>
      </header>
    </div>
  );
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}


export function DashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard"
      className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-7 w-64" />
        <Skeleton className="h-4 w-80" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-xl lg:col-span-2" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}
