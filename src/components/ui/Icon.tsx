import type { SVGProps } from 'react';
import { ICONS } from '@/config/icons';
import type { IconName } from '@/config/icons';

type IconProps = {
  name?: string;
  d?: string;
  size?: number;
  stroke?: number;
  className?: string;
  flip?: boolean;
} & Omit<SVGProps<SVGSVGElement>, 'name' | 'd' | 'stroke' | 'className'>;

/** Design icons are 24×24 stroke paths. <Icon name="zap"/> or <Icon d="M…"/>. `flip` mirrors in RTL. */
export default function Icon({ name, d, size = 20, stroke = 2, className = '', flip = false, ...rest }: IconProps) {
  const path = d || ICONS[name as IconName] || ''; // an unknown or missing name gives undefined → ''
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={`${flip ? 'rtl-flip ' : ''}${className}`} {...rest}>
      <path d={path} />
    </svg>
  );
}
