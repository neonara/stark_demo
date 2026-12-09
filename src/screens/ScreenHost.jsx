'use client';
import { useTranslation } from 'react-i18next';
import Placeholder from './_shared/Placeholder';

/** Renders the screen component of a route (or a placeholder while a screen is not converted). */
export default function ScreenHost({ role, path, title, params, Screen }) {
  const { t } = useTranslation();
  if (!Screen) return <Placeholder title={t(title)} role={role} path={path} />;
  return <Screen role={role} params={params} />;
}
