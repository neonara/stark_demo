'use client';
// Illustrative map drawings copied from the design (no tiles, no external provider, no real URL).
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

/** Cap Bon: sea, land, roads and place names (viewBox 0 0 900 716). */
export function CapBonArt() {
  const { t } = useTranslation('sites');
  const sea = useId().replace(/:/g, '');
  return (
    <>
    <defs><pattern id={sea} width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#cfe6f5" /><path d="M0 10 q3.5 -3 7 0 t7 0" fill="none" stroke="#bfdcef" strokeWidth="1" /></pattern></defs>
    <rect width="900" height="716" fill={`url(#${sea})`} />
    <path d="M0 205 L106 245 L180 266 L245 245 L311 184 L393 92 L491 0 L573 -41 L655 -82 L695 -102 L736 -41 L753 31 L736 113 L712 164 L655 225 L605 307 L556 389 L507 471 L450 532 L393 573 L335 598 L286 624 L229 665 L164 696 L82 716 L0 716 Z" fill="#eef1e6" stroke="#f4e3b5" strokeWidth="5" strokeLinejoin="round" />
    <path d="M0 205 L106 245 L180 266 L245 245 L311 184 L393 92 L491 0 L573 -41 L655 -82 L695 -102 L736 -41 L753 31 L736 113 L712 164 L655 225 L605 307 L556 389 L507 471 L450 532 L393 573 L335 598 L286 624 L229 665 L164 696 L82 716 L0 716 Z" fill="none" stroke="#d9dfcf" strokeWidth="1" />
    <path d="M0 368 L245 389 L344 542 L434 532 L540 409 L646 215 L728 133" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M0 368 L245 389 L344 542 L434 532 L540 409 L646 215 L728 133" fill="none" stroke="#f3d27a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M245 389 L237 286 L180 266" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M245 389 L237 286 L180 266" fill="none" stroke="#f3d27a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M0 573 L335 593 L434 532" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M0 573 L335 593 L434 532" fill="none" stroke="#f3d27a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="33" y="184" fontSize="14" fill="#6b7a5a" fontStyle="normal" fontWeight="600" textAnchor="middle">{t('map.tunis')}</text><text x="229" y="82" fontSize="16" fill="#4b84ad" fontStyle="italic" fontWeight="600" textAnchor="middle">{t('map.gulfTunis')}</text><text x="540" y="593" fontSize="16" fill="#4b84ad" fontStyle="italic" fontWeight="600" textAnchor="middle">{t('map.gulfHammamet')}</text><text x="614" y="31" fontSize="14" fill="#6b7a5a" fontStyle="normal" fontWeight="600" textAnchor="middle">{t('map.capBon')}</text>
    </>
  );
}

/** Street-level « Plan » view of the fiche site (viewBox 0 0 900 340). `street`, `city`, `sea` are place names. */
type PlanArtProps = { street: string; city: string; sea: string };
export function PlanArt({ street, city, sea }: PlanArtProps) {
  const { t } = useTranslation('sites');
  return (
    <>
      <rect width="900" height="340" fill="#eef1ea" />
      <path d="M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330 L900 340 L0 340 Z" fill="#aad3ea" />
      <path d="M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330" fill="none" stroke="#f4e9c9" strokeWidth="10" />
      <rect x="60" y="40" width="150" height="80" rx="10" fill="#d9ecd2" /><rect x="600" y="30" width="190" height="96" rx="12" fill="#d9ecd2" />
      <rect x="250" y="150" width="70" height="50" rx="6" fill="#e4e1db" /><rect x="520" y="170" width="90" height="50" rx="6" fill="#e4e1db" /><rect x="120" y="160" width="80" height="44" rx="6" fill="#e4e1db" /><rect x="700" y="170" width="110" height="60" rx="6" fill="#e4e1db" /><rect x="452" y="148" width="64" height="56" rx="6" fill="#c9d6ee" stroke="#3f65ae" strokeWidth="2" />
      <path d="M0 222 C200 214 400 232 600 246 S800 266 900 270" fill="none" stroke="#fff" strokeWidth="16" />
      <path d="M0 222 C200 214 400 232 600 246 S800 266 900 270" fill="none" stroke="#f7d774" strokeWidth="10" />
      <path d="M0 120 C220 128 420 120 900 104" fill="none" stroke="#fff" strokeWidth="12" />
      <path d="M430 0 C440 80 450 160 470 238" fill="none" stroke="#fff" strokeWidth="9" />
      <path d="M230 0 C240 70 236 150 250 226" fill="none" stroke="#fff" strokeWidth="7" /><path d="M690 0 C680 80 690 170 700 256" fill="none" stroke="#fff" strokeWidth="7" />
      <text x="70" y="214" fontSize="13" fill="#7a6a2e" fontWeight="600">{street}</text>
      <text x="560" y="96" fontSize="12" fill="#5c7a52">{t('map.park')}</text>
      <text x="40" y="112" fontSize="15" fill="#4a5670" fontWeight="700">{city}</text>
      <text x="560" y="314" fontSize="14" fill="#3f7fa6" fontStyle="italic">{sea}</text>
    </>
  );
}

/** « Satellite » view of the fiche site (viewBox 0 0 900 340). */
export function SatArt() {
  return (
    <>
      <rect width="900" height="340" fill="#6f7a55" />
      <rect x="40" y="20" width="200" height="110" fill="#4f6a3a" /><rect x="590" y="20" width="220" height="110" fill="#526d3c" /><rect x="300" y="30" width="110" height="70" fill="#8c8a6c" />
      <path d="M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330 L900 340 L0 340 Z" fill="#1f5a7a" />
      <path d="M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330" fill="none" stroke="#d8c99a" strokeWidth="12" />
      <path d="M0 222 C200 214 400 232 600 246 S800 266 900 270" fill="none" stroke="#9a9888" strokeWidth="12" />
      <path d="M0 120 C220 128 420 120 900 104" fill="none" stroke="#9a9888" strokeWidth="9" />
      <path d="M430 0 C440 80 450 160 470 238" fill="none" stroke="#9a9888" strokeWidth="7" />
      <g fill="#e9e2d0"><rect x="120" y="158" width="70" height="42" /><rect x="250" y="150" width="62" height="46" /><rect x="520" y="168" width="84" height="48" /><rect x="700" y="172" width="104" height="54" /><rect x="330" y="160" width="40" height="34" /></g>
      <rect x="452" y="148" width="64" height="56" fill="#efe7d4" />
      <g fill="#23365e" stroke="#7d93c4" strokeWidth=".8"><rect x="458" y="154" width="12" height="20" /><rect x="472" y="154" width="12" height="20" /><rect x="486" y="154" width="12" height="20" /><rect x="500" y="154" width="12" height="20" /><rect x="458" y="177" width="12" height="20" /><rect x="472" y="177" width="12" height="20" /><rect x="486" y="177" width="12" height="20" /><rect x="500" y="177" width="12" height="20" /></g>
      <g fill="#3f5c2e"><circle cx="420" cy="150" r="10" /><circle cx="540" cy="140" r="9" /><circle cx="210" cy="190" r="8" /><circle cx="640" cy="200" r="10" /></g>
    </>
  );
}
