'use client';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import type { RoleId } from '@/types/roles';
import Placeholder from './_shared/Placeholder';

type ScreenHostProps = {
  role: RoleId;
  path: string;
  title: string;
  params?: Record<string, string>;
  Screen?: ComponentType<{ role: RoleId; params?: Record<string, string> }> | null;
};

/** Renders the screen component of a route (or a placeholder while a screen is not converted). */
export default function ScreenHost({ role, path, title, params, Screen }: ScreenHostProps) {
  const { t } = useTranslation();
  if (!Screen) return <Placeholder title={t(title)} role={role} path={path} />;
  return <Screen role={role} params={params} />;
}
