import type { ReactNode } from 'react';

type NumProps = { value?: ReactNode; unit?: ReactNode; className?: string };
/** Number + unit isolated for bidi text (Arabic UI): <Num value="211,0" unit="kWh" /> */
export default function Num({ value, unit, className = '' }: NumProps) {
  return <bdi className={className}>{value}{unit ? <>{' '}{unit}</> : null}</bdi>;
}
