import React, { Suspense } from 'react';
import { requireActiveOrganization } from '@/lib/authentication';
import * as organizationService from '@/server/services/organization';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-shell/app-sidebar';

async function AppShell({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await params;

  const { session, organization } = await requireActiveOrganization(orgSlug, `/${orgSlug}`);
  const organizations = await organizationService.listForUser({
    session,
    userId: session.user.id,
  });

  return (
    <SidebarProvider>
      <AppSidebar
        organizations={organizations}
        activeOrgId={organization.id}
        orgSlug={organization.slug}
        user={{
          name: session.user.name,
          email: session.user.email,
          image: session.user.image ?? null,
        }}
      />
      <SidebarInset className="h-svh min-w-0 overflow-hidden">
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

const AppLayout = ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ orgSlug: string }>;
}) => {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <AppShell params={params}>{children}</AppShell>
    </Suspense>
  );
};

export default AppLayout;
