import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  { ignores: ['.next/**', '.next-*/**', 'node_modules/**', 'design-export/**', 'docs/**', 'public/**', 'scripts/**', 'next-env.d.ts'] },
  {
    rules: {
      // design-fidelity pages legitimately use apostrophes / quotes in French copy
      'react/no-unescaped-entities': 'off',
      // client-only hydration guards (language, install prompt) are intentional
      'react-hooks/set-state-in-effect': 'off',
    },
  },
];
export default config;
