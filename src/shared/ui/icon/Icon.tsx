import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';
import { icons, type IconName } from './icons';

export interface IconProps extends Omit<ComponentProps<'svg'>, 'name'> {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export function Icon({
  name,
  size = 24,
  strokeWidth = 1.8,
  label,
  className,
  ...props
}: IconProps) {
  const hasLabel = typeof label === 'string' && label.trim().length > 0;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('shrink-0', className)}
      role={hasLabel ? 'img' : undefined}
      aria-label={hasLabel ? label : undefined}
      aria-hidden={hasLabel ? undefined : true}
      focusable="false"
      {...props}
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}
