'use client';

import { useQuery } from '@tanstack/react-query';
import { CheckIcon, ChevronsUpDownIcon, UserIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { useTRPC } from '@/trpc/client';
import { AssigneeAvatar } from '../project/task/task-badges';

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
  const trpc = useTRPC();
  const [open, setOpen] = useState(false);
  // const members = useQuery(trpc.org.members.queryOptions({ limit: 100 }));

  // const items = members.data?.items ?? [];
  // const selected = items.find((member) => member.id === value);
}
