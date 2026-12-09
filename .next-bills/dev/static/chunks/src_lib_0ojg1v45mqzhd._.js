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
})]);})()

//# sourceMappingURL=src_lib_0ojg1v45mqzhd._.js.map