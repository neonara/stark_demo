import { ICONS } from '@/config/icons';

/** Design icons are 24×24 stroke paths. <Icon name="zap"/> or <Icon d="M…"/>. `flip` mirrors in RTL. */
export default function Icon({ name, d, size = 20, stroke = 2, className = '', flip = false, ...rest }) {
  const path = d || ICONS[name] || '';
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={`${flip ? 'rtl-flip ' : ''}${className}`} {...rest}>
      <path d={path} />
    </svg>
  );
}
