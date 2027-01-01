'use client';

import { ChevronsUpDownIcon, UserIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const UNASSIGNED_VALUE = 'unassigned';

export function AssigneeSelect({
  value,
  onChange,
  id,
  disabled,
}: {
  value: string | null;
  onChange: (memberId: string | null) => void;
  id?: string;
  disabled?: boolean;
}) {
  // Temporary placeholder until the `org.members` tRPC procedure is added.
  void value;
  void onChange;

  return (
    <Button
      id={id}
      type="button"
      variant="outline"
      disabled={disabled ?? true}
      title="Team member assignment will be available once org.members is wired up"
      className={cn('text-muted-foreground w-full justify-between font-normal')}
    >
      <span className="flex min-w-0 items-center gap-2 truncate">
        <UserIcon className="size-4 shrink-0" aria-hidden />
        Unassigned
      </span>
      <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" aria-hidden />
    </Button>
  );
}
