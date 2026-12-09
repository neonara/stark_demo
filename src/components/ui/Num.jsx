/** Number + unit isolated for bidi text (Arabic UI): <Num value="211,0" unit="kWh" /> */
export default function Num({ value, unit, className = '' }) {
  return <bdi className={className}>{value}{unit ? <>{' '}{unit}</> : null}</bdi>;
}
