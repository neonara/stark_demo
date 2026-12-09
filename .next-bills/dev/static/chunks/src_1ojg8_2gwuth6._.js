(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/lib/bill.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Estimated STEG bill — business rule (do not change):
//   crédit            = REPORT validé + injection
//   net à payer       = max(import − crédit, 0)
//   REPORT à transférer = max(crédit − import, 0)
// Amounts are in DT with 3 decimals. Every input may be missing: then the result is
// null (never 0) and `incomplete` explains why.
__turbopack_context__.s([
    "estimateBill",
    ()=>estimateBill,
    "r3",
    ()=>r3
]);
const r3 = (n)=>Math.round(n * 1000) / 1000;
function estimateBill({ importValue, injection, reportValidated = 0 }) {
    if ([
        importValue,
        injection
    ].some((v)=>v === null || v === undefined || Number.isNaN(v))) {
        return {
            credit: null,
            net: null,
            report: null,
            incomplete: true
        };
    }
    const credit = r3((reportValidated || 0) + injection);
    return {
        credit,
        net: r3(Math.max(importValue - credit, 0)),
        report: r3(Math.max(credit - importValue, 0)),
        incomplete: false
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/csv.js [app-client] (ecmascript)",((__turbopack_context__) => {


// CSV that really downloads (« ; » separator, UTF-8 BOM so Excel reads accents).
// A missing value is an EMPTY cell — never 0.
__turbopack_context__.s([
    "downloadCsv",
    ()=>downloadCsv,
    "toCsv",
    ()=>toCsv
]);
function toCsv(columns, rows) {
    const esc = (v)=>{
        if (v === null || v === undefined) return '';
        const s = String(v);
        return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const head = columns.map((c)=>esc(c.label)).join(';');
    const body = rows.map((r)=>columns.map((c)=>esc(typeof c.value === 'function' ? c.value(r) : r[c.key])).join(';'));
    return '﻿' + [
        head,
        ...body
    ].join('\r\n');
}
function downloadCsv(filename, columns, rows) {
    const blob = new Blob([
        toCsv(columns, rows)
    ], {
        type: 'text/csv;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/audit.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "logAudit",
    ()=>logAudit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
;
;
;
function logAudit({ actor, role, action, target, detail = '' }) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('audit', (list)=>[
            {
                id: `aud-${list.length + 1}`,
                at: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtDateTime"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW"]),
                ts: Date.now(),
                actor,
                role,
                action,
                target,
                detail
            },
            ...list
        ]);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/billGrid.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Example tariff grid « EX-2026.1 » (fictitious figures, NOT the official STEG tariffs).
// Pure data (no store): safe to import anywhere. Used only to price the « énergie nette facturable »
// that estimateBill() (@/lib/bill) returns — the credit / net / REPORT rule itself is never redone here.
__turbopack_context__.s([
    "GRID",
    ()=>GRID
]);
const GRID = {
    id: 'EX-2026.1',
    since: '2026-01-01',
    tranches: [
        {
            from: 0,
            to: 200,
            price: 0.12
        },
        {
            from: 200,
            to: 600,
            price: 0.19
        },
        {
            from: 600,
            to: null,
            price: 0.29
        }
    ],
    fixedFee: 4.5,
    meterRental: 1.2,
    localTaxPerKwh: 0.005,
    vatRate: 0.13
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/bills.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BILL_DAY",
    ()=>BILL_DAY,
    "FIRST_TIME",
    ()=>FIRST_TIME,
    "TODAY_ISO",
    ()=>TODAY_ISO,
    "addReport",
    ()=>addReport,
    "groupReports",
    ()=>groupReports,
    "pendingReport",
    ()=>pendingReport,
    "rejectEstimate",
    ()=>rejectEstimate,
    "rejectReport",
    ()=>rejectReport,
    "reportUsed",
    ()=>reportUsed,
    "saveRealInvoice",
    ()=>saveRealInvoice,
    "validateEstimate",
    ()=>validateEstimate,
    "validateReport",
    ()=>validateReport
]);
// Estimated STEG bills (P2): estimates per client site + REPORT history (versions).
// Fictitious data only. Shared by the Admin / Exploitant / Super Admin « Factures à valider » page
// and the Client « Ma facture STEG » screens, so a validation made by one role is seen by the others.
//   estimates[].status : 'provisional' | 'validated' | 'compared'
//   reports[].status   : 'pending' | 'validated' | 'rejected' | 'replaced' | 'todo'
// The REPORT that enters an estimate's credit is the VALIDATED REPORT of the previous billing period
// (see reportUsed()); a pending / rejected one never counts.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
'use client';
;
;
;
const BILL_DAY = '2026-12-08';
const T = (day, time = '07:00')=>`${day}T${time}:00+01:00`;
_c = T;
const CB = 'Cap Bon Énergie';
const seedEstimates = [
    {
        id: 'ham-11',
        siteId: 'villa-hammamet',
        client: 'Famille Gharbi',
        site: 'Villa Hammamet',
        city: 'Hammamet',
        org: CB,
        start: '2026-11-01',
        end: '2026-12-31',
        imp: 268,
        inj: 160,
        rep0: 92,
        complete: false,
        measured: 33,
        total: 37,
        gapFrom: '2026-12-03',
        gapTo: '2026-12-07',
        status: 'provisional',
        at: T('2026-12-08')
    },
    {
        id: 'kel-11',
        siteId: 'dar-kelibia',
        client: 'Rania Toumi',
        site: 'Dar Kélibia',
        city: 'Kélibia',
        org: CB,
        start: '2026-11-01',
        end: '2026-12-31',
        imp: 236,
        inj: 151,
        rep0: 58,
        complete: true,
        status: 'provisional',
        at: T('2026-12-08')
    },
    {
        id: 'nab-11',
        siteId: 'residence-nabeul-centre',
        client: 'Syndic Ennour',
        site: 'Résidence Nabeul Centre',
        city: 'Nabeul',
        org: CB,
        start: '2026-11-01',
        end: '2026-12-31',
        imp: 640,
        inj: 288,
        rep0: 0,
        complete: true,
        status: 'provisional',
        at: T('2026-12-08')
    },
    {
        id: 'ham-09',
        siteId: 'villa-hammamet',
        client: 'Famille Gharbi',
        site: 'Villa Hammamet',
        city: 'Hammamet',
        org: CB,
        start: '2026-09-01',
        end: '2026-10-31',
        imp: 742,
        inj: 466,
        rep0: 140,
        complete: true,
        status: 'validated',
        by: 'Sana Ferchichi',
        byAt: T('2026-11-03', '11:05'),
        at: T('2026-11-01')
    },
    {
        id: 'kel-09',
        siteId: 'dar-kelibia',
        client: 'Rania Toumi',
        site: 'Dar Kélibia',
        city: 'Kélibia',
        org: CB,
        start: '2026-09-01',
        end: '2026-10-31',
        imp: 598,
        inj: 351,
        rep0: 95,
        complete: false,
        measured: 58,
        total: 61,
        gapFrom: '2026-09-14',
        gapTo: '2026-09-16',
        status: 'provisional',
        at: T('2026-11-01')
    },
    {
        id: 'nab-09',
        siteId: 'residence-nabeul-centre',
        client: 'Syndic Ennour',
        site: 'Résidence Nabeul Centre',
        city: 'Nabeul',
        org: CB,
        start: '2026-09-01',
        end: '2026-10-31',
        imp: 1820,
        inj: 905,
        rep0: 210,
        complete: true,
        status: 'provisional',
        rejection: {
            by: 'Sana Ferchichi',
            at: T('2026-11-04', '10:00'),
            reason: 'REPORT de septembre à confirmer avec le syndic.'
        },
        at: T('2026-11-01')
    },
    {
        id: 'kel-07',
        siteId: 'dar-kelibia',
        client: 'Rania Toumi',
        site: 'Dar Kélibia',
        city: 'Kélibia',
        org: CB,
        start: '2026-07-01',
        end: '2026-08-31',
        imp: 690,
        inj: 405,
        rep0: 102,
        complete: true,
        status: 'validated',
        by: 'Med Trabelsi',
        byAt: T('2026-09-02', '10:15'),
        at: T('2026-09-01')
    },
    {
        id: 'kel-05',
        siteId: 'dar-kelibia',
        client: 'Rania Toumi',
        site: 'Dar Kélibia',
        city: 'Kélibia',
        org: CB,
        start: '2026-05-01',
        end: '2026-06-30',
        imp: 520,
        inj: 310,
        rep0: 64,
        complete: true,
        status: 'compared',
        by: 'Med Trabelsi',
        byAt: T('2026-07-02', '09:40'),
        real: 28.41,
        proof: 'facture-steg-mai-juin.jpg',
        at: T('2026-07-01')
    },
    {
        id: 'kai-09',
        siteId: 'atelier-kairouan-sud',
        client: 'Atelier Sud',
        site: 'Atelier Kairouan Sud',
        city: 'Kairouan',
        org: 'Kairouan PV Services',
        start: '2026-09-01',
        end: '2026-10-31',
        imp: 980,
        inj: 402,
        rep0: 35,
        complete: false,
        measured: 49,
        total: 61,
        gapFrom: '2026-10-20',
        gapTo: '2026-10-31',
        status: 'provisional',
        at: T('2026-11-01')
    },
    {
        id: 'sfx-09',
        siteId: 'centre-commercial-sfax-nord',
        client: 'Société Sfax Nord',
        site: 'Centre commercial Sfax Nord',
        city: 'Sfax',
        org: 'Djerba Sun Install',
        start: '2026-09-01',
        end: '2026-10-31',
        imp: 3150,
        inj: 1210,
        rep0: 0,
        complete: true,
        status: 'provisional',
        at: T('2026-11-01')
    }
];
const R = (o)=>({
        proof: null,
        invoiceNo: null,
        issuedAt: null,
        note: null,
        noteShort: null,
        reason: null,
        replacedAt: null,
        validatedAt: null,
        rejection: null,
        sessionNew: false,
        ...o
    });
_c1 = R;
const seedReports = [
    // Dar Kélibia — bill 01/09 → 31/10/2026
    R({
        id: 'rep-kel-0910-2',
        siteId: 'dar-kelibia',
        billStart: '2026-09-01',
        billEnd: '2026-10-31',
        version: 2,
        status: 'pending',
        kwh: 61,
        enteredBy: {
            kind: 'client',
            name: 'Rania Toumi'
        },
        at: T('2026-12-08', '20:31'),
        proof: 'facture-sept-oct.pdf'
    }),
    R({
        id: 'rep-kel-0910-1',
        siteId: 'dar-kelibia',
        billStart: '2026-09-01',
        billEnd: '2026-10-31',
        version: 1,
        status: 'validated',
        kwh: 58,
        enteredBy: {
            kind: 'client',
            name: 'Rania Toumi'
        },
        at: T('2026-11-11', '09:12'),
        proof: 'facture-sept-oct.pdf',
        invoiceNo: 'EX-1026-41502',
        issuedAt: '2026-11-10'
    }),
    R({
        id: 'rep-kel-0708-1',
        siteId: 'dar-kelibia',
        billStart: '2026-07-01',
        billEnd: '2026-08-31',
        version: 1,
        status: 'validated',
        kwh: 95,
        enteredBy: {
            kind: 'exploitant',
            name: 'Med Trabelsi'
        },
        at: T('2026-09-15', '10:00'),
        note: 'Cliente sans accès internet ce mois-là : facture lue au téléphone.',
        noteShort: 'Cliente sans accès internet ce mois-là'
    }),
    R({
        id: 'rep-kel-0506-2',
        siteId: 'dar-kelibia',
        billStart: '2026-05-01',
        billEnd: '2026-06-30',
        version: 2,
        status: 'validated',
        kwh: 102,
        enteredBy: {
            kind: 'client',
            name: 'Rania Toumi'
        },
        at: T('2026-07-14', '09:00'),
        reason: 'Erreur de saisie corrigée'
    }),
    R({
        id: 'rep-kel-0506-1',
        siteId: 'dar-kelibia',
        billStart: '2026-05-01',
        billEnd: '2026-06-30',
        version: 1,
        status: 'replaced',
        replacedByVersion: 2,
        kwh: 120,
        enteredBy: {
            kind: 'client',
            name: 'Rania Toumi'
        },
        at: T('2026-07-12', '18:20'),
        replacedAt: T('2026-07-14', '09:00')
    }),
    // Villa Hammamet
    R({
        id: 'rep-ham-0910-1',
        siteId: 'villa-hammamet',
        billStart: '2026-09-01',
        billEnd: '2026-10-31',
        version: 1,
        status: 'validated',
        kwh: 92,
        enteredBy: {
            kind: 'client',
            name: 'Famille Gharbi'
        },
        at: T('2026-11-09', '17:40')
    }),
    R({
        id: 'rep-ham-0708-1',
        siteId: 'villa-hammamet',
        billStart: '2026-07-01',
        billEnd: '2026-08-31',
        version: 1,
        status: 'validated',
        kwh: 140,
        enteredBy: {
            kind: 'client',
            name: 'Famille Gharbi'
        },
        at: T('2026-09-07', '12:10')
    }),
    // Résidence Nabeul Centre
    R({
        id: 'rep-nab-0708-1',
        siteId: 'residence-nabeul-centre',
        billStart: '2026-07-01',
        billEnd: '2026-08-31',
        version: 1,
        status: 'validated',
        kwh: 210,
        enteredBy: {
            kind: 'client',
            name: 'Syndic Ennour'
        },
        at: T('2026-09-06', '15:30')
    }),
    R({
        id: 'rep-nab-0910-0',
        siteId: 'residence-nabeul-centre',
        billStart: '2026-09-01',
        billEnd: '2026-10-31',
        version: null,
        status: 'todo',
        kwh: null,
        enteredBy: null,
        at: null
    })
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('bills', {
    estimates: seedEstimates,
    reports: seedReports
});
/* ───────────── helpers (pure) ───────────── */ const addDay = (iso)=>{
    const d = new Date(`${iso}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
};
function reportUsed(row, reports) {
    const prev = reports.filter((r)=>r.siteId === row.siteId && r.billEnd && addDay(r.billEnd) === row.start);
    if (!prev.length) return row.rep0 ?? 0;
    const ok = prev.filter((r)=>r.status === 'validated').sort((a, b)=>b.version - a.version)[0];
    return ok ? ok.kwh : 0; // no validated REPORT → nothing in the credit (never a guess)
}
function groupReports(reports, siteId) {
    const mine = reports.filter((r)=>r.siteId === siteId);
    const groups = [];
    for (const r of mine){
        let g = groups.find((x)=>x.billStart === r.billStart);
        if (!g) {
            g = {
                billStart: r.billStart,
                billEnd: r.billEnd,
                items: []
            };
            groups.push(g);
        }
        g.items.push(r);
    }
    return groups;
}
const pendingReport = (reports, siteId)=>reports.find((r)=>r.siteId === siteId && r.status === 'pending');
/* ───────────── actions (write to the store + audit) ───────────── */ const nowIso = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"];
const audit = (actor, role, action, target, detail = '')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action,
        target,
        detail
    });
function validateEstimate(id, who) {
    const row = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('bills').estimates.find((e)=>e.id === id);
    if (!row || row.status !== 'provisional' || !row.complete) return false; // an incomplete estimate can never be validated
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('bills', (s)=>({
            ...s,
            estimates: s.estimates.map((e)=>e.id === id ? {
                    ...e,
                    status: 'validated',
                    by: who.name,
                    byAt: nowIso(),
                    self: true,
                    rejection: null
                } : e)
        }));
    audit(who.name, who.role, 'Validation d’une estimation', `${row.client} · ${row.site}`, `${row.start} → ${row.end}`);
    return true;
}
function rejectEstimate(id, reason, who) {
    const row = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('bills').estimates.find((e)=>e.id === id);
    if (!row || row.status !== 'provisional') return false;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('bills', (s)=>({
            ...s,
            estimates: s.estimates.map((e)=>e.id === id ? {
                    ...e,
                    rejection: {
                        by: who.name,
                        at: nowIso(),
                        reason,
                        self: true
                    }
                } : e)
        }));
    audit(who.name, who.role, 'Rejet d’une estimation', `${row.client} · ${row.site}`, reason);
    return true;
}
function validateReport(id, who) {
    const rec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('bills').reports.find((r)=>r.id === id);
    if (!rec || rec.status !== 'pending') return null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('bills', (s)=>({
            ...s,
            reports: s.reports.map((r)=>{
                if (r.id === id) return {
                    ...r,
                    status: 'validated',
                    validatedAt: nowIso(),
                    validatedBy: who.name,
                    justNow: true
                };
                if (r.siteId === rec.siteId && r.billStart === rec.billStart && r.status === 'validated') return {
                    ...r,
                    status: 'replaced',
                    replacedAt: nowIso(),
                    replacedByVersion: rec.version
                };
                return r;
            })
        }));
    audit(who.name, who.role, 'Validation d’un REPORT', `${rec.siteId}`, `${rec.kwh} kWh · version ${rec.version}`);
    return rec;
}
function rejectReport(id, reason, who) {
    const rec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('bills').reports.find((r)=>r.id === id);
    if (!rec || rec.status !== 'pending') return null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('bills', (s)=>({
            ...s,
            reports: s.reports.map((r)=>r.id === id ? {
                    ...r,
                    status: 'rejected',
                    rejection: {
                        by: who.name,
                        at: nowIso(),
                        reason
                    }
                } : r)
        }));
    audit(who.name, who.role, 'Refus d’un REPORT', `${rec.siteId}`, reason);
    return rec;
}
function addReport({ siteId, billStart, billEnd, kwh, invoiceNo = null, issuedAt = null, proof = null, kind, name, note = null, role }) {
    const existing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('bills').reports.filter((r)=>r.siteId === siteId && r.billStart === billStart && r.version);
    const version = existing.reduce((m, r)=>Math.max(m, r.version), 0) + 1;
    const prevValidated = existing.find((r)=>r.status === 'validated');
    const rec = R({
        id: `rep-${siteId}-${Date.now()}`,
        siteId,
        billStart,
        billEnd,
        version,
        kwh,
        invoiceNo,
        issuedAt,
        proof,
        note,
        noteShort: note,
        enteredBy: {
            kind,
            name
        },
        at: nowIso(),
        sessionNew: true,
        status: kind === 'exploitant' ? 'validated' : 'pending'
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('bills', (s)=>({
            ...s,
            reports: [
                rec,
                ...s.reports.filter((r)=>!(r.status === 'todo' && r.siteId === siteId && r.billStart === billStart))
            ].map((r)=>kind === 'exploitant' && prevValidated && r.id === prevValidated.id ? {
                    ...r,
                    status: 'replaced',
                    replacedAt: nowIso(),
                    replacedByVersion: version
                } : r)
        }));
    audit(name, role, kind === 'exploitant' ? 'Saisie d’un REPORT pour le client' : 'Ajout d’un REPORT', siteId, `${kwh} kWh · version ${version}`);
    return rec;
}
function saveRealInvoice(id, amount, proof, who) {
    const row = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('bills').estimates.find((e)=>e.id === id);
    if (!row || !row.complete) return false;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('bills', (s)=>({
            ...s,
            estimates: s.estimates.map((e)=>e.id === id ? {
                    ...e,
                    status: 'compared',
                    real: amount,
                    proof: proof || null,
                    by: who.name,
                    byAt: nowIso()
                } : e)
        }));
    audit(who.name, who.role, 'Facture réelle saisie', `${row.client} · ${row.site}`, `${amount} DT`);
    return true;
}
const TODAY_ISO = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"];
const FIRST_TIME = {
    site: 'Maison Sidi Bou Saïd',
    inService: '2026-12-05',
    periodStart: '2026-12-01',
    periodEnd: '2027-01-31',
    measuredDays: 3,
    totalDays: 62
};
var _c, _c1;
__turbopack_context__.k.register(_c, "T");
__turbopack_context__.k.register(_c1, "R");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/client.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CHAT_SEED",
    ()=>CHAT_SEED,
    "REQUEST_STEPS",
    ()=>REQUEST_STEPS,
    "askHuman",
    ()=>askHuman,
    "assistantAnswer",
    ()=>assistantAnswer,
    "createRequest",
    ()=>createRequest,
    "requestTechnician",
    ()=>requestTechnician,
    "resolveRequest",
    ()=>resolveRequest
]);
// Client app (phone, dark glass) — fictitious data of Rania Toumi (client of « Cap Bon Énergie »).
// Texts that must follow the language are i18n KEYS (namespace `client`), resolved by the screens.
// Client-only module (calls defineSlice): never import it from server code.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
'use client';
;
;
;
/** the 2 installations of the client (design: « Dar Kélibia · 2 installations ») */ const INSTALLATIONS = [
    {
        id: 'dar-kelibia',
        name: 'Dar Kélibia',
        siteId: 'dar-kelibia',
        status: 'ok',
        live: {
            kw: 2.4,
            produced: 17.2,
            direct: 6.1,
            injected: 11.1,
            bought: 3.7
        },
        bill: {
            period: 'novDec',
            net: 92.3,
            saving: 122.3
        },
        maintenance: {
            next: {
                date: '2027-04-14',
                titleKey: 'maint.annual',
                descKey: 'maint.annualDesc',
                durationMin: 90
            },
            history: [
                {
                    id: 'mh-1',
                    date: '2026-12-07',
                    titleKey: 'maint.preventive',
                    noteKey: 'maint.notes.cleaned',
                    tech: 'Karim J.',
                    reportKey: 'maint.reports.preventive'
                },
                {
                    id: 'mh-2',
                    date: '2026-11-03',
                    titleKey: 'maint.repair',
                    noteKey: 'maint.notes.inverter',
                    reportKey: 'maint.reports.repair'
                },
                {
                    id: 'mh-3',
                    date: '2026-04-12',
                    titleKey: 'maint.annual',
                    noteKey: 'maint.notes.complete',
                    reportKey: 'maint.reports.annual'
                }
            ]
        }
    },
    {
        id: 'atelier-kelibia',
        name: 'Atelier Kélibia',
        siteId: null,
        status: 'ok',
        live: {
            kw: 0.8,
            produced: 6.4,
            direct: 3.0,
            injected: 3.4,
            bought: 4.1
        },
        bill: {
            period: 'novDec',
            net: 28.4,
            saving: 31.2
        },
        maintenance: {
            next: {
                date: '2027-05-20',
                titleKey: 'maint.annual',
                descKey: 'maint.annualDesc',
                durationMin: 60
            },
            history: [
                {
                    id: 'mh-4',
                    date: '2026-05-18',
                    titleKey: 'maint.annual',
                    noteKey: 'maint.notes.complete',
                    reportKey: 'maint.reports.annual'
                }
            ]
        }
    }
];
const S = (key, time, noteKey, extra = {})=>({
        key,
        time,
        noteKey,
        ...extra
    });
_c = S;
const REQUEST_STEPS = [
    'new',
    'guide',
    'assigned',
    'inprogress',
    'resolved',
    'closed'
];
const REQUESTS = [
    {
        id: 'TK-2026-1044',
        installationId: 'dar-kelibia',
        titleKey: 'requests.seed.production',
        openedOn: '2026-12-07',
        status: 'inprogress',
        current: 3,
        hasGuide: true,
        steps: {
            new: S('new', '11:05', 'requests.notes.alertReceived'),
            guide: S('guide', '11:05', 'requests.notes.guideSteps'),
            assigned: S('assigned', '11:40', 'requests.notes.techAssigned', {
                tech: 'Karim J.'
            }),
            inprogress: S('inprogress', '14:10', 'requests.notes.remoteAnalysis')
        },
        techRequested: false
    },
    {
        id: 'TK-2026-0987',
        installationId: 'dar-kelibia',
        titleKey: 'requests.seed.bill',
        openedOn: '2026-11-22',
        status: 'closed',
        current: 5,
        hasGuide: false,
        subKey: 'requests.sub.answeredBy',
        subOrg: 'Cap Bon Énergie',
        steps: {
            new: S('new', '09:12', 'requests.notes.createdByYou'),
            assigned: S('assigned', '09:40', 'requests.notes.techAssigned', {
                tech: 'Med T.'
            }),
            resolved: S('resolved', '10:25', 'requests.notes.answered'),
            closed: S('closed', '10:30', 'requests.notes.closed')
        },
        techRequested: false
    },
    {
        id: 'TK-2026-0941',
        installationId: 'dar-kelibia',
        titleKey: 'requests.seed.inverter',
        openedOn: '2026-11-03',
        status: 'resolved',
        current: 4,
        hasGuide: false,
        subKey: 'requests.sub.resolvedByYou',
        steps: {
            new: S('new', '07:58', 'requests.notes.alertReceived'),
            guide: S('guide', '07:58', 'requests.notes.guideSteps'),
            resolved: S('resolved', '08:20', 'requests.notes.resolvedByYou')
        },
        techRequested: false
    }
];
const SESSIONS = [
    {
        id: 's1',
        device: 'Chrome · Android',
        placeKey: 'sessions.places.kelibia',
        current: true,
        lastSeen: '2026-12-07T14:47:00+01:00'
    },
    {
        id: 's2',
        device: 'Safari · iPhone',
        placeKey: 'sessions.places.nabeul',
        current: false,
        lastSeen: '2026-12-05T19:20:00+01:00'
    },
    {
        id: 's3',
        device: 'Firefox · Windows',
        placeKey: 'sessions.places.tunis',
        current: false,
        lastSeen: '2026-11-28T08:05:00+01:00'
    }
];
const CHAT_SEED = [
    {
        id: 'm1',
        from: 'user',
        key: 'assistant.seed.q1',
        at: '15:02'
    },
    {
        id: 'm2',
        from: 'ai',
        key: 'assistant.seed.a1',
        values: {
            kwh: 12.8,
            other: 21
        }
    },
    {
        id: 'm3',
        from: 'user',
        key: 'assistant.seed.q2'
    },
    {
        id: 'm4',
        from: 'ai',
        key: 'assistant.seed.a2',
        values: {
            bill: 92.3
        },
        link: 'facture'
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('client', {
    profile: {
        name: 'Rania Toumi',
        firstName: 'Rania',
        initials: 'RT',
        email: 'toumi.r@exemple.tn',
        phone: '+216 20 123 456'
    },
    installations: INSTALLATIONS,
    activeId: 'dar-kelibia',
    aiEnabled: true,
    notifPrefs: {
        alerts: true,
        bill: true,
        monthly: false
    },
    requests: REQUESTS,
    alert: {
        id: 'TK-2026-1044',
        severity: 'minor',
        at: '2026-12-07T11:05:00+01:00',
        installationId: 'dar-kelibia'
    },
    chat: CHAT_SEED,
    sessions: SESSIONS,
    exports: []
});
// ───────── actions (write into the store) ─────────
const patchRequest = (id, fn)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('client', (s)=>({
            ...s,
            requests: s.requests.map((r)=>r.id === id ? fn(r) : r)
        }));
const nextTicketId = (s)=>`TK-2026-${1045 + s.requests.filter((r)=>r.createdHere).length}`;
function resolveRequest(id) {
    patchRequest(id, (r)=>({
            ...r,
            status: 'resolved',
            current: 4,
            subKey: 'requests.sub.resolvedByYou',
            steps: {
                ...r.steps,
                resolved: {
                    key: 'resolved',
                    time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtTime"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW"]),
                    noteKey: 'requests.notes.resolvedByYou'
                }
            }
        }));
}
function requestTechnician(id) {
    patchRequest(id, (r)=>({
            ...r,
            techRequested: true
        }));
}
function createRequest({ installationId, category, title, titleKey, description }) {
    let id;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('client', (s)=>{
        id = nextTicketId(s);
        const req = {
            id,
            installationId,
            category,
            title,
            titleKey,
            description,
            openedOn: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"].slice(0, 10),
            status: 'new',
            current: 0,
            hasGuide: false,
            createdHere: true,
            techRequested: false,
            steps: {
                new: {
                    key: 'new',
                    time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtTime"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW"]),
                    noteKey: 'requests.notes.createdByYou'
                }
            }
        };
        return {
            ...s,
            requests: [
                req,
                ...s.requests
            ]
        };
    });
    return id;
}
/** the assistant only ANSWERS (never executes anything): keyword → pre-written answer key */ const RULES = [
    {
        re: /(redémarr|redemarr|éteins|eteins|coupe|désactiv|desactiv|modifi|reset|restart|reboot|switch off|turn off|أعد تشغيل|أطفئ|اطفئ|غيّر|عدّل)/i,
        key: 'assistant.answers.noAction'
    },
    {
        re: /(entretien|maintenance|intervention|صيانة|موعد)/i,
        key: 'assistant.answers.maintenance',
        link: 'maintenances'
    },
    {
        re: /(factur|bill|dt\b|steg|ستاغ|فاتورة)/i,
        key: 'assistant.answers.bill',
        link: 'facture'
    },
    {
        re: /(product|produit|panneau|normal|solaire|solar|panel|إنتاج|ألواح|طبيعي)/i,
        key: 'assistant.answers.production'
    }
];
function assistantAnswer(text) {
    const r = RULES.find((x)=>x.re.test(text));
    return r ? {
        key: r.key,
        link: r.link
    } : {
        key: 'assistant.answers.fallback'
    };
}
function askHuman(installationId) {
    return createRequest({
        installationId,
        category: 'human',
        title: null,
        titleKey: 'requests.humanTitle',
        description: ''
    });
}
var _c;
__turbopack_context__.k.register(_c, "S");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/logs.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ACCESS_ADMIN",
    ()=>ACCESS_ADMIN,
    "ACCESS_EXPLOITANT",
    ()=>ACCESS_EXPLOITANT,
    "ACCESS_KPIS_SA",
    ()=>ACCESS_KPIS_SA,
    "ACCESS_SA",
    ()=>ACCESS_SA,
    "AUDIT_ADMIN",
    ()=>AUDIT_ADMIN,
    "AUDIT_ADMIN_DESIGN_COUNT",
    ()=>AUDIT_ADMIN_DESIGN_COUNT,
    "AUDIT_SA",
    ()=>AUDIT_SA,
    "AUDIT_SA_DESIGN_COUNT",
    ()=>AUDIT_SA_DESIGN_COUNT,
    "atToTs",
    ()=>atToTs,
    "dayOf",
    ()=>dayOf,
    "fmtLocal",
    ()=>fmtLocal,
    "inPeriod",
    ()=>inPeriod,
    "liveEntries",
    ()=>liveEntries,
    "toMs",
    ()=>toMs,
    "useLiveAudit",
    ()=>useLiveAudit
]);
// Mock data of the « logs » family: access history (login attempts) and audit log.
// The audit table also shows LIVE entries: everything written by logAudit() (slice « audit ») is merged on top.
// Pure functions + static rows live here (no slice of its own except the selected rows state kept in components).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/core.js [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const fmtLocal = (ts)=>`${ts.slice(8, 10)}/${ts.slice(5, 7)}/${ts.slice(0, 4)} ${ts.slice(11, 16)}`;
const dayOf = (ts)=>`${ts.slice(8, 10)}/${ts.slice(5, 7)}/${ts.slice(0, 4)}`;
const MIN = 60000;
const toMs = (ts)=>Date.parse(`${ts}:00Z`);
const iso = (ms)=>new Date(ms).toISOString().slice(0, 16);
// deterministic pseudo-random: the demo must look identical on every load
const lcg = (seed)=>{
    let s = seed;
    return ()=>{
        s = s * 16807 % 2147483647;
        return s / 2147483647;
    };
};
const pick = (r, list)=>list[Math.floor(r() * list.length)];
/* ───────────────────────── Historique d’accès ───────────────────────── */ // dev: [browser|'@app', os] — '@app' is translated (« Application »).
// result: success | failed | blocked | refused
const SA_DESIGN = [
    {
        ts: '2026-12-07T21:12',
        name: 'Sana Ferchichi',
        email: 's.ferchichi@capbon-energie.tn',
        role: 'admin',
        org: 'Cap Bon Énergie',
        result: 'success',
        ip: '197.15.42.10',
        dev: [
            'Chrome',
            'Windows'
        ],
        loc: 'Nabeul'
    },
    {
        ts: '2026-12-07T20:58',
        name: null,
        email: 'k.ouni@djerbasun.tn',
        role: 'admin',
        org: 'Djerba Sun Install',
        result: 'failed',
        repeated: true,
        ip: '41.226.11.7',
        dev: [
            'Firefox',
            'Linux'
        ],
        loc: 'Tunis'
    },
    {
        ts: '2026-12-07T20:57',
        name: null,
        email: 'k.ouni@djerbasun.tn',
        role: 'admin',
        org: 'Djerba Sun Install',
        result: 'blocked',
        ip: '41.226.11.7',
        dev: [
            'Firefox',
            'Linux'
        ],
        loc: 'Tunis'
    },
    {
        ts: '2026-12-07T18:02',
        name: 'Med Trabelsi',
        email: 'm.trabelsi@capbon-energie.tn',
        role: 'exploitant',
        org: 'Cap Bon Énergie',
        result: 'success',
        ip: '197.15.40.3',
        dev: [
            'Chrome',
            'Android'
        ],
        loc: 'Nabeul'
    },
    {
        ts: '2026-12-07T09:02',
        name: 'Mourad Hamdi',
        email: 'm.hamdi@gev.tn',
        role: 'admin',
        org: 'Gabès Énergie Verte',
        result: 'refused',
        ip: '196.203.5.2',
        dev: [
            'Safari',
            'iOS'
        ],
        loc: 'Gabès'
    },
    {
        ts: '2026-12-07T08:05',
        name: 'Karim Jebali',
        email: 'k.jebali@exemple.tn',
        role: 'technicien',
        org: 'Cap Bon Énergie',
        result: 'success',
        ip: '41.229.8.14',
        dev: [
            'Chrome',
            'Android'
        ],
        loc: 'Korba'
    }
];
const SA_POOL = [
    [
        'Sana Ferchichi',
        's.ferchichi@capbon-energie.tn',
        'admin',
        'Cap Bon Énergie',
        'Nabeul',
        '197.15.42.'
    ],
    [
        'Med Trabelsi',
        'm.trabelsi@capbon-energie.tn',
        'exploitant',
        'Cap Bon Énergie',
        'Nabeul',
        '197.15.40.'
    ],
    [
        'Anis Bouzid',
        'a.bouzid@capbon-energie.tn',
        'installateur',
        'Cap Bon Énergie',
        'Hammamet',
        '197.14.12.'
    ],
    [
        'Karim Jebali',
        'k.jebali@exemple.tn',
        'technicien',
        'Cap Bon Énergie',
        'Korba',
        '41.229.8.'
    ],
    [
        'Sami Bouaziz',
        's.bouaziz@exemple.tn',
        'technicien',
        'Cap Bon Énergie',
        'Nabeul',
        '41.229.9.'
    ],
    [
        'Kamel Ouni',
        'k.ouni@djerbasun.tn',
        'admin',
        'Djerba Sun Install',
        'Tunis',
        '41.226.11.'
    ],
    [
        'Hela Mansour',
        'h.mansour@djerbasun.tn',
        'exploitant',
        'Djerba Sun Install',
        'Djerba',
        '41.62.20.'
    ],
    [
        'Ines Gharsalli',
        'i.gharsalli@sahel-solaire.tn',
        'exploitant',
        'Sahel Solaire Services',
        'Sousse',
        '196.203.7.'
    ],
    [
        'Walid Tlili',
        'w.tlili@sahel-solaire.tn',
        'technicien',
        'Sahel Solaire Services',
        'Monastir',
        '196.203.8.'
    ],
    [
        'Mourad Hamdi',
        'm.hamdi@gev.tn',
        'admin',
        'Gabès Énergie Verte',
        'Gabès',
        '196.203.5.'
    ]
];
const BROWSERS = [
    [
        'Chrome',
        'Windows'
    ],
    [
        'Chrome',
        'Android'
    ],
    [
        'Firefox',
        'Linux'
    ],
    [
        'Safari',
        'iOS'
    ],
    [
        'Safari',
        'macOS'
    ],
    [
        'Edge',
        'Windows'
    ]
];
function genSaAccess(n) {
    const r = lcg(11);
    const out = [];
    let ms = toMs('2026-12-06T20:40');
    for(let i = 0; i < n; i++){
        ms -= (25 + Math.floor(r() * 330)) * MIN;
        const [name, email, role, org, loc, ipp] = pick(r, SA_POOL);
        const roll = r();
        const result = roll < 0.8 ? 'success' : roll < 0.92 ? 'failed' : roll < 0.97 ? 'blocked' : 'refused';
        out.push({
            ts: iso(ms),
            name: result === 'failed' && r() < 0.5 ? null : name,
            email,
            role,
            org,
            result,
            repeated: result === 'failed' && r() < 0.3,
            ip: ipp + (1 + Math.floor(r() * 250)),
            dev: pick(r, BROWSERS),
            loc
        });
    }
    return out;
}
const ACCESS_SA = [
    ...SA_DESIGN,
    ...genSaAccess(46)
].map(_c = (x, i)=>({
        id: `as-${i + 1}`,
        ...x
    }));
_c1 = ACCESS_SA;
const ADMIN_DESIGN = [
    {
        ts: '2026-12-08T08:41',
        name: 'Sana Ferchichi',
        email: 's.ferchichi@exemple.tn',
        role: 'admin',
        dev: [
            'Chrome',
            'Windows'
        ],
        ip: '196.203.•••.12',
        result: 'success'
    },
    {
        ts: '2026-12-08T07:58',
        name: 'Rami Jlassi',
        email: 'r.jlassi@exemple.tn',
        role: 'technicien',
        dev: [
            '@app',
            'Android'
        ],
        ip: '41.226.•••.87',
        result: 'success'
    },
    {
        ts: '2026-12-07T22:13',
        name: null,
        email: 'k.ayed@exemple.tn',
        role: null,
        dev: [
            'Firefox',
            'Linux'
        ],
        ip: '102.157.•••.4',
        result: 'failed'
    },
    {
        ts: '2026-12-07T22:12',
        name: null,
        email: 'k.ayed@exemple.tn',
        role: null,
        dev: [
            'Firefox',
            'Linux'
        ],
        ip: '102.157.•••.4',
        result: 'failed'
    },
    {
        ts: '2026-12-07T22:12',
        name: null,
        email: 'k.ayed@exemple.tn',
        role: null,
        dev: [
            'Firefox',
            'Linux'
        ],
        ip: '102.157.•••.4',
        result: 'blocked'
    },
    {
        ts: '2026-12-07T18:05',
        name: 'Med Trabelsi',
        email: 'm.trabelsi@exemple.tn',
        role: 'exploitant',
        dev: [
            'Safari',
            'macOS'
        ],
        ip: '196.203.•••.40',
        result: 'success'
    },
    {
        ts: '2026-12-07T09:30',
        name: 'Anis Bouzid',
        email: 'a.bouzid@exemple.tn',
        role: 'installateur',
        dev: [
            'Chrome',
            'Android'
        ],
        ip: '197.14.•••.221',
        result: 'success'
    },
    {
        ts: '2026-12-06T19:47',
        name: 'Famille Gharbi',
        email: 'gharbi@exemple.tn',
        role: 'client',
        dev: [
            '@app',
            'iOS'
        ],
        ip: '41.62.•••.9',
        result: 'success',
        clientOnly: true
    }
];
const ADMIN_POOL = [
    [
        'Sana Ferchichi',
        's.ferchichi@exemple.tn',
        'admin',
        '196.203.•••.',
        true
    ],
    [
        'Rami Jlassi',
        'r.jlassi@exemple.tn',
        'technicien',
        '41.226.•••.',
        true
    ],
    [
        'Karim Jebali',
        'k.jebali@exemple.tn',
        'technicien',
        '41.229.•••.',
        true
    ],
    [
        'Sami Bouaziz',
        's.bouaziz@exemple.tn',
        'technicien',
        '41.229.•••.',
        true
    ],
    [
        'Med Trabelsi',
        'm.trabelsi@exemple.tn',
        'exploitant',
        '196.203.•••.',
        true
    ],
    [
        'Anis Bouzid',
        'a.bouzid@exemple.tn',
        'installateur',
        '197.14.•••.',
        true
    ],
    [
        'Famille Gharbi',
        'gharbi@exemple.tn',
        'client',
        '41.62.•••.',
        false
    ],
    [
        'Famille Mabrouk',
        'mabrouk.h@exemple.tn',
        'client',
        '41.62.•••.',
        false
    ]
];
function genAdminAccess(n) {
    const r = lcg(23);
    const out = [];
    let ms = toMs('2026-12-01T08:10');
    for(let i = 0; i < n; i++){
        ms -= (60 + Math.floor(r() * 1000)) * MIN;
        const [name, email, role, ipp, team] = pick(r, ADMIN_POOL);
        const roll = r();
        const result = roll < 0.88 ? 'success' : roll < 0.97 ? 'failed' : 'blocked';
        out.push({
            ts: iso(ms),
            name: result === 'failed' && r() < 0.4 ? null : name,
            email,
            role: result === 'failed' && !name ? role : role,
            dev: pick(r, BROWSERS).map((v, k)=>k === 0 && r() < 0.25 ? '@app' : v),
            ip: ipp + (1 + Math.floor(r() * 250)),
            result,
            clientOnly: !team
        });
    }
    return out;
}
const ACCESS_ADMIN = [
    ...ADMIN_DESIGN,
    ...genAdminAccess(34)
].map(_c2 = (x, i)=>({
        id: `aa-${i + 1}`,
        ...x
    }));
_c3 = ACCESS_ADMIN;
const ACCESS_EXPLOITANT = ACCESS_ADMIN.filter(_c4 = (x)=>!x.clientOnly && x.role !== 'admin');
_c5 = ACCESS_EXPLOITANT;
const ACCESS_KPIS_SA = {
    ok: 486,
    failed: 37,
    blocked: 2,
    refused: 5,
    refusedOrg: 'Gabès Énergie Verte'
};
/* ───────────────────────── Journal d’audit ───────────────────────── */ // Super Admin view. action = key under logs:audit.act ; reason = key under logs:audit.reasons (or null)
const SAD = [
    {
        ts: '2026-12-07T21:20',
        author: 'Yassine B.',
        authorKind: 'sa',
        org: 'Cap Bon Énergie',
        cat: 'organisation',
        action: 'extendTrial',
        obj: 'Cap Bon Énergie',
        reason: 'awaitingPo',
        ip: '197.15.1.4',
        sentence: 'extend',
        before: [
            {
                k: 'endTrial',
                date: '08/12/2026'
            },
            {
                k: 'statusTrial'
            }
        ],
        after: [
            {
                k: 'endTrial',
                date: '12/12/2026'
            },
            {
                k: 'statusTrial'
            }
        ],
        req: 'req-7f3a21'
    },
    {
        ts: '2026-12-07T19:40',
        author: 'Yassine B.',
        authorKind: 'sa',
        org: 'Cap Bon Énergie',
        cat: 'source',
        action: 'verifySource',
        obj: 'PZ-0194',
        reason: null,
        ip: '197.15.1.4',
        sentence: 'verify',
        req: 'req-7f3a1c'
    },
    {
        ts: '2026-12-07T16:12',
        author: 'Sana Ferchichi',
        authorKind: 'admin',
        org: 'Cap Bon Énergie',
        cat: 'user',
        action: 'invited',
        obj: 'Karim Jebali',
        reason: null,
        ip: '197.15.42.10',
        sentence: 'invite',
        req: 'req-7f39d8'
    },
    {
        ts: '2026-12-07T11:35',
        author: null,
        authorKind: 'system',
        org: 'Cap Bon Énergie',
        cat: 'data',
        action: 'lossDetected',
        obj: 'Villa Hammamet',
        reason: null,
        ip: null,
        sentence: 'loss',
        req: null
    },
    {
        ts: '2026-12-02T10:05',
        author: 'Amira K.',
        authorKind: 'sa',
        org: 'Gabès Énergie Verte',
        cat: 'organisation',
        action: 'suspended',
        obj: 'Gabès Énergie Verte',
        reason: 'orgRequest',
        ip: '197.15.1.9',
        sentence: 'suspend',
        before: [
            {
                k: 'statusActive'
            }
        ],
        after: [
            {
                k: 'statusSuspended'
            }
        ],
        req: 'req-7d1e40'
    },
    {
        ts: '2026-11-28T00:00',
        author: null,
        authorKind: 'system',
        org: 'Kairouan PV Services',
        cat: 'organisation',
        action: 'readOnly',
        obj: 'Kairouan PV Services',
        reason: 'trialEnded',
        ip: null,
        sentence: 'readonly',
        before: [
            {
                k: 'statusTrial'
            }
        ],
        after: [
            {
                k: 'statusReadOnly'
            }
        ],
        req: null
    }
];
function genSaAudit() {
    const out = [];
    const T = [
        [
            '2026-11-26T15:20',
            'Yassine B.',
            'sa',
            'Djerba Sun Install',
            'organisation',
            'activated',
            'Djerba Sun Install',
            'customerCall',
            'readonly'
        ],
        [
            '2026-11-24T09:48',
            'Amira K.',
            'sa',
            'Sahel Solaire Services',
            'organisation',
            'extendTrial',
            'Sahel Solaire Services',
            'awaitingPo',
            'extend'
        ],
        [
            '2026-11-21T17:02',
            'Sana Ferchichi',
            'admin',
            'Cap Bon Énergie',
            'user',
            'invited',
            'Sami Bouaziz',
            null,
            'invite'
        ],
        [
            '2026-11-19T11:15',
            null,
            'system',
            'Djerba Sun Install',
            'data',
            'lossDetected',
            'Villa Djerba',
            null,
            'loss'
        ],
        [
            '2026-11-17T08:30',
            'Yassine B.',
            'sa',
            'Cap Bon Énergie',
            'source',
            'verifySource',
            'PZ-0188',
            null,
            'verify'
        ],
        [
            '2026-11-14T14:12',
            'Amira K.',
            'sa',
            'Gabès Énergie Verte',
            'organisation',
            'reactivated',
            'Gabès Énergie Verte',
            'orgRequest',
            'readonly'
        ],
        [
            '2026-11-12T10:44',
            'Med Trabelsi',
            'exploitant',
            'Cap Bon Énergie',
            'user',
            'invited',
            'Rami Jlassi',
            null,
            'invite'
        ],
        [
            '2026-11-09T16:05',
            null,
            'system',
            'Sahel Solaire Services',
            'data',
            'lossDetected',
            'Hôtel Sousse Palm',
            null,
            'loss'
        ],
        [
            '2026-11-06T09:20',
            'Yassine B.',
            'sa',
            'Djerba Sun Install',
            'source',
            'verifySource',
            'PZ-0171',
            null,
            'verify'
        ],
        [
            '2026-11-04T13:37',
            'Amira K.',
            'sa',
            'Kairouan PV Services',
            'organisation',
            'extendTrial',
            'Kairouan PV Services',
            'awaitingPo',
            'extend'
        ]
    ];
    T.forEach((x, i)=>out.push({
            ts: x[0],
            author: x[1],
            authorKind: x[2],
            org: x[3],
            cat: x[4],
            action: x[5],
            obj: x[6],
            reason: x[7],
            ip: x[2] === 'system' ? null : `197.15.1.${10 + i}`,
            sentence: x[8],
            req: x[2] === 'system' ? null : `req-${(0x7a0000 + i * 4097).toString(16)}`
        }));
    return out;
}
const AUDIT_SA = [
    ...SAD,
    ...genSaAudit()
].map(_c6 = (x, i)=>({
        id: `sa-${i + 1}`,
        ...x
    }));
_c7 = AUDIT_SA;
const AUDIT_SA_DESIGN_COUNT = SAD.length;
// Admin client view. type = key under logs:audit.type ; objKind = logs:audit.obj ; detail = { k:'change', label, from, to } | { k:'text', key, ... }
const AD = [
    {
        ts: '2026-12-08T08:52',
        user: 'Sana Ferchichi',
        type: 'modification',
        objKind: 'site',
        objName: 'Dar Kélibia',
        detail: {
            k: 'change',
            label: 'power',
            from: '5 kWc',
            to: '6 kWc'
        }
    },
    {
        ts: '2026-12-07T16:20',
        user: 'Med Trabelsi',
        type: 'affectation',
        objKind: 'ticket',
        objName: 'TK-2026-1043',
        detail: {
            k: 'change',
            label: 'technician',
            from: '—',
            to: 'Rami Jlassi'
        }
    },
    {
        ts: '2026-12-07T15:02',
        user: 'Sana Ferchichi',
        type: 'invitation',
        objKind: 'user',
        objName: null,
        detail: {
            k: 'text',
            key: 'inviteSent',
            email: 'k.ayed@exemple.tn',
            roleKey: 'technicien'
        }
    },
    {
        ts: '2026-12-06T11:15',
        user: 'Med Trabelsi',
        type: 'validation',
        objKind: 'mes',
        objName: 'Atelier Menzel Temime',
        detail: {
            k: 'text',
            key: 'commissioned'
        }
    },
    {
        ts: '2026-12-05T10:41',
        user: 'Sana Ferchichi',
        type: 'parametre',
        objKind: 'ai',
        objName: null,
        detail: {
            k: 'change',
            label: 'installers',
            from: '@enabled',
            to: '@disabled'
        }
    },
    {
        ts: '2026-12-04T17:30',
        user: '@stark',
        type: 'statut',
        objKind: 'organisation',
        objName: null,
        detail: {
            k: 'change',
            label: 'trialEnd',
            from: '04/12',
            to: '08/12'
        }
    },
    {
        ts: '2026-12-03T09:12',
        user: 'Anis Bouzid',
        type: 'creation',
        objKind: 'site',
        objName: 'Kiosque Soliman',
        detail: {
            k: 'text',
            key: 'siteCreated'
        }
    },
    {
        ts: '2026-12-01T06:00',
        user: '@system',
        type: 'automatique',
        objKind: 'reports',
        objName: null,
        detail: {
            k: 'text',
            key: 'monthlyReport'
        }
    },
    // older than 30 days (visible with 90 days / 12 months)
    {
        ts: '2026-11-05T14:25',
        user: 'Med Trabelsi',
        type: 'validation',
        objKind: 'mes',
        objName: 'Ferme Grombalia',
        detail: {
            k: 'text',
            key: 'commissioned'
        }
    },
    {
        ts: '2026-11-03T10:10',
        user: 'Sana Ferchichi',
        type: 'modification',
        objKind: 'site',
        objName: 'Maison Korba',
        detail: {
            k: 'change',
            label: 'power',
            from: '8 kWc',
            to: '10 kWc'
        }
    },
    {
        ts: '2026-10-29T16:40',
        user: 'Anis Bouzid',
        type: 'creation',
        objKind: 'site',
        objName: 'Atelier Menzel Temime',
        detail: {
            k: 'text',
            key: 'siteCreated'
        }
    },
    {
        ts: '2026-10-22T09:03',
        user: 'Sana Ferchichi',
        type: 'invitation',
        objKind: 'user',
        objName: null,
        detail: {
            k: 'text',
            key: 'inviteSent',
            email: 'r.jlassi@exemple.tn',
            roleKey: 'technicien'
        }
    },
    {
        ts: '2026-10-15T11:55',
        user: 'Med Trabelsi',
        type: 'affectation',
        objKind: 'ticket',
        objName: 'TK-2026-0987',
        detail: {
            k: 'change',
            label: 'technician',
            from: '—',
            to: 'Karim Jebali'
        }
    },
    {
        ts: '2026-10-08T08:30',
        user: '@system',
        type: 'automatique',
        objKind: 'reports',
        objName: null,
        detail: {
            k: 'text',
            key: 'monthlyReport'
        }
    }
];
const AUDIT_ADMIN = AD.map(_c8 = (x, i)=>({
        id: `ad-${i + 1}`,
        ...x
    }));
_c9 = AUDIT_ADMIN;
const AUDIT_ADMIN_DESIGN_COUNT = 8;
function atToTs(at) {
    const m = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})/.exec(at || '');
    return m ? `${m[3]}-${m[2]}-${m[1]}T${m[4]}:${m[5]}` : '2026-12-07T14:47';
}
function liveEntries(audit) {
    return (audit || []).map((e, i, arr)=>{
        const raw = String(e.action || '');
        const type = raw.startsWith('#') ? raw.slice(1) : /^export/i.test(raw) ? 'export' : 'autre';
        return {
            id: `live-${e.id}`,
            live: true,
            ts: atToTs(e.at),
            sortKey: `9${String(arr.length - i).padStart(6, '0')}`,
            actor: e.actor,
            role: e.role,
            type,
            actionText: raw.startsWith('#') ? '' : raw,
            target: e.target,
            detail: e.detail || ''
        };
    });
}
function useLiveAudit() {
    _s();
    const [audit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"])('audit');
    return liveEntries(audit);
}
_s(useLiveAudit, "f3BiLGzmmlYb4szR6SNC6IzpsDU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"]
    ];
});
/* ───────── period windows ───────── */ const WINDOW_MS = {
    h24: 24 * 60 * MIN,
    d7: 7 * 24 * 60 * MIN,
    d30: 30 * 24 * 60 * MIN,
    d90: 90 * 24 * 60 * MIN,
    y1: 365 * 24 * 60 * MIN
};
function inPeriod(ts, period, refTs) {
    if (!period || !WINDOW_MS[period]) return true;
    return toMs(refTs) - toMs(ts) <= WINDOW_MS[period];
}
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "ACCESS_SA$[...SA_DESIGN, ...genSaAccess(46)].map");
__turbopack_context__.k.register(_c1, "ACCESS_SA");
__turbopack_context__.k.register(_c2, "ACCESS_ADMIN$[...ADMIN_DESIGN, ...genAdminAccess(34)].map");
__turbopack_context__.k.register(_c3, "ACCESS_ADMIN");
__turbopack_context__.k.register(_c4, "ACCESS_EXPLOITANT$ACCESS_ADMIN.filter");
__turbopack_context__.k.register(_c5, "ACCESS_EXPLOITANT");
__turbopack_context__.k.register(_c6, "AUDIT_SA$[...SAD, ...genSaAudit()].map");
__turbopack_context__.k.register(_c7, "AUDIT_SA");
__turbopack_context__.k.register(_c8, "AUDIT_ADMIN$AD.map");
__turbopack_context__.k.register(_c9, "AUDIT_ADMIN");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/technicien.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TECH_ID",
    ()=>TECH_ID,
    "TECH_ORGS",
    ()=>TECH_ORGS,
    "acceptInvitation",
    ()=>acceptInvitation,
    "declineInvitation",
    ()=>declineInvitation,
    "startTask",
    ()=>startTask,
    "switchOrg",
    ()=>switchOrg,
    "techAnswer",
    ()=>techAnswer
]);
// Technicien app (phone, light glass) — fictitious data of Karim Jebali (technician of « Cap Bon Énergie »
// and « Djerba Sun Install »). Texts that must follow the language are i18n KEYS (namespace `technicien`).
// Client-only module (calls defineSlice): never import it from server code.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
'use client';
;
const TECH_ORGS = {
    'cap-bon-energie': {
        exploitant: 'Med Trabelsi'
    },
    'djerba-sun-install': {
        exploitant: 'Karim Ouni'
    },
    'sahel-solaire-services': {
        exploitant: 'Lotfi Dridi'
    }
};
/** today's tasks (lun. 07/12/2026) — scoped by organisation AND by the technician's site perimeter */ const TASKS = [
    {
        id: 'int-2041',
        orgId: 'cap-bon-energie',
        siteId: 'maison-korba',
        time: '14:30',
        severity: 'critical',
        status: 'todo',
        titleKey: 'tasks.titles.isolation',
        addressKey: 'tasks.addresses.korba'
    },
    {
        id: 'int-2042',
        orgId: 'cap-bon-energie',
        siteId: 'villa-hammamet',
        time: '16:00',
        severity: 'major',
        status: 'todo',
        titleKey: 'tasks.titles.meters',
        addressKey: 'tasks.addresses.hammamet'
    },
    {
        id: 'int-2043',
        orgId: 'cap-bon-energie',
        siteId: 'dar-kelibia',
        time: '10:00',
        severity: 'done',
        status: 'done',
        doneAt: '11:20',
        titleKey: 'tasks.titles.mnt',
        addressKey: 'tasks.addresses.kelibia'
    }
];
const DONE_THIS_MONTH = [
    {
        id: 'd1',
        date: '2026-12-07',
        siteId: 'dar-kelibia',
        titleKey: 'tasks.titles.mnt'
    },
    {
        id: 'd2',
        date: '2026-12-04',
        siteId: 'residence-nabeul-centre',
        titleKey: 'tasks.titles.inverterCheck'
    },
    {
        id: 'd3',
        date: '2026-12-02',
        siteId: 'maison-korba',
        titleKey: 'tasks.titles.meterReading'
    },
    {
        id: 'd4',
        date: '2026-12-01',
        siteId: 'villa-hammamet',
        titleKey: 'tasks.titles.mnt'
    }
];
const DOCS = [
    {
        id: 'doc-1',
        titleKey: 'docs.inverters',
        size: '1,2 Mo'
    },
    {
        id: 'doc-2',
        titleKey: 'docs.diagrams',
        size: '3,4 Mo'
    },
    {
        id: 'doc-3',
        titleKey: 'docs.checklist',
        size: '0,3 Mo'
    }
];
const SESSIONS = [
    {
        id: 's1',
        device: 'Chrome · Android',
        placeKey: 'sessions.places.korba',
        current: true,
        lastSeen: '2026-12-07T14:47:00+01:00'
    },
    {
        id: 's2',
        device: 'Safari · iPhone',
        placeKey: 'sessions.places.nabeul',
        current: false,
        lastSeen: '2026-12-06T18:10:00+01:00'
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('technicien', {
    tasks: TASKS,
    doneThisMonth: DONE_THIS_MONTH,
    doneCount: 18,
    /** days off (ISO) — « Absent le 24/12 » */ absences: [
        {
            id: 'a1',
            date: '2026-12-24',
            reasonKey: 'availability.reasons.leave'
        }
    ],
    docs: DOCS,
    prefs: {
        offline: true,
        offlineAt: '07:40',
        notifCritical: true,
        notifTasks: true
    },
    /** pending invitation to join another organisation's team */ invitation: {
        orgId: 'sahel-solaire-services',
        name: 'Sahel Solaire Services'
    },
    sessions: SESSIONS,
    chat: [],
    profile: {
        name: 'Karim Jebali',
        initials: 'KJ',
        email: 'k.jebali@exemple.tn',
        phone: '+216 22 456 789'
    }
});
const TECH_ID = 'u-karim';
function switchOrg(orgId) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('people', (list)=>list.map((p)=>p.id === TECH_ID ? {
                ...p,
                orgId
            } : p));
}
function acceptInvitation() {
    let joined = null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('technicien', (s)=>{
        joined = s.invitation;
        return {
            ...s,
            invitation: null
        };
    });
    if (joined) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('people', (list)=>list.map((p)=>p.id === TECH_ID ? {
                ...p,
                orgIds: [
                    ...new Set([
                        ...p.orgIds || [
                            p.orgId
                        ],
                        joined.orgId
                    ])
                ]
            } : p));
    return joined;
}
function declineInvitation() {
    let declined = null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('technicien', (s)=>{
        declined = s.invitation;
        return {
            ...s,
            invitation: null
        };
    });
    return declined;
}
function startTask(id) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('technicien', (s)=>({
            ...s,
            tasks: s.tasks.map((x)=>x.id === id && x.status === 'todo' ? {
                    ...x,
                    status: 'inprogress'
                } : x)
        }));
}
/** the assistant only ANSWERS (never executes anything) */ const RULES = [
    {
        re: /(redémarr|redemarr|éteins|eteins|coupe|désactiv|desactiv|modifi|reset|restart|reboot|switch off|turn off|أعد تشغيل|أطفئ|اطفئ|عدّل)/i,
        key: 'assistant.answers.noAction'
    },
    {
        re: /(isolement|insulation|défaut|defaut|fault|عزل|خلل)/i,
        key: 'assistant.answers.isolation'
    },
    {
        re: /(onduleur|inverter|voyant|led|عاكس)/i,
        key: 'assistant.answers.inverter'
    }
];
function techAnswer(text) {
    const r = RULES.find((x)=>x.re.test(text));
    return {
        key: r ? r.key : 'assistant.answers.fallback'
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1ojg8_2gwuth6._.js.map