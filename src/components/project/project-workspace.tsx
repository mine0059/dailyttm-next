"use client"

import { startOfTodayUtc } from '@/lib/task.queries';
import { useTRPC } from '@/trpc/client';
import { useQuery } from '@tanstack/react-query';
import { Suspense, useCallback, useState } from 'react';
import { KanbanIcon, ListIcon, PlusIcon } from 'lucide-react';


export const ProjectWorkspace = ({ projectId }: { projectId: string }) => {
  return (
    <>
    <div>Project work-space</div>
    </>
  )
}
