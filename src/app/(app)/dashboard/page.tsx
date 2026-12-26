import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import requireSession from '@/lib/authentication';
import * as organizationServices from '@/server/services/organization';

async function DashboardRedirect() {
  const session = await requireSession('/dashboard');

  const organizations = await organizationServices.listForUser({
    session,
    userId: session.user.id,
  });

  if (organizations?.length === 0) redirect('/onboarding');

  const activeId = session.session.activeOrganizationId;
  const active = organizations.find((organization) => organization?.id === activeId);

  redirect(`/${(active ?? organizations[0]).slug}`);
  return null;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardRedirect />
    </Suspense>
  );
}
