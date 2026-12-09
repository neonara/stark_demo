import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createSerwistRoute } from '@serwist/turbopack';

// Revision = git HEAD (versioning of the precached HTML pages); random if git is unavailable.
const git = spawnSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf-8' }).stdout?.trim();
const revision = git || randomUUID();

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute({
  additionalPrecacheEntries: [{ url: '/offline', revision }, { url: '/login', revision }],
  swSrc: 'src/app/sw.js',
  useNativeEsbuild: true,
});
