'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white S with a lime play triangle on a flat purple tile (same drawing as public/brand/sacotv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="12" fill="#5a2a82" />
      <path d="M44 22c-2-4-6-6-12-6-6 0-11 3-11 8 0 5 4 6 11 8 7 2 11 3 11 8 0 5-5 8-11 8-6 0-11-2-13-6" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <path d="M43 40l9 6-9 6z" fill="#9fd356" />
    </svg>
  );
}

/** SacoTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="SacoTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Saco</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
