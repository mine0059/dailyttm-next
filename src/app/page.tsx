import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-[var(--tracking-heading)]">DailyTTM</h1>
        <p className="text-muted-foreground text-sm">
          Modern project and task manager for teams.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="/sign-in"
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center rounded-md px-4 text-sm font-medium transition-colors"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="border-border hover:bg-muted inline-flex h-10 items-center rounded-md border px-4 text-sm font-medium transition-colors"
        >
          Create account
        </Link>
      </div>
    </main>
  );
}
