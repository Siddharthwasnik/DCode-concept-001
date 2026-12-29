'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { trackJoinClick, type JoinClickSource } from '@/lib/analytics';

interface JoinGurukulLinkProps extends ComponentProps<typeof Link> {
  source: JoinClickSource;
}

export function JoinGurukulLink({
  source,
  onClick,
  ...props
}: JoinGurukulLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        trackJoinClick(source);
        onClick?.(event);
      }}
    />
  );
}
