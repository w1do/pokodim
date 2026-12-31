import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

export const badgeVariants = cva('badge', {
  variants: {
    variant: {
      soft: 'badge--soft',
      accent: 'badge--accent',
      ink: 'badge--ink',
    },
  },
  defaultVariants: {
    variant: 'soft',
  },
});

type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export type BadgeProps = ComponentProps<'span'> & BadgeVariantProps;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
