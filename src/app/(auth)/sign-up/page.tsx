import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignUpForm } from '@/components/auth/sign-up-form';
import { redirectIfSignedIn, safeNext, socialProviders } from '@/lib/authentication';

export const metadata: Metadata = { title: 'Create account · DailyTM' };

async function SignUpContent({
  searchParams,
}: {
  searchParams: PageProps<'/sign-up'>['searchParams'];
}) {
  const { next } = await searchParams;
  await redirectIfSignedIn(next);
  return <SignUpForm next={safeNext(next)} providers={socialProviders()} />;
}

export default function SignUpPage({ searchParams }: PageProps<'/sign-up'>) {
  return (
    <Suspense fallback={<div className="h-96" />}>
      <SignUpContent searchParams={searchParams} />
    </Suspense>
  );
}
