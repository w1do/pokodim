import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

export type InputProps = ComponentProps<'input'>;

export function Input({ className, type = 'text', ...props }: InputProps) {
  return (
    <input type={type} data-slot="input" className={cn('form-input', className)} {...props} />
  );
}
