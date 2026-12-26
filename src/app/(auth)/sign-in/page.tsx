import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignInForm } from '@/components/auth/sign-in-form';
import { redirectIfSignedIn, safeNext, socialProviders } from '@/lib/authentication';

export const metadata: Metadata = { title: 'Sign in · DailyTM' };

async function SignInContent({
  searchParams,
}: {
  searchParams: PageProps<'/sign-in'>['searchParams'];
}) {
  const { next } = await searchParams;
  await redirectIfSignedIn(next);
  return <SignInForm next={safeNext(next)} providers={socialProviders()} />;
}

export default function SignInPage({ searchParams }: PageProps<'/sign-in'>) {
  return (
    <Suspense fallback={<div className="h-96" />}>
      <SignInContent searchParams={searchParams} />
    </Suspense>
  );
}
