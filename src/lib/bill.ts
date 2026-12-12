// Estimated STEG bill — business rule (do not change):
//   crédit            = REPORT validé + injection
//   net à payer       = max(import − crédit, 0)
//   REPORT à transférer = max(crédit − import, 0)
// Amounts are in DT with 3 decimals. Every input may be missing: then the result is
// null (never 0) and `incomplete` explains why.
import type { BillEstimateResult } from '@/types/bills';
import type { Measure } from '@/types/common';

/** Inputs of estimateBill() (kWh); a missing measure is null or undefined. */
export interface EstimateBillInput {
  importValue: Measure | undefined;
  injection: Measure | undefined;
  reportValidated?: number | null;
}

export const r3 = (n: number) => Math.round(n * 1000) / 1000;

export function estimateBill({ importValue, injection, reportValidated = 0 }: EstimateBillInput): BillEstimateResult {
  if ([importValue, injection].some((v) => v === null || v === undefined || Number.isNaN(v))) {
    return { credit: null, net: null, report: null, incomplete: true };
  }
  const credit = r3((reportValidated || 0) + injection!);
  return { credit, net: r3(Math.max(importValue! - credit, 0)), report: r3(Math.max(credit - importValue!, 0)), incomplete: false };
}
