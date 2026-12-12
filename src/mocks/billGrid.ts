// Example tariff grid « EX-2026.1 » (fictitious figures, NOT the official STEG tariffs).
// Pure data (no store): safe to import anywhere. Used only to price the « énergie nette facturable »
// that estimateBill() (@/lib/bill) returns — the credit / net / REPORT rule itself is never redone here.
import type { BillGrid } from '@/types/bills';

export const GRID: BillGrid = {
  id: 'EX-2026.1',
  since: '2026-01-01',
  tranches: [
    { from: 0, to: 200, price: 0.12 },
    { from: 200, to: 600, price: 0.19 },
    { from: 600, to: null, price: 0.29 },
  ],
  fixedFee: 4.5,        // « Redevance fixe (exemple) »
  meterRental: 1.2,     // « Location du compteur (exemple) »
  localTaxPerKwh: 0.005, // « Taxe locale (exemple) »
  vatRate: 0.13,        // « TVA (exemple) »
};
