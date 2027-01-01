import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { requireActiveOrganization } from '@/lib/authentication';
import { hasPermission } from '@/lib/permissions';
import * as projectService from '@/server/services/project.service';
import { AppHeader } from '@/components/app-shell/app-header';
import { Skeleton } from '@/components/ui/skeleton';
import { HydrateClient, prefetch, trpc } from '@/trpc/server';
import { ProjectSettingsForm } from '@/components/project/project-settings-form';
import { ProjectSettingsCard } from '@/components/project/project-settings-card';

interface PageProps {
  params: Promise<{ orgSlug: string; projectId: string }>;
}

async function ProjectSettingsContent({ params }: PageProps) {
  const { orgSlug, projectId } = await params;
  const { organization, ctx } = await requireActiveOrganization(
    orgSlug,
    `/${orgSlug}/projects/${projectId}/settings`,
  );
  const project = await projectService.byId(ctx, { projectId }).catch(() => null);

  if (!project) notFound();

  const canEdit = hasPermission(ctx.role, { project: ['update'] });
  prefetch(trpc.workflow.list.queryOptions({ projectId }));

  return (
    <>
      <AppHeader
        crumbs={[
          { label: organization.name, href: `/${orgSlug}` },
          { label: 'Projects', href: `/${orgSlug}/projects` },
          { label: project.name, href: `/${orgSlug}/projects/${projectId}` },
          { label: 'Settings' },
        ]}
      />

      <main className="flex flex-1 flex-col p-4 md:p-6">
        <div className="mx-auto grid w-full max-w-2xl gap-6">
          <header className="grid gap-1">
            <h1 className="text-xl font-semibold tracking-tight">Project Settings</h1>
            <p className="text-muted-foreground text-sm">
              How {project.name} looks, who can reach it, and what its board is made of.
            </p>
          </header>

          <ProjectSettingsForm project={project} canUpdate={canEdit} />

          <HydrateClient>
            <ProjectSettingsCard projectId={projectId} canEdit={canEdit} />
          </HydrateClient>
        </div>
      </main>
    </>
  );
}

const ProjectSettings = ({ params }: PageProps) => {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 flex-col p-4 md:p-6">
          <div className="mx-auto grid w-full max-w-2xl gap-6">
            <div className="space-y-2">
              <Skeleton className="h-7 w-44" />
              <Skeleton className="h-4 w-80" />
            </div>
            <Skeleton className="h-96 rounded-xl" />
            <Skeleton className="h-80 rounded-xl" />
          </div>
        </main>
      }
    >
      <ProjectSettingsContent params={params} />
    </Suspense>
  );
};

export default ProjectSettings;
