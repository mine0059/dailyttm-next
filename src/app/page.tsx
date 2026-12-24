import { ClientGreeting } from "@/components/client-greeting";
import { HydrateClient } from "@/trpc/server";
import { ErrorBoundary } from 'react-error-boundary';
import { Suspense } from "react";


export default function Home() {
  return (
    <HydrateClient>
      <div>...</div>
      {/** ... */}
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <Suspense fallback={<div>Loading...</div>}>
          <ClientGreeting />
        </Suspense>
      </ErrorBoundary>
    </HydrateClient>
  );
}
