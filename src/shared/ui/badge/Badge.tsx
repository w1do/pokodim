import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium leading-none',
  {
    variants: {
      variant: {
        soft: 'bg-secondary text-secondary-foreground',
        outline: 'border border-border bg-transparent text-muted-foreground',
        highlight: 'bg-highlight text-highlight-foreground',
        accent: 'bg-accent text-accent-foreground',
      },
    },
    defaultVariants: {
      variant: 'soft',
    },
  },
);

type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export type BadgeProps = ComponentProps<'span'> & BadgeVariantProps;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
