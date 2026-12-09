// Estimated STEG bill — business rule (do not change):
//   crédit            = REPORT validé + injection
//   net à payer       = max(import − crédit, 0)
//   REPORT à transférer = max(crédit − import, 0)
// Amounts are in DT with 3 decimals. Every input may be missing: then the result is
// null (never 0) and `incomplete` explains why.
export const r3 = (n) => Math.round(n * 1000) / 1000;

export function estimateBill({ importValue, injection, reportValidated = 0 }) {
  if ([importValue, injection].some((v) => v === null || v === undefined || Number.isNaN(v))) {
    return { credit: null, net: null, report: null, incomplete: true };
  }
  const credit = r3((reportValidated || 0) + injection);
  return { credit, net: r3(Math.max(importValue - credit, 0)), report: r3(Math.max(credit - importValue, 0)), incomplete: false };
}
