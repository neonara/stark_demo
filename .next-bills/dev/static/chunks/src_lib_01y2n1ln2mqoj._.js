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
}),"[project]/src/lib/energy.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Fixed series colours + helpers that enforce « missing data is NEVER zero ».
__turbopack_context__.s([
    "SERIES",
    ()=>SERIES,
    "SERIES_COLORS",
    ()=>SERIES_COLORS,
    "isMissing",
    ()=>isMissing,
    "sumWithGaps",
    ()=>sumWithGaps,
    "withGaps",
    ()=>withGaps
]);
const SERIES = {
    production: {
        color: '#3f65ae',
        key: 'production'
    },
    consommation: {
        color: '#f6c344',
        key: 'consumption'
    },
    autoconsommation: {
        color: '#168760',
        key: 'selfConsumption'
    },
    injection: {
        color: '#7f64c5',
        key: 'injection'
    },
    complementSteg: {
        color: '#c3454e',
        key: 'stegSupplement'
    }
};
const SERIES_COLORS = Object.fromEntries(_c1 = Object.entries(SERIES).map(_c = ([k, v])=>[
        k,
        v.color
    ]));
_c2 = SERIES_COLORS;
const isMissing = (v)=>v === null || v === undefined || Number.isNaN(v);
function sumWithGaps(values) {
    let total = 0, present = 0, missing = 0;
    for (const v of values){
        if (isMissing(v)) missing += 1;
        else {
            total += v;
            present += 1;
        }
    }
    return {
        total: present ? total : null,
        missing,
        count: values.length,
        present
    };
}
const withGaps = (rows, keys)=>rows.map((r)=>({
            ...r,
            ...Object.fromEntries(keys.map((k)=>[
                    k,
                    isMissing(r[k]) ? null : r[k]
                ]))
        }));
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "SERIES_COLORS$Object.fromEntries$Object.entries(SERIES).map");
__turbopack_context__.k.register(_c1, "SERIES_COLORS$Object.fromEntries");
__turbopack_context__.k.register(_c2, "SERIES_COLORS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_lib_01y2n1ln2mqoj._.js.map