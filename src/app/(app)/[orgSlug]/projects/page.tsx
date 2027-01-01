import React, { Suspense } from 'react';
import { AppHeader } from '@/components/app-shell/app-header';
import { ProjectListSkeleton } from '@/components/project/project-client';
import { ProjectView } from '@/components/project/project-view';
import { requireActiveOrganization } from '@/lib/authentication';
import { nextCursor } from '@/lib/task.queries';
import { HydrateClient, prefetch, trpc } from '@/trpc/server';

interface PageProps {
  params: Promise<{ orgSlug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function ProjectsContent({ params, searchParams }: PageProps) {
  const { orgSlug } = await params;
  const query = await searchParams;

  const { organization } = await requireActiveOrganization(orgSlug, `/${orgSlug}/projects`);

  const includeArchived = query.archived === 'true';

  prefetch(
    trpc.project.list.infiniteQueryOptions(
      {
        includeArchived,
        limit: 50,
      },
      {
        getNextPageParam: nextCursor,
      },
    ),
  );

  return (
    <>
      <AppHeader
        crumbs={[{ label: organization.name, href: `/${orgSlug}` }, { label: 'Projects' }]}
      />

      <div className="flex flex-1 flex-col p-4 md:p-6">
        <HydrateClient>
          <ProjectView orgSlug={orgSlug} />
        </HydrateClient>
      </div>
    </>
  );
}

const ProjectsPage = ({ params, searchParams }: PageProps) => {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col p-4 md:p-6">
          <ProjectListSkeleton view="card" />
        </div>
      }
    >
      <ProjectsContent params={params} searchParams={searchParams} />
    </Suspense>
  );
};

export default ProjectsPage;
