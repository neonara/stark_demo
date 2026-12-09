(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/mocks/admin.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AI_CONVERSATIONS",
    ()=>AI_CONVERSATIONS,
    "AI_STATS",
    ()=>AI_STATS,
    "ATTACH_ROLES",
    ()=>ATTACH_ROLES,
    "DAILY_90",
    ()=>DAILY_90,
    "DAILY_RANGE_MAX",
    ()=>DAILY_RANGE_MAX,
    "DAILY_RANGE_MIN",
    ()=>DAILY_RANGE_MIN,
    "DASH",
    ()=>DASH,
    "DAY_NOW_INDEX",
    ()=>DAY_NOW_INDEX,
    "ORG_DETAILS",
    ()=>ORG_DETAILS,
    "ORG_USERS",
    ()=>ORG_USERS,
    "RTL_PREVIEW_BARS",
    ()=>RTL_PREVIEW_BARS,
    "TECHNICIANS_ELSEWHERE",
    ()=>TECHNICIANS_ELSEWHERE,
    "daySeries",
    ()=>daySeries,
    "monthSeries",
    ()=>monthSeries,
    "rangeSeries",
    ()=>rangeSeries,
    "weekSeries",
    ()=>weekSeries,
    "yearSeries",
    ()=>yearSeries
]);
// Mock data of the « admin » family: organisation users, AI settings, dashboard figures.
// Registers its slices when imported (import '@/mocks/admin').
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
'use client';
;
const ORG_USERS = [
    {
        id: 'ou-sana',
        name: 'Sana Ferchichi',
        email: 's.ferchichi@capbon-energie.tn',
        role: 'admin',
        attachedId: null,
        status: 'active',
        lastLogin: 'now'
    },
    {
        id: 'ou-med',
        name: 'Med Trabelsi',
        email: 'm.trabelsi@capbon-energie.tn',
        role: 'exploitant',
        attachedId: 'ou-sana',
        status: 'active',
        lastLogin: '07/12 09:12'
    },
    {
        id: 'ou-anis',
        name: 'Anis Bouzid',
        email: 'a.bouzid@capbon-energie.tn',
        role: 'installateur',
        attachedId: 'ou-med',
        status: 'active',
        lastLogin: '06/12 17:40'
    },
    {
        id: 'ou-leila',
        name: 'Leila Hammami',
        email: 'l.hammami@capbon-energie.tn',
        role: 'installateur',
        attachedId: 'ou-med',
        status: 'invited',
        lastLogin: null
    },
    {
        id: 'ou-karim',
        name: 'Karim Jebali',
        email: 'k.jebali@exemple.tn',
        role: 'technicien',
        attachedId: 'ou-med',
        status: 'active',
        lastLogin: '07/12 08:05'
    },
    {
        id: 'ou-nizar',
        name: 'Nizar Belhaj',
        email: 'n.belhaj@exemple.tn',
        role: 'technicien',
        attachedId: 'ou-med',
        status: 'disabled',
        lastLogin: '12/11 15:22'
    },
    {
        id: 'ou-gharbi',
        name: 'Famille Gharbi',
        email: 'gharbi.f@exemple.tn',
        role: 'client',
        attachedId: 'ou-anis',
        status: 'active',
        lastLogin: '05/12 20:31'
    },
    {
        id: 'ou-mabrouk',
        name: 'Famille Mabrouk',
        email: 'mabrouk.h@exemple.tn',
        role: 'client',
        attachedId: 'ou-anis',
        status: 'active',
        lastLogin: '07/12 13:02'
    },
    {
        id: 'ou-sami',
        name: 'Sami Bouaziz',
        email: 's.bouaziz@exemple.tn',
        role: 'technicien',
        attachedId: 'ou-med',
        status: 'active',
        lastLogin: '07/12 07:48'
    },
    {
        id: 'ou-rania',
        name: 'Rania Toumi',
        email: 'r.toumi@exemple.tn',
        role: 'client',
        attachedId: 'ou-anis',
        status: 'active',
        lastLogin: '07/12 12:10'
    },
    {
        id: 'ou-ennour',
        name: 'Syndic Ennour',
        email: 'syndic.ennour@exemple.tn',
        role: 'client',
        attachedId: 'ou-anis',
        status: 'active',
        lastLogin: '04/12 18:22'
    },
    {
        id: 'ou-ammar',
        name: 'Ferme Ben Ammar',
        email: 'ferme.benammar@exemple.tn',
        role: 'client',
        attachedId: 'ou-anis',
        status: 'active',
        lastLogin: '03/12 09:41'
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('orgUsers', ORG_USERS);
const TECHNICIANS_ELSEWHERE = [
    'k.jebali@exemple.tn',
    'h.mansour@exemple.tn',
    'w.tlili@exemple.tn'
];
const ATTACH_ROLES = {
    exploitant: [
        'admin'
    ],
    installateur: [
        'exploitant'
    ],
    technicien: [
        'exploitant'
    ],
    client: [
        'installateur'
    ]
};
/* ───────── IA de mon organisation ───────── */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('aiSettings', {
    enabled: true,
    roles: {
        admin: true,
        exploitant: true,
        technicien: true,
        installateur: false,
        client: true
    },
    lang: 'fr'
});
const AI_STATS = {
    questions: 214,
    users: 9,
    handed: 11,
    handedPct: 5,
    refusedClients: 3,
    totalClients: 26
};
const AI_CONVERSATIONS = [
    {
        id: 'c1',
        user: 'Sana Ferchichi',
        at: '07/12 13:12',
        q: 'c1q',
        a: 'c1a',
        handed: false
    },
    {
        id: 'c2',
        user: 'Med Trabelsi',
        at: '07/12 11:40',
        q: 'c2q',
        a: 'c2a',
        handed: false
    },
    {
        id: 'c3',
        user: 'Anis Bouzid',
        at: '06/12 17:05',
        q: 'c3q',
        a: 'c3a',
        handed: true
    },
    {
        id: 'c4',
        user: 'Karim Jebali',
        at: '06/12 09:31',
        q: 'c4q',
        a: 'c4a',
        handed: false
    }
];
const DASH = {
    kpis: [
        {
            key: 'prod',
            color: '#3f65ae',
            value: 211.0,
            trend: '▲',
            pct: 6.4,
            sub: {
                k: 'atTime',
                time: '14:47'
            },
            spark: [
                28.0,
                16.8,
                20.5,
                9.3,
                14.5,
                4.0,
                4.8
            ],
            icon: 'M13 2 3 14h9l-1 8 10-12h-9z'
        },
        {
            key: 'auto',
            color: '#168760',
            value: 84.6,
            trend: '▲',
            pct: 2.1,
            sub: {
                k: 'autoRate',
                pct: '40,1'
            },
            spark: [
                24.6,
                17.7,
                28.0,
                7.4,
                14.3,
                4.0,
                8.8
            ],
            icon: 'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5'
        },
        {
            key: 'inj',
            color: '#7f64c5',
            value: 126.4,
            trend: '▲',
            pct: 9.3,
            sub: {
                k: 'surplus'
            },
            spark: [
                28.0,
                18.9,
                20.7,
                11.6,
                14.4,
                6.2,
                4.0
            ],
            icon: 'M12 20V5M6 11l6-6 6 6'
        },
        {
            key: 'steg',
            color: '#c3454e',
            value: 54.6,
            trend: '▼',
            pct: 3.9,
            sub: {
                k: 'coverRate',
                pct: '60,8'
            },
            spark: [
                4.0,
                10.5,
                7.2,
                17.0,
                20.2,
                26.7,
                28.0
            ],
            icon: 'M12 4v15M6 13l6 6 6-6'
        }
    ],
    coverPct: 60.8,
    alerts: [
        {
            key: 'missing',
            tone: [
                '#fff5e6',
                '#d78a24',
                '#8a5414'
            ],
            badge: 'attention',
            siteId: 'villa-hammamet'
        },
        {
            key: 'critical',
            tone: [
                '#fff0f1',
                '#c3454e',
                '#9c2f38'
            ],
            badge: 'criticalBadge',
            siteId: 'maison-korba'
        },
        {
            key: 'commissioning',
            tone: [
                '#edf3ff',
                '#3f65ae',
                '#315493'
            ],
            badge: 'info',
            siteId: 'kiosque-soliman'
        }
    ],
    siteIds: [
        'residence-nabeul-centre',
        'maison-korba',
        'ferme-grombalia'
    ],
    sitePos: [
        '80% 30%',
        '40% 60%',
        '100% 80%'
    ],
    quality: 96.4,
    sitesCount: 7
};
// kWh per quarter hour (all sites) from 00:00 to 14:45 — design curve; after « now » = missing (gap, never 0)
const PROD = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0.27,
    0.77,
    1.4,
    2.13,
    2.93,
    3.8,
    4.68,
    5.59,
    6.49,
    7.38,
    8.22,
    9.03,
    9.76,
    10.43,
    11.01,
    11.5,
    11.89,
    12.17,
    12.35,
    12.4,
    12.35,
    12.17,
    11.89,
    11.5,
    11.01,
    10.43,
    9.76,
    9.03,
    8.22,
    7.38,
    6.49
];
const CONS = [
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.2,
    2.37,
    2.54,
    2.71,
    2.88,
    3.03,
    3.2,
    3.35,
    3.5,
    3.65,
    3.78,
    3.91,
    4.04,
    4.15,
    4.27,
    4.36,
    4.45,
    4.53,
    4.6,
    4.66,
    4.71,
    4.75,
    4.78,
    7.19,
    7.2,
    7.19,
    7.18,
    7.15,
    7.11,
    7.06,
    4.6,
    4.53,
    4.45,
    4.36,
    4.27,
    4.15
];
const AUTO = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0.27,
    0.77,
    1.4,
    2.13,
    2.93,
    3.78,
    3.91,
    4.04,
    4.15,
    4.27,
    4.36,
    4.45,
    4.53,
    4.6,
    4.66,
    4.71,
    4.75,
    4.78,
    7.19,
    7.2,
    7.19,
    7.18,
    7.15,
    7.11,
    7.06,
    4.6,
    4.53,
    4.45,
    4.36,
    4.27,
    4.15
];
const hh = (i)=>`${String(Math.floor(i / 4)).padStart(2, '0')}:${String(i % 4 * 15).padStart(2, '0')}`;
const DAY_NOW_INDEX = 59; // 14:45
function daySeries() {
    return Array.from({
        length: 96
    }, (_, i)=>({
            x: hh(i),
            production: i < 60 ? PROD[i] : null,
            consumption: i < 60 ? CONS[i] : null,
            selfConsumption: i < 60 ? AUTO[i] : null
        }));
}
// deterministic pseudo-random (no Math.random: the demo must look the same every time)
const rnd = (seed)=>{
    let s = seed;
    return ()=>{
        s = s * 16807 % 2147483647;
        return s / 2147483647;
    };
};
const D = (day, month)=>`${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
_c = D;
function dailyRows(n, endDate = new Date(Date.UTC(2026, 11, 7))) {
    const r = rnd(42);
    return Array.from({
        length: n
    }, (_, i)=>{
        const d = new Date(endDate.getTime() - (n - 1 - i) * 86400000);
        const prod = 150 + 120 * r();
        const cons = 170 + 40 * r();
        const self = Math.min(prod, cons) * (0.45 + 0.2 * r());
        const today = i === n - 1;
        return {
            iso: d.toISOString().slice(0, 10),
            x: D(d.getUTCDate(), d.getUTCMonth() + 1),
            production: today ? 211 : +prod.toFixed(1),
            consumption: today ? 139.2 : +cons.toFixed(1),
            selfConsumption: today ? 84.6 : +self.toFixed(1)
        };
    });
}
const DAILY_90 = dailyRows(90);
function weekSeries() {
    return DAILY_90.slice(-7);
}
function monthSeries() {
    return DAILY_90.slice(-30);
}
function yearSeries() {
    const r = rnd(7);
    const M = [
        '01',
        '02',
        '03',
        '04',
        '05',
        '06',
        '07',
        '08',
        '09',
        '10',
        '11',
        '12'
    ];
    const f = [
        0.5,
        0.6,
        0.78,
        0.9,
        1.05,
        1.18,
        1.25,
        1.2,
        1.0,
        0.8,
        0.58,
        0.5
    ];
    return M.map((m, i)=>{
        const p = 6200 * f[i] * (0.95 + 0.1 * r());
        const c = 4400 + 500 * r();
        return {
            x: `${m}/26`,
            production: +p.toFixed(0),
            consumption: +c.toFixed(0),
            selfConsumption: +(Math.min(p, c) * 0.55).toFixed(0)
        };
    });
}
function rangeSeries(fromIso, toIso) {
    return DAILY_90.filter((d)=>d.iso >= fromIso && d.iso <= toIso);
}
const DAILY_RANGE_MIN = DAILY_90[0].iso;
const DAILY_RANGE_MAX = DAILY_90[DAILY_90.length - 1].iso;
const ORG_DETAILS = {
    legalName: 'Cap Bon Énergie SARL · B2B',
    taxId: '1532478/B/M/000',
    trialFrom: '2026-11-23',
    trialTo: '2026-12-08',
    trialDays: 15,
    sites: 7,
    users: 12
};
const RTL_PREVIEW_BARS = [
    [
        71,
        49
    ],
    [
        77,
        47
    ],
    [
        75,
        49
    ],
    [
        53,
        51
    ],
    [
        73,
        47
    ],
    [
        76,
        48
    ],
    [
        70,
        46
    ]
];
var _c;
__turbopack_context__.k.register(_c, "D");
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
}),"[project]/src/mocks/energy-data.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "COMMISSIONED",
    ()=>COMMISSIONED,
    "DESIGN_WEEK_START",
    ()=>DESIGN_WEEK_START,
    "ESTIMATED_DAYS",
    ()=>ESTIMATED_DAYS,
    "LAST_FULL_DAY",
    ()=>LAST_FULL_DAY,
    "METRICS",
    ()=>METRICS,
    "NOW_HOUR",
    ()=>NOW_HOUR,
    "PERIOD_OPTIONS",
    ()=>PERIOD_OPTIONS,
    "PHASE_SHARES",
    ()=>PHASE_SHARES,
    "SITE_QUALITY",
    ()=>SITE_QUALITY,
    "TODAY",
    ()=>TODAY,
    "addDays",
    ()=>addDays,
    "clampToToday",
    ()=>clampToToday,
    "dailyRows",
    ()=>dailyRows,
    "ddmm",
    ()=>ddmm,
    "ddmmyyyy",
    ()=>ddmmyyyy,
    "deltas",
    ()=>deltas,
    "hourlyRows",
    ()=>hourlyRows,
    "incompleteSitesOn",
    ()=>incompleteSitesOn,
    "isTri",
    ()=>isTri,
    "missingPhases",
    ()=>missingPhases,
    "periodId",
    ()=>periodId,
    "phasesOf",
    ()=>phasesOf,
    "qualityFor",
    ()=>qualityFor,
    "rangeDates",
    ()=>rangeDates,
    "rnd",
    ()=>rnd,
    "seriesFor",
    ()=>seriesFor,
    "shiftPeriod",
    ()=>shiftPeriod,
    "siteDay",
    ()=>siteDay
]);
// Pure fictitious energy data (NO store: safe to import anywhere). Everything is deterministic.
// Rules enforced here — « missing data is NEVER zero »:
//   • a value that was not measured is `null` (never 0); a day with nothing measured is `null`
//   • a day where only some phases reported is « incomplete » (the total excludes the missing part)
//   • future instants (after the frozen « now ») are simply absent, they are not « missing »
// Identities of the balance: production = selfConsumption + injection · consumption = selfConsumption + stegSupplement.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/dayjs.min.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$plugin$2f$utc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/plugin/utc.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-client] (ecmascript)");
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].extend(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$plugin$2f$utc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
const METRICS = [
    'production',
    'consumption',
    'selfConsumption',
    'injection',
    'stegSupplement'
];
const DESIGN_WEEK_START = '2026-11-30';
const LAST_FULL_DAY = '2026-12-06';
const TODAY = '2026-12-07';
const NOW_HOUR = 14; // « now » = 14:47 → hours 0..14 exist on 07/12
const PHASE_SHARES = [
    0.36,
    0.33,
    0.31
]; // triphasé split
const isTri = (siteId)=>(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITES"].find((s)=>s.id === siteId)?.phase || '') === 'Triphasé';
const phasesOf = (siteId)=>isTri(siteId) ? [
        1,
        2,
        3
    ] : [
        1
    ];
const d = (iso)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].utc(iso);
const addDays = (iso, n)=>d(iso).add(n, 'day').format('YYYY-MM-DD');
const ddmm = (iso)=>d(iso).format('DD/MM');
const ddmmyyyy = (iso)=>d(iso).format('DD/MM/YYYY');
function rnd(str) {
    let h = 1779033703 ^ str.length;
    for(let i = 0; i < str.length; i += 1){
        h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
        h = h << 13 | h >>> 19;
    }
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
}
// ── the design week (30/11 → 06/12) ─────────────────────────────────────────────
const DAYS7 = Array.from({
    length: 7
}, (_, i)=>addDays(DESIGN_WEEK_START, i));
// whole-organisation daily bars of the design (03/12 is incomplete: Villa Hammamet sent no phase-3 measure)
const DESIGN_DAYS = {
    production: [
        212,
        199,
        225,
        170,
        232,
        218,
        203
    ],
    consumption: [
        260,
        255,
        270,
        238,
        275,
        262,
        252
    ],
    selfConsumption: [
        121,
        116,
        128,
        99,
        132,
        127,
        113
    ],
    injection: [
        91,
        83,
        97,
        71,
        100,
        91,
        90
    ],
    stegSupplement: [
        139,
        139,
        142,
        139,
        143,
        135,
        139
    ]
};
// week totals of each site (the « Par site » table of the design) — only measured days are counted
const SITE_T = {
    'villa-hammamet': {
        production: 148,
        consumption: 196,
        selfConsumption: 92,
        injection: 56,
        stegSupplement: 104
    },
    'maison-korba': {
        production: 166,
        consumption: 210,
        selfConsumption: 101,
        injection: 65,
        stegSupplement: 109
    },
    'residence-nabeul-centre': {
        production: 402,
        consumption: 488,
        selfConsumption: 231,
        injection: 171,
        stegSupplement: 257
    },
    'ferme-grombalia': {
        production: 211,
        consumption: 246,
        selfConsumption: 118,
        injection: 93,
        stegSupplement: 128
    },
    'dar-kelibia': {
        production: 171,
        consumption: 228,
        selfConsumption: 96,
        injection: 75,
        stegSupplement: 132
    },
    'atelier-menzel-temime': {
        production: 160,
        consumption: 214,
        selfConsumption: 95,
        injection: 65,
        stegSupplement: 119
    },
    'kiosque-soliman': {
        production: 201,
        consumption: 230,
        selfConsumption: 103,
        injection: 98,
        stegSupplement: 127
    }
};
// The « Client — Mon énergie » and « Super Admin — Énergie » designs show their own figures for one site
// (Dar Kélibia 6 kWc / Villa Hammamet 10 kWc): reproduced per profile, so each screen matches its design.
const PROFILE_DAYS = {
    client: {
        'dar-kelibia': {
            production: [
                20.4,
                18.1,
                21.6,
                22.0,
                12.8,
                20.9,
                21.4
            ],
            consumption: [
                10.6,
                11.8,
                10.9,
                11.2,
                12.4,
                12.9,
                10.2
            ],
            selfConsumption: [
                6.3,
                6.1,
                6.6,
                6.5,
                5.5,
                6.4,
                6.0
            ]
        }
    },
    sa: {
        'villa-hammamet': {
            production: [
                36.2,
                31.8,
                39.1,
                30.0,
                22.5,
                37.6,
                38.9
            ],
            consumption: [
                21.4,
                24.0,
                22.8,
                24.0,
                25.1,
                26.3,
                22.6
            ],
            selfConsumption: [
                13.6,
                13.9,
                14.4,
                14.0,
                11.8,
                15.2,
                14.2
            ]
        }
    }
};
const sumArr = (a)=>a.reduce((x, y)=>x + y, 0);
const profileDays = (siteId, profile)=>PROFILE_DAYS[profile]?.[siteId] || null;
const profileTotal = (siteId, m, profile)=>{
    const c = profileDays(siteId, profile);
    if (c) {
        if (m === 'injection') return sumArr(c.production) - sumArr(c.selfConsumption);
        if (m === 'stegSupplement') return sumArr(c.consumption) - sumArr(c.selfConsumption);
        return sumArr(c[m]);
    }
    return SITE_T[siteId]?.[m];
};
function missingPhases(siteId, date) {
    if (siteId === 'villa-hammamet' && date === '2026-12-03') return [
        3
    ];
    return [];
}
const SITE_QUALITY = {
    'villa-hammamet': 'missing',
    'kiosque-soliman': 'missing',
    'dar-kelibia': 'estimated'
};
const ESTIMATED_DAYS = {
    'dar-kelibia': [
        '2026-12-02',
        '2026-12-03',
        '2026-12-06'
    ]
};
const COMMISSIONED = {
    'kiosque-soliman': '2026-11-20'
};
// a « Total » needs every phase: a day where a phase did not report is left out of the total (and flagged)
const fracOf = (siteId, date)=>missingPhases(siteId, date).length ? 0 : 1;
// weights of the design week, solved so that the whole-organisation 03/12 bar equals the design (partial) bar
const SOLVED = {};
function designX(m) {
    if (SOLVED[m]) return SOLVED[m];
    const D = DESIGN_DAYS[m];
    const ids = Object.keys(SITE_T);
    const at3 = (x)=>ids.reduce((acc, id)=>{
            const w = D.map((v, i)=>v * (i === 3 ? x : 1));
            const z = w.reduce((s, v, i)=>s + v * fracOf(id, DAYS7[i]), 0);
            return acc + SITE_T[id][m] * w[3] * fracOf(id, DAYS7[3]) / z;
        }, 0);
    let lo = 0.3;
    let hi = 4;
    for(let i = 0; i < 50; i += 1){
        const mid = (lo + hi) / 2;
        if (at3(mid) < D[3]) lo = mid;
        else hi = mid;
    }
    SOLVED[m] = (lo + hi) / 2;
    return SOLVED[m];
}
function designBase(siteId, m, idx) {
    const D = DESIGN_DAYS[m];
    const x = designX(m);
    const w = D.map((v, i)=>v * (i === 3 ? x : 1));
    const z = w.reduce((s, v, i)=>s + v * fracOf(siteId, DAYS7[i]), 0);
    return SITE_T[siteId][m] * w[idx] / z;
}
const doy = (date)=>d(date).diff(d(date).startOf('year'), 'day') + 1;
const sf = (date)=>1 + 0.55 * Math.cos(2 * Math.PI * (doy(date) - 172) / 365);
const SEASON = (date)=>sf(date) / sf('2026-12-03');
_c = SEASON;
const SELF_RATIO = Object.fromEntries(_c2 = Object.entries(SITE_T).map(_c1 = ([id, t])=>[
        id,
        Math.min(0.98, t.selfConsumption / Math.min(t.production, t.consumption))
    ]));
_c3 = SELF_RATIO;
/** full-installation daily figures (all phases, before any missing part), or null before the site exists */ function baseDay(siteId, date, profile) {
    if (!SITE_T[siteId]) return null;
    if (date < '2026-01-01' || date > TODAY) return null;
    if (COMMISSIONED[siteId] && date < COMMISSIONED[siteId]) return null;
    const idx = DAYS7.indexOf(date);
    const c = profileDays(siteId, profile);
    if (c && idx >= 0) {
        return {
            production: c.production[idx],
            consumption: c.consumption[idx],
            selfConsumption: c.selfConsumption[idx],
            injection: c.production[idx] - c.selfConsumption[idx],
            stegSupplement: c.consumption[idx] - c.selfConsumption[idx]
        };
    }
    if (idx >= 0) {
        return Object.fromEntries(METRICS.map((m)=>[
                m,
                designBase(siteId, m, idx)
            ]));
    }
    const tP = profileTotal(siteId, 'production', profile) / 7;
    const tC = profileTotal(siteId, 'consumption', profile) / 7;
    const s = SEASON(date);
    const weather = (0.55 + 0.6 * rnd(`w${date}`)) / 0.85;
    const production = tP * s * weather * (0.93 + 0.14 * rnd(`p${siteId}${date}`));
    const consumption = tC * (1 + 0.08 * (s - 1)) * (0.9 + 0.2 * rnd(`c${siteId}${date}`));
    const selfConsumption = Math.min(production, consumption) * (c ? sumArr(c.selfConsumption) / Math.min(sumArr(c.production), sumArr(c.consumption)) : SELF_RATIO[siteId]);
    return {
        production,
        consumption,
        selfConsumption,
        injection: production - selfConsumption,
        stegSupplement: consumption - selfConsumption
    };
}
function siteDay(siteId, date, phase = 'all', profile = 'org') {
    const base = baseDay(siteId, date, profile);
    if (!base) return {
        values: null,
        partial: false,
        estimated: false,
        na: false,
        absent: true
    };
    const ph = phasesOf(siteId);
    const miss = missingPhases(siteId, date);
    const estimated = (ESTIMATED_DAYS[siteId] || []).includes(date);
    const share = (p)=>isTri(siteId) ? PHASE_SHARES[p - 1] : 1;
    if (phase === 'all') {
        if (miss.length) return {
            values: null,
            partial: miss.length < ph.length,
            estimated,
            na: false
        };
        return {
            values: Object.fromEntries(METRICS.map((m)=>[
                    m,
                    base[m]
                ])),
            partial: false,
            estimated,
            na: false
        };
    }
    if (!ph.includes(phase)) return {
        values: null,
        partial: false,
        estimated,
        na: true
    };
    if (miss.includes(phase)) return {
        values: null,
        partial: false,
        estimated,
        na: false
    };
    return {
        values: Object.fromEntries(METRICS.map((m)=>[
                m,
                base[m] * share(phase)
            ])),
        partial: false,
        estimated,
        na: false
    };
}
const sumRow = (list)=>{
    // list of siteDay results → one aggregated row of the perimeter (gaps never counted as 0)
    const row = Object.fromEntries(METRICS.map((m)=>[
            m,
            null
        ]));
    let measured = 0;
    let gaps = 0;
    let na = 0;
    let absent = 0;
    let estimated = false;
    for (const r of list){
        if (r.absent) {
            absent += 1;
            continue;
        }
        if (r.na) {
            na += 1;
            continue;
        }
        if (r.estimated) estimated = true;
        if (!r.values) {
            gaps += 1;
            continue;
        }
        measured += 1;
        if (r.partial) gaps += 1;
        for (const m of METRICS)row[m] = (row[m] ?? 0) + r.values[m];
    }
    return {
        ...row,
        missing: measured === 0 && gaps > 0,
        incomplete: measured > 0 && gaps > 0,
        estimated,
        noData: measured === 0 && gaps === 0,
        sites: measured
    };
};
function dailyRows(siteIds, dates, phase = 'all', profile = 'org') {
    return dates.map((date)=>({
            date,
            ...sumRow(siteIds.map((id)=>siteDay(id, date, phase, profile)))
        }));
}
// ── hours of a day ──────────────────────────────────────────────────────────────
const SOLAR = Array.from({
    length: 24
}, (_, h)=>h < 7 || h > 17 ? 0 : Math.sin((h - 6.5) / 11 * Math.PI) ** 2);
const LOAD = Array.from({
    length: 24
}, (_, h)=>0.55 + 0.35 * Math.sin((h - 5) / 24 * 2 * Math.PI) ** 2 + (h >= 18 && h <= 22 ? 0.4 : 0) + (h >= 7 && h <= 9 ? 0.2 : 0));
const norm = (a)=>{
    const s = a.reduce((x, y)=>x + y, 0);
    return a.map((v)=>v / s);
};
const SOLAR_N = norm(SOLAR);
_c4 = SOLAR_N;
const LOAD_N = norm(LOAD);
_c5 = LOAD_N;
const HOUR_SHAPE = {
    production: SOLAR_N,
    selfConsumption: SOLAR_N,
    injection: SOLAR_N,
    consumption: LOAD_N,
    stegSupplement: LOAD_N
};
function hourlyRows(siteIds, date, phase = 'all', profile = 'org') {
    return Array.from({
        length: 24
    }, (_, h)=>{
        if (date === TODAY && h > NOW_HOUR) return {
            date,
            hour: h,
            ...Object.fromEntries(METRICS.map((m)=>[
                    m,
                    null
                ])),
            future: true,
            noData: true
        };
        const parts = siteIds.map((id)=>{
            const r = siteDay(id, date, phase, profile);
            if (!r.values) return r;
            if (id === 'villa-hammamet' && date === TODAY && h >= 12) return {
                values: null,
                partial: false,
                estimated: false,
                na: false
            };
            if (id === 'villa-hammamet' && date === TODAY && h === 11) return {
                ...r,
                partial: true,
                values: Object.fromEntries(METRICS.map((m)=>[
                        m,
                        r.values[m] * 0.4
                    ]))
            };
            return r;
        });
        const rowParts = parts.map((r)=>r.values ? {
                ...r,
                values: Object.fromEntries(METRICS.map((m)=>[
                        m,
                        r.values[m] * HOUR_SHAPE[m][h]
                    ]))
            } : r);
        return {
            hour: h,
            date,
            ...sumRow(rowParts)
        };
    });
}
// ── buckets (day / week / month / year) ─────────────────────────────────────────
const sumBuckets = (rowsList)=>{
    const out = Object.fromEntries(METRICS.map((m)=>[
            m,
            null
        ]));
    let present = 0;
    let flagged = 0;
    let estimated = false;
    for (const r of rowsList){
        if (r.noData) continue;
        if (r.estimated) estimated = true;
        if (r.missing) {
            flagged += 1;
            continue;
        }
        present += 1;
        if (r.incomplete) flagged += 1;
        for (const m of METRICS)if (r[m] !== null && r[m] !== undefined) out[m] = (out[m] ?? 0) + r[m];
    }
    const total = rowsList.filter((r)=>!r.noData).length;
    return {
        ...out,
        missing: total > 0 && present === 0,
        incomplete: present > 0 && flagged > 0,
        estimated,
        noData: total === 0,
        flaggedDays: flagged
    };
};
const rangeDates = (from, to)=>{
    const out = [];
    for(let x = from; x <= to; x = addDays(x, 1))out.push(x);
    return out;
};
function seriesFor({ siteIds, period, step, phase = 'all', profile = 'org' }) {
    if (step === 'hour') {
        return hourlyRows(siteIds, period.from, phase, profile).map((r)=>({
                ...r,
                key: String(r.hour).padStart(2, '0'),
                label: `${String(r.hour).padStart(2, '0')}h`
            }));
    }
    const dates = rangeDates(period.from, period.to);
    const rows = dailyRows(siteIds, dates, phase, profile);
    if (step === 'day') return rows.map((r)=>({
            ...r,
            key: r.date,
            label: ddmm(r.date),
            shortLabel: ddmm(r.date).slice(0, 2)
        }));
    const bucketKey = step === 'week' ? (r)=>d(r.date).startOf('week').add(1, 'day').format('YYYY-MM-DD') : (r)=>r.date.slice(0, 7);
    const groups = new Map();
    rows.forEach((r)=>{
        const k = bucketKey(r);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(r);
    });
    return [
        ...groups.entries()
    ].map(([k, list])=>({
            date: k,
            ...sumBuckets(list),
            key: k,
            label: step === 'week' ? `S ${ddmm(k)}` : d(`${k}-01`).format('MM/YY'),
            shortLabel: step === 'week' ? ddmm(k) : d(`${k}-01`).format('MM')
        }));
}
// ── previous-period comparison (deltas shown by the Super Admin and Client screens) ─────────────
// the design's « vs semaine précédente » figures are reproduced for its own week (Villa Hammamet / Dar Kélibia)
const DESIGN_DELTAS = {
    'villa-hammamet:sa': {
        production: 0.038,
        selfConsumption: -0.012,
        injection: 0.074,
        stegSupplement: -0.046
    },
    'dar-kelibia:client': {
        production: 0.041,
        selfConsumption: 0.018,
        injection: 0.053,
        stegSupplement: -0.029
    }
};
function shiftPeriod(period, n) {
    if (period.kind === 'month') {
        const f = d(period.from).add(n, 'month').format('YYYY-MM-DD');
        return {
            kind: 'month',
            from: f,
            to: d(f).endOf('month').format('YYYY-MM-DD')
        };
    }
    if (period.kind === 'year') {
        const f = d(period.from).add(n, 'year').format('YYYY-MM-DD');
        return {
            kind: 'year',
            from: f,
            to: d(f).endOf('year').format('YYYY-MM-DD')
        };
    }
    const len = d(period.to).diff(d(period.from), 'day') + 1;
    return {
        ...period,
        from: addDays(period.from, n * len),
        to: addDays(period.to, n * len)
    };
}
function deltas({ siteIds, period, phase = 'all', profile = 'org' }) {
    const out = Object.fromEntries(METRICS.map((m)=>[
            m,
            null
        ]));
    if (period.kind === 'day') return out;
    const prev = shiftPeriod(period, -1);
    const cur = dailyRows(siteIds, rangeDates(period.from, period.to), phase, profile);
    const old = dailyRows(siteIds, rangeDates(prev.from, prev.to), phase, profile);
    const designKey = siteIds.length === 1 ? `${siteIds[0]}:${profile}` : null;
    const isDesignWeek = period.from === DESIGN_WEEK_START && period.to === LAST_FULL_DAY && phase === 'all';
    for (const m of METRICS){
        let a = 0;
        let b = 0;
        let n = 0;
        cur.forEach((r, i)=>{
            const o = old[i];
            if (!o || r.missing || r.noData || o.missing || o.noData || r[m] === null || o[m] === null) return;
            if (r.incomplete) return; // never compare a partial day with a complete one
            a += r[m];
            b += o[m];
            n += 1;
        });
        if (isDesignWeek && designKey && DESIGN_DELTAS[designKey]?.[m] !== undefined) {
            out[m] = DESIGN_DELTAS[designKey][m];
            continue;
        }
        if (n && b > 0) out[m] = a / b - 1;
    }
    return out;
}
const PERIOD_OPTIONS = (()=>{
    const wk = (from)=>({
            kind: 'week',
            from,
            to: addDays(from, 6)
        });
    return [
        wk('2026-11-30'),
        wk('2026-11-23'),
        wk('2026-11-16'),
        {
            kind: 'month',
            from: '2026-11-01',
            to: '2026-11-30'
        },
        {
            kind: 'month',
            from: '2026-12-01',
            to: TODAY
        }
    ];
})();
const periodId = (p)=>`${p.kind}:${p.from}:${p.to}`;
const clampToToday = (p)=>({
        ...p,
        to: p.to > TODAY ? TODAY : p.to
    });
// ── data quality (share of the expected measurements actually received) ──────────────
function dayQuality(siteIds, date, phase) {
    let sum = 0;
    let n = 0;
    let estimated = false;
    let any = false;
    for (const id of siteIds){
        const r = siteDay(id, date, phase);
        if (r.absent || r.na) continue;
        any = true;
        if (r.estimated) {
            estimated = true;
            continue;
        }
        const ph = phase === 'all' ? phasesOf(id) : [
            phase
        ];
        const miss = missingPhases(id, date).filter((p)=>ph.includes(p));
        sum += (ph.length - miss.length) / ph.length;
        n += 1;
    }
    return {
        value: n ? sum / n * 100 : null,
        estimated,
        any
    };
}
function qualityFor({ siteIds, period, step, phase = 'all' }) {
    const base = step === 'hour' ? [
        period.from
    ] : rangeDates(period.from, period.to);
    const days = base.map((date)=>({
            date,
            ...dayQuality(siteIds, date, phase)
        }));
    if (step === 'hour') {
        return Array.from({
            length: 24
        }, (_, h)=>{
            const q = days[0];
            const future = period.from === TODAY && h > NOW_HOUR;
            return {
                key: String(h).padStart(2, '0'),
                label: `${String(h).padStart(2, '0')}h`,
                shortLabel: String(h).padStart(2, '0'),
                date: period.from,
                quality: future || q.value === null ? null : q.value,
                missing: !future && q.any && q.value === null && !q.estimated,
                estimated: !future && q.estimated,
                incomplete: !future && q.value !== null && q.value < 100,
                noData: future || !q.any
            };
        });
    }
    const group = (list, key, label, shortLabel)=>{
        const real = list.filter((x)=>x.any);
        const vals = real.filter((x)=>x.value !== null);
        const quality = vals.length ? vals.reduce((s, x)=>s + x.value, 0) / vals.length : null;
        const estimated = real.some((x)=>x.estimated);
        return {
            key,
            date: key,
            label,
            shortLabel,
            quality,
            missing: real.length > 0 && quality === null && !estimated,
            estimated,
            incomplete: quality !== null && quality < 100,
            noData: real.length === 0
        };
    };
    if (step === 'day') return days.map((x)=>group([
            x
        ], x.date, ddmm(x.date), ddmm(x.date).slice(0, 2)));
    const bucket = step === 'week' ? (x)=>d(x.date).startOf('week').add(1, 'day').format('YYYY-MM-DD') : (x)=>x.date.slice(0, 7);
    const groups = new Map();
    days.forEach((x)=>{
        const k = bucket(x);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(x);
    });
    return [
        ...groups.entries()
    ].map(([k, list])=>group(list, k, step === 'week' ? `S ${ddmm(k)}` : d(`${k}-01`).format('MM/YY'), step === 'week' ? ddmm(k) : d(`${k}-01`).format('MM')));
}
const incompleteSitesOn = (siteIds, date)=>siteIds.map((siteId)=>({
            siteId,
            phases: missingPhases(siteId, date)
        })).filter((x)=>x.phases.length);
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "SEASON");
__turbopack_context__.k.register(_c1, "SELF_RATIO$Object.fromEntries$Object.entries(SITE_T).map");
__turbopack_context__.k.register(_c2, "SELF_RATIO$Object.fromEntries");
__turbopack_context__.k.register(_c3, "SELF_RATIO");
__turbopack_context__.k.register(_c4, "SOLAR_N");
__turbopack_context__.k.register(_c5, "LOAD_N");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/energy-explorer.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_MEASURES",
    ()=>DEFAULT_MEASURES,
    "EXPLORER_GROUPS",
    ()=>EXPLORER_GROUPS,
    "FUNCTIONS",
    ()=>FUNCTIONS,
    "MAX_CURVES",
    ()=>MAX_CURVES,
    "MAX_UNITS",
    ()=>MAX_UNITS,
    "MEASURES",
    ()=>MEASURES,
    "NOW_LOCAL",
    ()=>NOW_LOCAL,
    "PERIODS",
    ()=>PERIODS,
    "STEPS",
    ()=>STEPS,
    "WINDOW_END",
    ()=>WINDOW_END,
    "autoStep",
    ()=>autoStep,
    "canAdd",
    ()=>canAdd,
    "curvesOf",
    ()=>curvesOf,
    "effectiveStep",
    ()=>effectiveStep,
    "explorerData",
    ()=>explorerData,
    "fmtStamp",
    ()=>fmtStamp,
    "isOffline",
    ()=>isOffline,
    "lastMeasure",
    ()=>lastMeasure,
    "selectionStats",
    ()=>selectionStats,
    "windowOf",
    ()=>windowOf
]);
// Pure fictitious measurement curves for the guided data explorer (no store). Deterministic.
// The explorer only knows FRIENDLY measure ids (acPower, voltage…): no database / bucket / field name exists in the app.
// « Missing data is NEVER zero »: a point that was not measured is null, the curve breaks and the period is hatched.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/dayjs.min.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$plugin$2f$utc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/plugin/utc.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-client] (ecmascript)");
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].extend(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$plugin$2f$utc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
const EXPLORER_GROUPS = [
    {
        id: 'inverter',
        measures: [
            {
                id: 'acPower',
                unit: 'kW',
                phased: false,
                kind: 'power'
            },
            {
                id: 'dayEnergy',
                unit: 'kWh',
                phased: false,
                kind: 'energy'
            },
            {
                id: 'totalEnergy',
                unit: 'kWh',
                phased: false,
                kind: 'energy'
            }
        ]
    },
    {
        id: 'meter',
        measures: [
            {
                id: 'activePower',
                unit: 'kW',
                phased: true,
                kind: 'power'
            },
            {
                id: 'cumulatedEnergy',
                unit: 'kWh',
                phased: false,
                kind: 'energy'
            },
            {
                id: 'voltage',
                unit: 'V',
                phased: true,
                kind: 'level'
            },
            {
                id: 'current',
                unit: 'A',
                phased: true,
                kind: 'level'
            },
            {
                id: 'frequency',
                unit: 'Hz',
                phased: false,
                kind: 'level'
            },
            {
                id: 'powerFactor',
                unit: 'cos φ',
                phased: true,
                kind: 'level'
            }
        ]
    }
];
const MEASURES = Object.fromEntries(_c1 = EXPLORER_GROUPS.flatMap(_c = (g)=>g.measures.map((m)=>[
            m.id,
            {
                ...m,
                group: g.id
            }
        ])));
_c2 = MEASURES;
const MAX_CURVES = 6;
const MAX_UNITS = 2;
const DEFAULT_MEASURES = [
    'acPower',
    'activePower',
    'voltage'
];
const WINDOW_END = '2026-12-07T21:15'; // the window of the design ends at 21:15
const NOW_LOCAL = '2026-12-07T14:45';
const BASE = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].utc('2026-01-01T00:00');
const toMin = (iso)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].utc(iso).diff(BASE, 'minute');
const fromMin = (m)=>BASE.add(m, 'minute');
const fmtStamp = (m)=>fromMin(m).format('DD/MM/YYYY HH:mm');
const fmtShort = (m, spanMin)=>spanMin <= 1440 ? fromMin(m).format('HH:mm') : spanMin <= 40 * 1440 ? fromMin(m).format('DD/MM HH:mm') : fromMin(m).format('DD/MM');
const lastMeasure = (siteId)=>siteId === 'villa-hammamet' ? '2026-12-07T11:15' : NOW_LOCAL;
const isOffline = (siteId)=>siteId === 'villa-hammamet';
const PERIODS = {
    hour: {
        minutes: 60
    },
    '24h': {
        minutes: 1440
    },
    '7d': {
        minutes: 7 * 1440
    },
    '30d': {
        minutes: 30 * 1440
    },
    '12m': {
        minutes: 365 * 1440
    }
};
const STEPS = {
    '1m': 1,
    '5m': 5,
    '15m': 15,
    '1h': 60,
    '4h': 240,
    '1d': 1440
};
const FUNCTIONS = [
    'default',
    'avg',
    'min',
    'max',
    'sum',
    'last'
];
function windowOf(period) {
    const { kind, from, to } = period;
    if (kind === 'custom') return {
        start: toMin(`${from}T00:00`),
        end: toMin(`${to}T23:59`)
    };
    const end = toMin(WINDOW_END) - (period.offset || 0) * PERIODS[kind].minutes;
    return {
        start: end - PERIODS[kind].minutes,
        end
    };
}
function autoStep(spanMin) {
    if (spanMin <= 90) return 1;
    if (spanMin <= 1500) return 15;
    if (spanMin <= 8 * 1440) return 60;
    if (spanMin <= 40 * 1440) return 240;
    return 1440;
}
function effectiveStep(stepId, spanMin) {
    const asked = stepId === 'auto' || !STEPS[stepId] ? autoStep(spanMin) : STEPS[stepId];
    const ladder = Object.values(STEPS);
    return ladder.find((s)=>s >= asked && spanMin / s <= 1500) || ladder[ladder.length - 1];
}
// ── continuous model ─────────────────────────────────────────────────────────────
const solar = (h)=>h < 7.5 || h > 17.25 ? 0 : Math.sin(Math.PI * (h - 7.5) / 9.75) ** 1.3;
const W_TODAY = 5.03 / (10 * 0.75 * solar(11.25)); // 07/12: 5,03 kW at 11:15 for a 10 kWc site
const weather = (date)=>date === '2026-12-07' ? W_TODAY : 0.45 + 0.5 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rnd"])(`wx${date}`);
const kwcOf = (siteId)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITES"].find((s)=>s.id === siteId)?.kwc || 6;
const hourOf = (t)=>(t % 1440 + 1440) % 1440 / 60;
const dateOf = (t)=>fromMin(t).format('YYYY-MM-DD');
const noise = (key, t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rnd"])(`${key}|${t}`) - 0.5;
function acPower(siteId, t) {
    const date = dateOf(t);
    const h = hourOf(t);
    return Math.max(0, kwcOf(siteId) * 0.75 * weather(date) * solar(h) * (1 + 0.05 * noise(`ac${siteId}`, Math.floor(t / 5))));
}
function load(siteId, p, t) {
    const h = hourOf(t);
    const kw = kwcOf(siteId);
    const base = 0.045 * kw + 0.03 * p + 0.02 * kw * Math.sin((h - 5) / 24 * 2 * Math.PI) ** 2 + (h >= 18 && h <= 22 ? 0.03 * kw : 0) + (h >= 7 && h <= 9 ? 0.015 * kw : 0);
    return Math.max(0.02, base * (1 + 0.45 * noise(`ld${siteId}${p}`, Math.floor(t / 5))));
}
const voltage = (siteId, p, t)=>230 + 3.6 * Math.sin((hourOf(t) - 14) / 24 * 2 * Math.PI) - 1.4 * (p - 1) + 2.4 * noise(`v${siteId}${p}`, Math.floor(t / 3));
function dayEnergy(siteId, t) {
    const start = t - t % 1440;
    let sum = 0;
    for(let x = start; x <= t; x += 5)sum += acPower(siteId, x) * 5 / 60;
    return sum;
}
/** raw model value at minute t (null when the quantity does not exist) */ function sample(siteId, measureId, phase, t) {
    const m = MEASURES[measureId];
    const phases = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["phasesOf"])(siteId);
    const ps = phase === 'total' ? phases : [
        phase
    ];
    switch(measureId){
        case 'acPower':
            return acPower(siteId, t);
        case 'dayEnergy':
            return dayEnergy(siteId, t);
        case 'totalEnergy':
            return 5200 + t / 1440 * kwcOf(siteId) * 2.2 + dayEnergy(siteId, t);
        case 'cumulatedEnergy':
            return 3100 + t / 1440 * kwcOf(siteId) * 2.9;
        case 'frequency':
            return 50 + 0.08 * noise(`f${siteId}`, Math.floor(t / 2));
        case 'activePower':
            return ps.reduce((s, p)=>s + load(siteId, p, t), 0);
        case 'voltage':
            return ps.reduce((s, p)=>s + voltage(siteId, p, t), 0) / ps.length;
        case 'current':
            return ps.reduce((s, p)=>s + load(siteId, p, t) * 1000 / voltage(siteId, p, t), 0);
        case 'powerFactor':
            return ps.reduce((s, p)=>s + Math.min(1, 0.93 + 0.06 * noise(`pf${siteId}${p}`, Math.floor(t / 7))), 0) / ps.length;
        default:
            return m ? null : null;
    }
}
// the default view of the design (Villa Hammamet · 24 h) pins its headline figures
const PINS = {
    'acPower:total': {
        min: 0,
        max: 5.03,
        last: 5.03
    },
    'activePower:1': {
        min: 0.13,
        max: 0.76,
        last: 0.25
    },
    'activePower:2': {
        min: 0.12,
        max: 0.68,
        last: 0.23
    },
    'voltage:1': {
        min: 225.17,
        max: 234.54,
        last: 225.43
    },
    'voltage:2': {
        min: 224.31,
        max: 233.82,
        last: 227.52
    }
};
function pin(values, target) {
    const present = values.filter((v)=>v !== null);
    if (present.length < 3) return values;
    const lo = Math.min(...present);
    const hi = Math.max(...present);
    const k = hi - lo || 1;
    const out = values.map((v)=>v === null ? null : target.min + (v - lo) / k * (target.max - target.min));
    const li = out.map((v)=>v !== null).lastIndexOf(true);
    out[li] = target.last;
    return out;
}
const fnOf = (fn, measure)=>fn === 'default' ? measure.kind === 'energy' ? 'last' : 'avg' : fn;
function aggregate(siteId, measureId, phase, t0, step, fn, measure) {
    const n = Math.min(step, 6);
    const vals = Array.from({
        length: n
    }, (_, i)=>sample(siteId, measureId, phase, t0 + Math.floor(i * step / n)));
    switch(fnOf(fn, measure)){
        case 'min':
            return Math.min(...vals);
        case 'max':
            return Math.max(...vals);
        case 'last':
            return vals[vals.length - 1];
        case 'sum':
            return vals.reduce((s, v)=>s + v, 0) / n * (step / 60);
        default:
            return vals.reduce((s, v)=>s + v, 0) / n;
    }
}
const round = (v, unit)=>v === null ? null : unit === 'cos φ' ? Math.round(v * 1000) / 1000 : Math.round(v * 100) / 100;
function curvesOf(measureIds, phases, siteId) {
    const avail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["phasesOf"])(siteId);
    const list = [];
    for (const id of measureIds){
        const m = MEASURES[id];
        if (!m) continue;
        if (!m.phased) {
            list.push({
                key: id,
                measureId: id,
                phase: null,
                unit: m.unit,
                group: m.group
            });
            continue;
        }
        const wanted = (phases.length ? phases : [
            'total'
        ]).filter((p)=>p === 'total' || avail.includes(p));
        (wanted.length ? wanted : [
            'total'
        ]).forEach((p)=>list.push({
                key: `${id}:${p}`,
                measureId: id,
                phase: p,
                unit: m.unit,
                group: m.group
            }));
    }
    return list;
}
function explorerData({ siteId, measureIds, phases = [
    'total'
], period, step = 'auto', fn = 'default', compare = false }) {
    const { start, end } = windowOf(period);
    const spanMin = end - start;
    const stepMin = effectiveStep(step, spanMin);
    const curves = curvesOf(measureIds, phases, siteId);
    const last = toMin(lastMeasure(siteId));
    const offline = isOffline(siteId);
    const now = toMin(NOW_LOCAL);
    const times = [];
    for(let t = start; t <= end; t += stepMin)times.push(t);
    const state = (t)=>t <= last ? 'ok' : offline ? 'missing' : t <= now ? 'ok' : 'future';
    const isDefaultView = siteId === 'villa-hammamet' && period.kind === '24h' && fn === 'default' && step === 'auto';
    const rows = times.map((t)=>({
            t,
            label: fmtShort(t, spanMin),
            stamp: fmtStamp(t),
            state: state(t)
        }));
    const withStats = curves.map((c)=>{
        const measure = MEASURES[c.measureId];
        const phaseKey = c.phase === null ? 'total' : c.phase;
        let values = times.map((t, i)=>rows[i].state === 'ok' ? aggregate(siteId, c.measureId, phaseKey, t, stepMin, fn, measure) : null);
        const target = isDefaultView ? PINS[`${c.measureId}:${phaseKey}`] : null;
        if (target) values = pin(values, target);
        values = values.map((v)=>round(v, c.unit));
        values.forEach((v, i)=>{
            rows[i][c.key] = v;
        });
        if (compare) {
            times.forEach((t, i)=>{
                const tp = t - spanMin - stepMin;
                rows[i][`${c.key}_prev`] = tp <= last ? round(aggregate(siteId, c.measureId, phaseKey, tp, stepMin, fn, measure), c.unit) : null;
            });
        }
        const present = values.filter((v)=>v !== null);
        const missingPts = rows.filter((r)=>r.state === 'missing').length;
        const lastIdx = values.map((v)=>v !== null).lastIndexOf(true);
        return {
            ...c,
            stats: {
                min: present.length ? Math.min(...present) : null,
                max: present.length ? Math.max(...present) : null,
                avg: present.length ? present.reduce((s, v)=>s + v, 0) / present.length : null,
                last: lastIdx >= 0 ? values[lastIdx] : null,
                lastAt: lastIdx >= 0 ? rows[lastIdx].stamp : null,
                missingPct: rows.length ? missingPts / rows.length * 100 : 0
            }
        };
    });
    const missingFromIndex = rows.findIndex((r)=>r.state === 'missing');
    return {
        rows,
        curves: withStats,
        missingFromIndex: missingFromIndex < 0 ? null : missingFromIndex,
        step: stepMin,
        spanMin,
        from: fmtStamp(start),
        to: fmtStamp(end)
    };
}
function selectionStats(measureIds, phases, siteId) {
    const curves = curvesOf(measureIds, phases, siteId);
    return {
        curves: curves.length,
        units: new Set(curves.map((c)=>c.unit)).size
    };
}
function canAdd(measureId, measureIds, phases, siteId) {
    const next = selectionStats([
        ...measureIds,
        measureId
    ], phases, siteId);
    return next.curves <= MAX_CURVES && next.units <= MAX_UNITS;
}
;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "MEASURES$Object.fromEntries$EXPLORER_GROUPS.flatMap");
__turbopack_context__.k.register(_c1, "MEASURES$Object.fromEntries");
__turbopack_context__.k.register(_c2, "MEASURES");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/energy.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
// Energy domain (client-only: registers slices). Pure curves/series live in energy-data.js / energy-explorer.js.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-client] (ecmascript)");
'use client';
;
;
/** views saved from the data explorer (« Mes vues 2 ») — the owner is the connected user of the role */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('energyViews', [
    {
        id: 'v1',
        name: 'Puissances et tensions · 24 h',
        siteId: 'villa-hammamet',
        measureIds: [
            'acPower',
            'activePower',
            'voltage'
        ],
        phases: [
            1,
            2
        ],
        period: '24h',
        owner: 'u-sana'
    },
    {
        id: 'v2',
        name: 'Production onduleur · 7 jours',
        siteId: 'residence-nabeul-centre',
        measureIds: [
            'acPower',
            'dayEnergy'
        ],
        phases: [
            'total'
        ],
        period: '7d',
        owner: 'u-sana'
    }
]);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/exploitant.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DQ_GAPS",
    ()=>DQ_GAPS,
    "DQ_PERIODS",
    ()=>DQ_PERIODS,
    "EX_DASH",
    ()=>EX_DASH,
    "KNOWN_ACCOUNTS",
    ()=>KNOWN_ACCOUNTS,
    "assignSites",
    ()=>assignSites,
    "buildCheck",
    ()=>buildCheck,
    "completeness",
    ()=>completeness,
    "decideMes",
    ()=>decideMes,
    "initialsOf",
    ()=>initialsOf,
    "inviteTechnician",
    ()=>inviteTechnician,
    "rowState",
    ()=>rowState
]);
// Mock data of the Exploitant family: team, MES validation queue, data-quality control, dashboard extras.
// Fictitious people only (@exemple.tn). Missing data is `null` / 'miss' — never 0.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
'use client';
;
;
;
const KNOWN_ACCOUNTS = [
    {
        email: 'h.mansouri@exemple.tn',
        name: 'Hatem Mansouri',
        role: 'technicien'
    },
    {
        email: 'k.jebali@exemple.tn',
        name: 'Karim Jebali',
        role: 'technicien'
    },
    {
        email: 's.bouaziz@exemple.tn',
        name: 'Sami Bouaziz',
        role: 'technicien'
    },
    {
        email: 'n.belhaj@exemple.tn',
        name: 'Nizar Belhaj',
        role: 'technicien'
    }
];
// state: busy | free | inactive | invited | requested
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('exTeam', {
    technicians: [
        {
            id: 'u-karim',
            name: 'Karim Jebali',
            mail: 'k.jebali@exemple.tn',
            state: 'busy',
            sites: 5,
            week: 6,
            open: 2,
            multi: true,
            siteIds: [
                'maison-korba',
                'dar-kelibia',
                'villa-hammamet',
                'residence-nabeul-centre',
                'ferme-grombalia'
            ],
            load: 2
        },
        {
            id: 'u-sami',
            name: 'Sami Bouaziz',
            mail: 's.bouaziz@exemple.tn',
            state: 'free',
            sites: 3,
            week: 2,
            open: 0,
            multi: false,
            siteIds: [
                'residence-nabeul-centre',
                'ferme-grombalia',
                'atelier-menzel-temime'
            ],
            load: 0
        },
        {
            id: 'u-nizar',
            name: 'Nizar Belhaj',
            mail: 'n.belhaj@exemple.tn',
            state: 'inactive',
            sites: 0,
            week: 0,
            open: 0,
            multi: false,
            siteIds: [],
            load: 0
        }
    ],
    installers: [
        {
            id: 'u-anis',
            name: 'Anis Bouzid',
            mail: 'anis.bouzid@exemple.tn',
            state: 'active',
            sites: 7,
            week: 1,
            open: 2
        },
        {
            id: 'u-walid',
            name: 'Walid Cherif',
            mail: 'w.cherif@exemple.tn',
            state: 'invited',
            sites: 0,
            week: 0,
            open: 0
        }
    ],
    clients: [
        {
            id: 'c-gharbi',
            name: 'Famille Gharbi',
            mail: 'gharbi.f@exemple.tn',
            state: 'active',
            sites: 1,
            week: 0,
            open: 1
        },
        {
            id: 'c-mabrouk',
            name: 'Famille Mabrouk',
            mail: 'mabrouk.h@exemple.tn',
            state: 'active',
            sites: 1,
            week: 1,
            open: 1
        },
        {
            id: 'c-toumi',
            name: 'Famille Toumi',
            mail: 'toumi.r@exemple.tn',
            state: 'active',
            sites: 1,
            week: 1,
            open: 0
        },
        {
            id: 'c-sassi',
            name: 'Atelier Sassi',
            mail: 'contact@atelier-sassi.tn',
            state: 'active',
            sites: 1,
            week: 0,
            open: 0
        },
        {
            id: 'c-hamdi',
            name: 'Kiosque Hamdi',
            mail: 'hamdi.k@exemple.tn',
            state: 'invited',
            sites: 1,
            week: 0,
            open: 0
        }
    ]
});
const initialsOf = (name)=>name.split(/\s+/).map((w)=>w[0]).slice(0, 2).join('').toUpperCase();
function inviteTechnician({ email, siteIds, actor, role }) {
    const known = KNOWN_ACCOUNTS.find((a)=>a.email === email.trim().toLowerCase());
    const name = known ? known.name : email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c)=>c.toUpperCase());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('exTeam', (s)=>({
            ...s,
            technicians: [
                ...s.technicians,
                {
                    id: `inv-${s.technicians.length + 1}`,
                    name,
                    mail: email.trim().toLowerCase(),
                    state: known ? 'requested' : 'invited',
                    sites: siteIds.length,
                    week: 0,
                    open: 0,
                    multi: !!known,
                    siteIds,
                    load: 0
                }
            ]
        }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'Invitation technicien',
        target: name,
        detail: email
    });
    return name;
}
function assignSites(techId, siteIds, { actor, role } = {}) {
    let name = '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('exTeam', (s)=>({
            ...s,
            technicians: s.technicians.map((t)=>{
                if (t.id !== techId) return t;
                name = t.name;
                return {
                    ...t,
                    siteIds,
                    sites: siteIds.length
                };
            })
        }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'Affectation de sites',
        target: name,
        detail: `${siteIds.length}`
    });
    return name;
}
// ───────────────────────── MES validation queue ─────────────────────────
// checklist items: { k: key, ok: bool, d: detail key, p: detail params }
const it = (k, ok, d, p = {})=>({
        k,
        ok,
        d,
        p
    });
const FULL = (extra = {})=>[
        it('equipment', true, 'equipment', extra.equipment),
        it('meter', true, 'meter', extra.meter),
        it('measures', true, 'measuresOk'),
        it('photos', true, 'photos', {
            n: 4
        }),
        it('pv', true, 'pvFile', extra.pv),
        it('client', true, 'clientLinked', extra.client)
    ];
_c = FULL;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('mesValidation', [
    {
        id: 'mes-soliman',
        siteId: 'kiosque-soliman',
        site: 'Kiosque Soliman',
        ext: false,
        kwc: 3,
        phase: 'mono',
        installer: 'Anis Bouzid',
        declaredAt: '2026-12-07T17:20:00+01:00',
        status: 'toValidate',
        comment: '',
        items: [
            it('equipment', true, 'equipment', {
                model: 'Onduleur Growatt MIN 3000TL-X · compteur PZEM-004T'
            }),
            it('meter', true, 'meter', {
                date: '07/12',
                time: '15:02'
            }),
            it('measures', false, 'measures24', {
                h: 19
            }),
            it('photos', true, 'photos', {
                n: 6
            }),
            it('pv', true, 'pvFile', {
                file: 'PV-2026-0211.pdf'
            }),
            it('client', true, 'clientInvited', {
                client: 'Kiosque Hamdi'
            })
        ]
    },
    {
        id: 'mes-dar-kelibia',
        siteId: 'dar-kelibia',
        site: 'Dar Kélibia',
        ext: true,
        kwc: 2,
        phase: 'mono',
        installer: 'Anis Bouzid',
        declaredAt: '2026-12-06T10:05:00+01:00',
        status: 'toValidate',
        comment: '',
        items: FULL({
            equipment: {
                model: 'Onduleur Growatt MIN 2500TL-X · compteur PZEM-004T'
            },
            meter: {
                date: '06/12',
                time: '09:41'
            },
            pv: {
                file: 'PV-2026-0207.pdf'
            },
            client: {
                client: 'Famille Toumi'
            }
        })
    },
    {
        id: 'mes-menzel',
        siteId: 'atelier-menzel-temime',
        site: 'Atelier Menzel Temime',
        ext: true,
        kwc: 2,
        phase: 'mono',
        installer: 'Anis Bouzid',
        declaredAt: '2026-12-05T16:40:00+01:00',
        status: 'validated',
        comment: '',
        decidedAt: '2026-12-06T11:15:00+01:00',
        decidedBy: 'Med Trabelsi',
        items: FULL({
            equipment: {
                model: 'Onduleur Growatt MIN 2500TL-X · compteur PZEM-004T'
            },
            meter: {
                date: '05/12',
                time: '16:02'
            },
            pv: {
                file: 'PV-2026-0203.pdf'
            },
            client: {
                client: 'Atelier Sassi'
            }
        })
    },
    {
        id: 'mes-residence-kelibia',
        siteId: null,
        site: 'Résidence Kélibia',
        ext: false,
        kwc: 8,
        phase: 'tri',
        installer: 'Anis Bouzid',
        declaredAt: '2026-12-02T11:30:00+01:00',
        status: 'rejected',
        comment: 'Photo du tableau AC manquante et procès-verbal non signé.',
        decidedAt: '2026-12-03T09:10:00+01:00',
        decidedBy: 'Med Trabelsi',
        items: [
            it('equipment', true, 'equipment', {
                model: 'Onduleur Growatt MOD 8KTL3-X · 3 compteurs PZEM-004T'
            }),
            it('meter', true, 'meter', {
                date: '02/12',
                time: '10:12'
            }),
            it('measures', true, 'measuresOk'),
            it('photos', false, 'photosMissing', {
                n: 3
            }),
            it('pv', false, 'pvMissing'),
            it('client', true, 'clientLinked', {
                client: 'Syndic Kélibia'
            })
        ]
    }
]);
// validated this month before the ones listed above (the design shows 3 in total)
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('mesStats', {
    validatedBase: 2,
    avgHours: 9
});
function decideMes(id, decision, { comment = '', actor, role }) {
    let rec = null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesValidation', (list)=>list.map((m)=>{
            if (m.id !== id) return m;
            rec = {
                ...m,
                status: decision === 'validate' ? 'validated' : 'rejected',
                comment,
                decidedAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
                decidedBy: actor
            };
            return rec;
        }));
    if (!rec) return null;
    if (decision === 'validate' && rec.siteId && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites')) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>list.map((s)=>s.id === rec.siteId && s.status === 'commissioning' ? {
                    ...s,
                    status: 'ok'
                } : s));
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('mesBoard')) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesBoard', (cards)=>{
            const has = cards.some((c)=>c.site === rec.site && c.status === 'toValidate');
            if (decision === 'validate') return cards.filter((c)=>!(c.site === rec.site && c.status === 'toValidate'));
            if (has) return cards.map((c)=>c.site === rec.site && c.status === 'toValidate' ? {
                    ...c,
                    status: 'toFix',
                    whenDate: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"].slice(0, 10),
                    note: comment
                } : c);
            return cards;
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: decision === 'validate' ? 'MES validée' : 'MES refusée',
        target: rec.site,
        detail: comment
    });
    return rec;
}
// ───────────────────────── Data-quality control ─────────────────────────
// cell states: ok | est | miss | na (site not in service yet — excluded from the %)
const row = (siteId, name, phase, sources, cells)=>({
        siteId,
        name,
        phase,
        sources,
        cells
    });
const rep = (n, v)=>Array.from({
        length: n
    }, ()=>v);
const mk = (n, over = {})=>Array.from({
        length: n
    }, (_, i)=>over[i] || 'ok');
const day = (d)=>`${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
const lastDays = (n)=>Array.from({
        length: n
    }, (_, i)=>day(new Date(Date.UTC(2026, 11, 6 - (n - 1 - i)))));
const DQ_PERIODS = {
    '24h': {
        columns: [
            '17:00',
            '21:00',
            '01:00',
            '05:00',
            '09:00',
            '13:00'
        ],
        range: 'dq24h',
        kpis: {
            mean: [
                '94,4 %',
                'sources24h'
            ],
            full: [
                '5 / 7',
                'noGap24'
            ],
            late: [
                '4',
                'allHammamet'
            ],
            est: [
                '0,8 %',
                'darKelibia'
            ]
        },
        rows: [
            row('villa-hammamet', 'Villa Hammamet', 'tri', 4, mk(6, {
                4: 'miss',
                5: 'miss'
            })),
            row('maison-korba', 'Maison Korba', 'tri', 4, mk(6)),
            row('residence-nabeul-centre', 'Résidence Nabeul Centre', 'tri', 4, mk(6)),
            row('ferme-grombalia', 'Ferme Grombalia', 'tri', 4, mk(6)),
            row('dar-kelibia', 'Dar Kélibia', 'mono', 2, mk(6, {
                3: 'est'
            })),
            row('atelier-menzel-temime', 'Atelier Menzel Temime', 'mono', 2, mk(6)),
            row('kiosque-soliman', 'Kiosque Soliman', 'mono', 2, mk(6, {
                0: 'miss'
            }))
        ]
    },
    '7j': {
        columns: lastDays(7),
        range: 'dq7d',
        kpis: {
            mean: [
                '96,4 %',
                'sources7d'
            ],
            full: [
                '4 / 7',
                'noGap'
            ],
            late: [
                '4',
                'allHammamet'
            ],
            est: [
                '1,2 %',
                'darKelibia'
            ]
        },
        rows: [
            row('villa-hammamet', 'Villa Hammamet', 'tri', 4, mk(7, {
                3: 'miss'
            })),
            row('maison-korba', 'Maison Korba', 'tri', 4, mk(7)),
            row('residence-nabeul-centre', 'Résidence Nabeul Centre', 'tri', 4, mk(7)),
            row('ferme-grombalia', 'Ferme Grombalia', 'tri', 4, mk(7)),
            row('dar-kelibia', 'Dar Kélibia', 'mono', 2, mk(7, {
                1: 'est',
                3: 'est',
                6: 'est'
            })),
            row('atelier-menzel-temime', 'Atelier Menzel Temime', 'mono', 2, mk(7)),
            row('kiosque-soliman', 'Kiosque Soliman', 'mono', 2, mk(7, {
                0: 'miss',
                1: 'miss',
                2: 'miss'
            }))
        ]
    },
    '30j': {
        columns: lastDays(30),
        range: 'dq30d',
        kpis: {
            mean: [
                '97,1 %',
                'sources30d'
            ],
            full: [
                '4 / 7',
                'noGap'
            ],
            late: [
                '4',
                'allHammamet'
            ],
            est: [
                '1,6 %',
                'darKelibia'
            ]
        },
        rows: [
            row('villa-hammamet', 'Villa Hammamet', 'tri', 4, mk(30, {
                11: 'miss',
                26: 'miss'
            })),
            row('maison-korba', 'Maison Korba', 'tri', 4, mk(30)),
            row('residence-nabeul-centre', 'Résidence Nabeul Centre', 'tri', 4, mk(30)),
            row('ferme-grombalia', 'Ferme Grombalia', 'tri', 4, mk(30)),
            row('dar-kelibia', 'Dar Kélibia', 'mono', 2, mk(30, {
                5: 'est',
                17: 'est',
                24: 'est',
                26: 'est',
                29: 'est'
            })),
            row('atelier-menzel-temime', 'Atelier Menzel Temime', 'mono', 2, mk(30)),
            row('kiosque-soliman', 'Kiosque Soliman', 'mono', 2, [
                ...rep(23, 'na'),
                'miss',
                'miss',
                'miss',
                'ok',
                'ok',
                'ok',
                'ok'
            ])
        ]
    }
};
function completeness(cells) {
    const applicable = cells.filter((c)=>c !== 'na');
    if (!applicable.length) return null;
    return applicable.filter((c)=>c !== 'miss').length / applicable.length * 100;
}
const rowState = (cells)=>cells.includes('miss') ? 'miss' : cells.includes('est') ? 'est' : 'ok';
const DQ_GAPS = [
    {
        site: 'Villa Hammamet',
        siteId: 'villa-hammamet',
        src: {
            k: 'allSources',
            n: 4
        },
        start: '07/12/2026 11:35',
        dur: {
            k: 'ongoing',
            v: '3 h 12'
        },
        cause: 'gateway',
        action: 'ticket'
    },
    {
        site: 'Villa Hammamet',
        siteId: 'villa-hammamet',
        src: {
            k: 'phase3'
        },
        start: '03/12/2026 00:00',
        dur: {
            k: 'hours',
            v: 24
        },
        cause: 'meter',
        action: 'ticket'
    },
    {
        site: 'Kiosque Soliman',
        siteId: 'kiosque-soliman',
        src: {
            k: 'allSources',
            n: 2
        },
        start: '30/11/2026 08:00',
        dur: {
            k: 'days',
            v: 3
        },
        cause: 'mes',
        action: 'mes'
    }
];
function buildCheck(row, run = 0) {
    const tri = row.phase === 'tri';
    const off = row.siteId === 'villa-hammamet';
    const state = rowState(row.cells);
    const pct = completeness(row.cells);
    const items = [
        off ? {
            s: 'ko',
            k: 'rx',
            d: 'rxOff',
            p: {
                since: '07/12/2026 11:35'
            }
        } : {
            s: 'ok',
            k: 'rx',
            d: 'rxOk'
        },
        {
            s: 'ok',
            k: 'clock',
            d: 'clockOk'
        },
        {
            s: 'ok',
            k: 'index',
            d: 'indexOk'
        },
        {
            s: 'ok',
            k: 'plausible',
            d: 'plausibleOk',
            p: {
                max: tri ? '10,4 kW' : '6,2 kW'
            }
        },
        state === 'ok' ? {
            s: 'ok',
            k: 'complete',
            d: 'completeOk'
        } : state === 'est' ? {
            s: 'warn',
            k: 'complete',
            d: 'completeEst',
            p: {
                n: row.cells.filter((c)=>c === 'est').length
            }
        } : {
            s: 'warn',
            k: 'complete',
            d: 'completeMiss',
            p: {
                pct: pct == null ? '—' : String(Math.round(pct * 10) / 10).replace('.', ',') + ' %'
            }
        }
    ];
    if (tri) items.push({
        s: 'ok',
        k: 'phases',
        d: 'phasesOk'
    });
    const n = items.filter((i)=>i.s !== 'ok').length;
    return {
        items,
        n,
        ko: items.some((i)=>i.s === 'ko'),
        time: `14:${run === 0 ? '47' : `5${Math.min(9, run)}`}`
    };
}
const EX_DASH = {
    unassigned: 2,
    interventionsToday: 2,
    interventionsDone: 1,
    completeness30: '96,4 %',
    today: [
        {
            time: '10:00',
            title: {
                k: 'maintenance',
                site: 'Dar Kélibia'
            },
            what: {
                k: 'doneAt',
                who: 'Karim Jebali',
                at: '11:20'
            },
            color: '#168760'
        },
        {
            time: '14:30',
            title: {
                k: 'repair',
                site: 'Maison Korba'
            },
            what: {
                k: 'enRoute',
                who: 'Karim Jebali'
            },
            color: '#d78a24'
        },
        {
            time: '16:00',
            title: {
                k: 'meters',
                site: 'Villa Hammamet'
            },
            what: {
                k: 'toAssign'
            },
            color: '#c3454e'
        }
    ],
    energy: [
        {
            k: 'prod',
            value: '211,0',
            ratio: {
                k: 'vsYesterday',
                v: '6,4'
            },
            color: '#3f65ae'
        },
        {
            k: 'self',
            value: '84,6',
            ratio: {
                k: 'rate',
                v: '40,1'
            },
            color: '#168760'
        },
        {
            k: 'inj',
            value: '126,4',
            ratio: {
                k: 'vsYesterday',
                v: '9,3'
            },
            color: '#7f64c5'
        },
        {
            k: 'steg',
            value: '54,6',
            ratio: {
                k: 'cover',
                v: '60,8'
            },
            color: '#c3454e'
        }
    ]
};
var _c;
__turbopack_context__.k.register(_c, "FULL");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/installateur.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CHECKLIST",
    ()=>CHECKLIST,
    "PLANNABLE",
    ()=>PLANNABLE,
    "checklistFor",
    ()=>checklistFor,
    "createClient",
    ()=>createClient,
    "createSite",
    ()=>createSite,
    "planMes",
    ()=>planMes,
    "sendMes",
    ()=>sendMes,
    "slug",
    ()=>slug,
    "startMes",
    ()=>startMes,
    "toggleMesItem",
    ()=>toggleMesItem
]);
// Mock data of the Installateur family: clients, MES (commissioning) board, equipment of created sites.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$exploitant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/exploitant.js [app-client] (ecmascript)");
'use client';
;
;
;
;
// access: active | invited · ai: uses | refused | none
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('instClients', [
    {
        id: 'cl-gharbi',
        name: 'Famille Gharbi',
        type: 'person',
        mail: 'gharbi.f@exemple.tn',
        tel: '+216 98 111 222',
        city: 'Hammamet',
        sites: 1,
        access: 'active',
        ai: 'uses',
        created: '2026-10-12'
    },
    {
        id: 'cl-mabrouk',
        name: 'Famille Mabrouk',
        type: 'person',
        mail: 'mabrouk.h@exemple.tn',
        tel: '+216 97 333 444',
        city: 'Korba',
        sites: 1,
        access: 'active',
        ai: 'refused',
        created: '2026-10-20'
    },
    {
        id: 'cl-toumi',
        name: 'Famille Toumi',
        type: 'person',
        mail: 'toumi.r@exemple.tn',
        tel: '+216 22 555 666',
        city: 'Kélibia',
        sites: 1,
        access: 'active',
        ai: 'uses',
        created: '2026-11-03'
    },
    {
        id: 'cl-sassi',
        name: 'Atelier Sassi',
        type: 'pro',
        mail: 'contact@atelier-sassi.tn',
        tel: '+216 72 777 888',
        city: 'Menzel Temime',
        sites: 1,
        access: 'active',
        ai: 'none',
        created: '2026-11-05'
    },
    {
        id: 'cl-hamdi',
        name: 'Kiosque Hamdi',
        type: 'pro',
        mail: 'hamdi.k@exemple.tn',
        tel: '+216 50 999 000',
        city: 'Soliman',
        sites: 1,
        access: 'invited',
        ai: 'none',
        created: '2026-11-28'
    }
]);
function createClient({ type, first, last, mail, tel, city, actor, role }) {
    const name = `${first} ${last}`.trim();
    let id = '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('instClients', (list)=>{
        id = `cl-${list.length + 1}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        return [
            ...list,
            {
                id,
                name,
                type,
                mail,
                tel,
                city: city || '',
                sites: 0,
                access: 'invited',
                ai: 'none',
                created: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"].slice(0, 10)
            }
        ];
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'Accès client créé',
        target: name,
        detail: mail
    });
    return {
        id,
        name
    };
}
const CHECKLIST = [
    {
        k: 'inverterDeclared',
        section: 'equipment'
    },
    {
        k: 'inverterSerial',
        section: 'equipment'
    },
    {
        k: 'panelsDeclared',
        section: 'equipment'
    },
    {
        k: 'meterL1',
        section: 'equipment'
    },
    {
        k: 'meterL2',
        section: 'equipment',
        tri: true
    },
    {
        k: 'meterL3',
        section: 'equipment',
        tri: true
    },
    {
        k: 'gatewayInstalled',
        section: 'link'
    },
    {
        k: 'sourcesLinked',
        section: 'link'
    },
    {
        k: 'firstMeasure',
        section: 'link'
    },
    {
        k: 'phasesPresent',
        section: 'link',
        tri: true
    },
    {
        k: 'measures24h',
        section: 'link'
    },
    {
        k: 'photosPanels',
        section: 'proof'
    },
    {
        k: 'photoInverter',
        section: 'proof'
    },
    {
        k: 'photoAcBoard',
        section: 'proof'
    },
    {
        k: 'photoDcBoard',
        section: 'proof',
        tri: true
    },
    {
        k: 'pvSigned',
        section: 'proof'
    },
    {
        k: 'clientLinked',
        section: 'client'
    },
    {
        k: 'clientBriefed',
        section: 'client'
    }
];
const checklistFor = (phase)=>CHECKLIST.filter((c)=>phase === 'tri' || !c.tri);
const doneFirst = (phase, n, skip = [])=>checklistFor(phase).filter((c)=>!skip.includes(c.k)).slice(0, n).map((c)=>c.k);
// status: planned | inProgress | toValidate | toFix
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('mesBoard', [
    {
        id: 'b-khelifi',
        site: 'Maison Khelifi',
        client: 'Mounir Khelifi',
        kwc: 10,
        phase: 'tri',
        status: 'planned',
        whenDate: '2026-12-15',
        done: [],
        note: '',
        remarks: ''
    },
    {
        id: 'b-bouargoub',
        site: 'Ferme Bou Argoub',
        client: 'Ferme Ben Ammar',
        kwc: 12,
        phase: 'tri',
        status: 'inProgress',
        whenDate: '2026-12-05',
        done: doneFirst('tri', 11),
        note: ''
    },
    {
        id: 'b-benikhiar',
        site: 'Atelier Béni Khiar',
        client: 'Atelier Sassi',
        kwc: 6,
        phase: 'mono',
        status: 'inProgress',
        whenDate: '2026-12-07',
        done: doneFirst('mono', 4),
        note: ''
    },
    {
        id: 'b-soliman',
        siteId: 'kiosque-soliman',
        site: 'Kiosque Soliman',
        client: 'Kiosque Hamdi',
        kwc: 3,
        phase: 'mono',
        status: 'toValidate',
        whenDate: '2026-12-06',
        done: doneFirst('mono', 14),
        note: '',
        timeline: {
            created: '2026-11-28',
            equipment: '2026-11-28',
            installed: '2026-12-02',
            sent: '2026-12-06'
        }
    },
    {
        id: 'b-korbous',
        site: 'Dar Korbous',
        client: 'Famille Toumi',
        kwc: 5,
        phase: 'mono',
        status: 'toFix',
        whenDate: '2026-12-04',
        done: doneFirst('mono', 13, [
            'photoAcBoard'
        ]),
        note: 'Photo du tableau AC manquante',
        noteKey: 'korbousNote'
    }
]);
const PLANNABLE = [
    {
        id: 'kiosque-soliman',
        site: 'Kiosque Soliman',
        client: 'Kiosque Hamdi',
        kwc: 3,
        phase: 'mono'
    },
    {
        id: 'residence-kelibia',
        site: 'Résidence Kélibia',
        client: 'Syndic Kélibia',
        kwc: 8,
        phase: 'tri'
    },
    {
        id: 'dar-kelibia-ext',
        site: 'Dar Kélibia',
        client: 'Famille Toumi',
        kwc: 2,
        phase: 'mono',
        ext: true
    }
];
function planMes({ option, date, remarks, actor, role }) {
    const p = PLANNABLE.find((x)=>x.id === option);
    if (!p) return null;
    const card = {
        id: `b-${Date.now()}`,
        site: p.ext ? `${p.site}` : p.site,
        ext: !!p.ext,
        client: p.client,
        kwc: p.kwc,
        phase: p.phase,
        status: 'planned',
        whenDate: date,
        done: [],
        note: '',
        remarks: remarks || ''
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesBoard', (cards)=>[
            ...cards,
            card
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'MES planifiée',
        target: p.site,
        detail: date
    });
    return card;
}
function startMes(id, { actor, role }) {
    let site = '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesBoard', (cards)=>cards.map((c)=>{
            if (c.id !== id) return c;
            site = c.site;
            return {
                ...c,
                status: 'inProgress',
                whenDate: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"].slice(0, 10)
            };
        }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'MES démarrée',
        target: site
    });
}
function toggleMesItem(id, key) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesBoard', (cards)=>cards.map((c)=>c.id !== id ? c : {
                ...c,
                done: c.done.includes(key) ? c.done.filter((k)=>k !== key) : [
                    ...c.done,
                    key
                ]
            }));
}
function sendMes(id, { actor, role }) {
    const card = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('mesBoard').find((c)=>c.id === id);
    if (!card) return;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesBoard', (cards)=>cards.map((c)=>c.id === id ? {
                ...c,
                status: 'toValidate',
                whenDate: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"].slice(0, 10),
                note: ''
            } : c));
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('mesValidation')) {
        const items = checklistFor(card.phase);
        const ok = (k)=>card.done.includes(k);
        const rec = {
            id: `mes-${card.id}`,
            siteId: card.siteId || null,
            site: card.site,
            ext: !!card.ext,
            kwc: card.kwc,
            phase: card.phase,
            installer: actor || 'Anis Bouzid',
            declaredAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
            status: 'toValidate',
            comment: '',
            items: [
                {
                    k: 'equipment',
                    ok: ok('inverterDeclared') && ok('inverterSerial'),
                    d: 'equipmentDone',
                    p: {}
                },
                {
                    k: 'meter',
                    ok: ok('sourcesLinked'),
                    d: 'meterDone',
                    p: {}
                },
                {
                    k: 'measures',
                    ok: ok('measures24h'),
                    d: 'measuresDone',
                    p: {}
                },
                {
                    k: 'photos',
                    ok: ok('photosPanels') && ok('photoInverter') && ok('photoAcBoard'),
                    d: 'photosDone',
                    p: {}
                },
                {
                    k: 'pv',
                    ok: ok('pvSigned'),
                    d: 'pvDone',
                    p: {}
                },
                {
                    k: 'client',
                    ok: ok('clientLinked'),
                    d: 'clientDone',
                    p: {
                        client: card.client
                    }
                }
            ],
            itemCount: items.length
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('mesValidation', (list)=>[
                rec,
                ...list.filter((m)=>m.site !== card.site || m.status !== 'toValidate')
            ]);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'MES envoyée à l’exploitant',
        target: card.site
    });
}
// ───────────────────────── Site creation ─────────────────────────
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('siteEquipment', {}); // siteId → { inverter, meters[], gateway }
const slug = (s)=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function createSite(v, { actor, role, userId, orgId }) {
    const id = (()=>{
        const base = slug(v.siteName) || 'nouveau-site';
        const ids = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites') || []).map((s)=>s.id);
        let n = base;
        let i = 2;
        while(ids.includes(n))n = `${base}-${i++}`;
        return n;
    })();
    const site = {
        id,
        name: v.siteName,
        city: v.city,
        client: v.clientName,
        kwc: Number(v.kwc),
        phase: v.phase === 'tri' ? 'Triphasé' : 'Monophasé',
        status: 'commissioning',
        prod: null,
        last: '—',
        quality: 'missing',
        orgId: orgId || 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: userId || 'u-anis',
        technicienIds: [],
        address: v.address,
        createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"]
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>[
            ...list,
            site
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('siteEquipment', (m)=>({
            ...m,
            [id]: {
                inverter: v.inverter,
                meters: v.meters,
                gateway: v.gateway
            }
        }));
    if (v.clientId) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('instClients', (list)=>list.map((c)=>c.id === v.clientId ? {
                ...c,
                sites: c.sites + 1
            } : c));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'Site créé',
        target: v.siteName,
        detail: `${v.kwc} kWc`
    });
    return site;
}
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
}),"[project]/src/mocks/planning.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AGENDA_SEED",
    ()=>AGENDA_SEED,
    "AUTO_SEED",
    ()=>AUTO_SEED,
    "EVENTS_SEED",
    ()=>EVENTS_SEED,
    "MES_TARGETS",
    ()=>MES_TARGETS,
    "REPORTS_SEED",
    ()=>REPORTS_SEED,
    "REQUESTS_SEED",
    ()=>REQUESTS_SEED
]);
// « Work » domain — planning MES/MNT (calendar + requests to plan), technician agenda, reports.
// Client-only module (calls defineSlice). Texts following the language are i18n KEYS prefixed with « @ »
// (namespace `planning`), resolved by `L(t, value)` in src/screens/planning/common.js.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
'use client';
;
const EVENTS_SEED = [
    {
        id: 'ev-1',
        date: '2026-12-07',
        time: '14:00',
        type: 'MNT',
        siteId: 'villa-hammamet',
        label: '@fx.repair'
    },
    {
        id: 'ev-2',
        date: '2026-12-08',
        time: '09:00',
        type: 'MNT',
        siteId: 'residence-nabeul-centre',
        label: '@fx.annualCheck'
    },
    {
        id: 'ev-3',
        date: '2026-12-09',
        time: '09:00',
        type: 'MNT',
        siteId: 'villa-hammamet',
        label: '@fx.phase3'
    },
    {
        id: 'ev-4',
        date: '2026-12-10',
        time: '08:30',
        type: 'MES',
        siteId: 'kiosque-soliman',
        label: '@fx.endMes'
    },
    {
        id: 'ev-5',
        date: '2026-12-10',
        time: '14:00',
        type: 'MNT',
        siteId: 'dar-kelibia',
        label: '@fx.cleaning'
    },
    {
        id: 'ev-6',
        date: '2026-12-11',
        time: '09:00',
        type: 'MES',
        siteId: 'atelier-menzel-temime',
        label: '@fx.extension'
    }
];
const REQUESTS_SEED = [
    {
        id: 'rq-1',
        siteId: 'maison-korba',
        type: 'MNT',
        motif: '@fx.isolation',
        before: '2026-12-15'
    },
    {
        id: 'rq-2',
        siteId: 'dar-kelibia',
        type: 'MNT',
        motif: '@fx.semestrial',
        before: '2026-12-31'
    }
];
const MES_TARGETS = [
    {
        value: 'kiosque-soliman',
        siteId: 'kiosque-soliman',
        name: 'Kiosque Soliman',
        kwc: 3,
        phase: 'mono'
    },
    {
        value: 'residence-kelibia',
        siteId: null,
        name: 'Résidence Kélibia',
        kwc: 8,
        phase: 'tri'
    },
    {
        value: 'dar-kelibia',
        siteId: 'dar-kelibia',
        name: 'Dar Kélibia',
        ext: 2
    }
];
const AGENDA_SEED = [
    {
        id: 'ag-1',
        techId: 'u-karim',
        date: '2026-12-07',
        time: '14:30',
        durMin: 90,
        type: 'critical',
        title: '@fx.repairIso',
        siteId: 'maison-korba',
        jobId: 'int-2041'
    },
    {
        id: 'ag-2',
        techId: 'u-karim',
        date: '2026-12-07',
        time: '16:30',
        durMin: 60,
        type: 'major',
        title: '@fx.offlineGateway',
        siteId: 'villa-hammamet',
        jobId: null
    },
    {
        id: 'ag-3',
        techId: 'u-karim',
        date: '2026-12-08',
        time: '09:00',
        durMin: 120,
        type: 'maintenance',
        title: '@fx.phase3',
        siteId: 'villa-hammamet',
        jobId: null
    },
    {
        id: 'ag-4',
        techId: 'u-karim',
        date: '2026-12-09',
        time: '08:30',
        durMin: 210,
        type: 'mes',
        title: '@fx.endMesWith',
        who: 'Anis Bouzid',
        siteId: 'kiosque-soliman',
        jobId: null
    },
    {
        id: 'ag-5',
        techId: 'u-karim',
        date: '2026-12-10',
        time: '14:00',
        durMin: 60,
        type: 'maintenance',
        title: '@fx.cleaningPanels',
        siteId: 'dar-kelibia',
        jobId: null
    }
];
const REPORTS_SEED = [
    {
        id: 'rp-1',
        name: '@fx.monthly',
        format: 'PDF',
        pages: 12,
        period: {
            month: '2026-11'
        },
        sites: {
            count: 7
        },
        createdAt: '2026-12-01T06:00:00+01:00',
        type: 'energy'
    },
    {
        id: 'rp-2',
        name: '@fx.availability',
        format: 'PDF',
        pages: 4,
        period: {
            month: '2026-11'
        },
        sites: {
            count: 7
        },
        createdAt: '2026-12-01T06:00:00+01:00',
        type: 'availability'
    },
    {
        id: 'rp-3',
        name: '@fx.dailyExport',
        format: 'CSV',
        pages: null,
        period: {
            from: '2026-11-01',
            to: '2026-11-30'
        },
        sites: {
            siteId: 'villa-hammamet'
        },
        createdAt: '2026-11-28T17:42:00+01:00',
        type: 'measures'
    },
    {
        id: 'rp-4',
        name: '@fx.monthly',
        format: 'PDF',
        pages: 12,
        period: {
            month: '2026-10'
        },
        sites: {
            count: 6
        },
        createdAt: '2026-11-01T06:00:00+01:00',
        type: 'energy'
    }
];
const AUTO_SEED = [
    {
        id: 'au-1',
        name: '@fx.monthlyShort',
        freq: 'monthly1',
        recipients: [
            'u-sana',
            'u-med'
        ],
        active: true
    },
    {
        id: 'au-2',
        name: '@fx.availabilityShort',
        freq: 'weekly1',
        recipients: [
            'u-med'
        ],
        active: true
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('planEvents', EVENTS_SEED);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('planRequests', REQUESTS_SEED);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('techAgenda', AGENDA_SEED);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('reportsGenerated', REPORTS_SEED);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('reportsAuto', AUTO_SEED);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/sa.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "CORE_STATUS",
    ()=>CORE_STATUS,
    "DASH_ACTIVITY",
    ()=>DASH_ACTIVITY,
    "DASH_COLLECT",
    ()=>DASH_COLLECT,
    "GOVERNORATES",
    ()=>GOVERNORATES,
    "ORG_SEED",
    ()=>ORG_SEED,
    "PERIODS",
    ()=>PERIODS,
    "SA_ACTOR",
    ()=>SA_ACTOR,
    "TODAY",
    ()=>TODAY,
    "addDays",
    ()=>addDays,
    "addOrgNote",
    ()=>addOrgNote,
    "changeOrgStatus",
    ()=>changeOrgStatus,
    "createOrg",
    ()=>createOrg,
    "dayCurve",
    ()=>dayCurve,
    "daysBetween",
    ()=>daysBetween,
    "findOrg",
    ()=>findOrg,
    "fmtLogAt",
    ()=>fmtLogAt,
    "orgInitials",
    ()=>orgInitials,
    "resendInvitation",
    ()=>resendInvitation,
    "seriesFor",
    ()=>seriesFor,
    "trialLeft",
    ()=>trialLeft,
    "updateOrgInfo",
    ()=>updateOrgInfo
]);
// Super Admin — organisations of the platform + the actions that change them.
//   defineSlice('saOrgs')   28 organisations (the 3 core ones reuse the ids of '@/mocks/data')
//   changeOrgStatus()       ALWAYS with a reason → writes orgStatusLog + audit, and syncs the core
//                           « orgs » slice (which drives the read-only mode of the other roles)
// Client-only module (calls defineSlice).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dayjs/dayjs.min.js [app-client] (ecmascript)");
'use client';
;
;
;
;
;
const GOVERNORATES = [
    'Ariana',
    'Béja',
    'Ben Arous',
    'Bizerte',
    'Gabès',
    'Gafsa',
    'Jendouba',
    'Kairouan',
    'Kasserine',
    'Kébili',
    'Le Kef',
    'Mahdia',
    'La Manouba',
    'Médenine',
    'Monastir',
    'Nabeul',
    'Sfax',
    'Sidi Bouzid',
    'Siliana',
    'Sousse',
    'Tataouine',
    'Tozeur',
    'Tunis',
    'Zaghouan'
];
const TODAY = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"].slice(0, 10); // 2026-12-07 (Africa/Tunis)
const addDays = (iso, n)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dayjs$2f$dayjs$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iso).add(n, 'day').format('YYYY-MM-DD');
const daysBetween = (a, b)=>Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
const SA_ACTOR = 'Yassine Belhaj';
// [id, name, type, status, createdAt, trialEndsAt|expiredAt, adminName, sites, users, prod30, governorate, offline]
const T = [
    [
        'cap-bon-energie',
        'Cap Bon Énergie',
        'B2B',
        'trial',
        '2026-11-23',
        '2026-12-08',
        'Sana Ferchichi',
        7,
        12,
        4210.5,
        'Nabeul',
        1
    ],
    [
        'sahel-solaire-services',
        'Sahel Solaire Services',
        'B2B',
        'trial',
        '2026-11-26',
        '2026-12-11',
        'Walid Mejri',
        3,
        4,
        1102.8,
        'Sousse',
        0
    ],
    [
        'bizerte-photovolt',
        'Bizerte Photovolt',
        'B2C',
        'trial',
        '2026-11-27',
        '2026-12-12',
        'Rim Chaabane',
        2,
        3,
        640.2,
        'Bizerte',
        0
    ],
    [
        'tozeur-sun-sarl',
        'Tozeur Sun SARL',
        'B2B',
        'trial',
        '2026-11-27',
        '2026-12-12',
        'Hédi Laabidi',
        1,
        2,
        null,
        'Tozeur',
        0
    ],
    [
        'kairouan-pv-services',
        'Kairouan PV Services',
        'B2B',
        'read-only',
        '2026-11-13',
        '2026-11-28',
        'Nadia Ghodbane',
        5,
        8,
        2980.0,
        'Kairouan',
        1
    ],
    [
        'djerba-sun-install',
        'Djerba Sun Install',
        'B2B',
        'active',
        '2026-03-02',
        null,
        'Karim Ouni',
        41,
        57,
        38412.7,
        'Médenine',
        2
    ],
    [
        'sfax-energie-solaire',
        'Sfax Énergie Solaire',
        'B2C',
        'active',
        '2026-05-14',
        null,
        'Amel Kchaou',
        18,
        26,
        15890.3,
        'Sfax',
        1
    ],
    [
        'gabes-energie-verte',
        'Gabès Énergie Verte',
        'B2B',
        'suspended',
        '2026-06-09',
        null,
        'Mourad Hamdi',
        6,
        9,
        3015.6,
        'Gabès',
        3
    ],
    [
        'monastir-solaire-plus',
        'Monastir Solaire Plus',
        'B2B',
        'trial',
        '2026-12-06',
        '2026-12-21',
        'Salma Gharbi',
        2,
        3,
        912.4,
        'Monastir',
        0
    ],
    [
        'sousse-energie-durable',
        'Sousse Énergie Durable',
        'B2C',
        'trial',
        '2026-12-01',
        '2026-12-16',
        'Anouar Zouari',
        1,
        2,
        288.9,
        'Sousse',
        0
    ],
    [
        'nabeul-solaire-pro',
        'Nabeul Solaire Pro',
        'B2B',
        'active',
        '2026-01-15',
        null,
        'Hatem Ben Salah',
        12,
        19,
        9120.4,
        'Nabeul',
        0
    ],
    [
        'hammamet-eco-energie',
        'Hammamet Éco Énergie',
        'B2C',
        'active',
        '2026-02-09',
        null,
        'Ines Ayari',
        9,
        14,
        6411.0,
        'Nabeul',
        0
    ],
    [
        'gafsa-photovoltaique',
        'Gafsa Photovoltaïque',
        'B2B',
        'active',
        '2026-03-18',
        null,
        'Slim Jlassi',
        7,
        11,
        5320.7,
        'Gafsa',
        1
    ],
    [
        'medenine-soleil',
        'Médenine Soleil',
        'B2B',
        'active',
        '2026-03-25',
        null,
        'Lotfi Karray',
        5,
        7,
        3880.1,
        'Médenine',
        0
    ],
    [
        'tataouine-energies',
        'Tataouine Énergies',
        'B2B',
        'active',
        '2026-04-02',
        null,
        'Sarra Dridi',
        3,
        5,
        1450.9,
        'Tataouine',
        0
    ],
    [
        'beja-agri-solaire',
        'Béja Agri Solaire',
        'B2B',
        'active',
        '2026-04-21',
        null,
        'Faten Mnif',
        11,
        16,
        7742.6,
        'Béja',
        0
    ],
    [
        'jendouba-pv-services',
        'Jendouba PV Services',
        'B2B',
        'active',
        '2026-05-06',
        null,
        'Ramzi Saidi',
        4,
        6,
        2210.3,
        'Jendouba',
        0
    ],
    [
        'le-kef-energie-verte',
        'Le Kef Énergie Verte',
        'B2B',
        'active',
        '2026-05-27',
        null,
        'Dorra Hamrouni',
        6,
        9,
        3560.8,
        'Le Kef',
        0
    ],
    [
        'siliana-solar-group',
        'Siliana Solar Group',
        'B2B',
        'active',
        '2026-06-15',
        null,
        'Marwen Tlili',
        2,
        4,
        940.5,
        'Siliana',
        0
    ],
    [
        'zaghouan-energie',
        'Zaghouan Énergie',
        'B2C',
        'active',
        '2026-06-30',
        null,
        'Yosra Cherif',
        3,
        4,
        1204.2,
        'Zaghouan',
        0
    ],
    [
        'mahdia-sun-tech',
        'Mahdia Sun Tech',
        'B2B',
        'active',
        '2026-07-12',
        null,
        'Chokri Baccouche',
        8,
        12,
        4905.7,
        'Mahdia',
        1
    ],
    [
        'ariana-eco-habitat',
        'Ariana Éco Habitat',
        'B2C',
        'active',
        '2026-07-28',
        null,
        'Leila Ben Youssef',
        4,
        5,
        1688.4,
        'Ariana',
        0
    ],
    [
        'tunis-solaire-conseil',
        'Tunis Solaire Conseil',
        'B2B',
        'active',
        '2026-08-10',
        null,
        'Bilel Nasri',
        14,
        22,
        10870.9,
        'Tunis',
        1
    ],
    [
        'ben-arous-industrie-pv',
        'Ben Arous Industrie PV',
        'B2B',
        'active',
        '2026-09-03',
        null,
        'Kamel Rekik',
        9,
        13,
        8230.3,
        'Ben Arous',
        0
    ],
    [
        'sidi-bouzid-agri-pv',
        'Sidi Bouzid Agri PV',
        'B2B',
        'active',
        '2026-09-24',
        null,
        'Hanen Ouertani',
        5,
        8,
        3105.6,
        'Sidi Bouzid',
        0
    ],
    [
        'kebili-oasis-energie',
        'Kébili Oasis Énergie',
        'B2B',
        'active',
        '2026-10-14',
        null,
        'Mehdi Soussi',
        2,
        3,
        760.0,
        'Kébili',
        0
    ],
    [
        'kasserine-solaire',
        'Kasserine Solaire',
        'B2B',
        'read-only',
        '2026-10-30',
        '2026-11-30',
        'Nejib Ferjani',
        14,
        20,
        1830.2,
        'Kasserine',
        0
    ],
    [
        'manouba-energie-propre',
        'Manouba Énergie Propre',
        'B2C',
        'read-only',
        '2026-11-17',
        '2026-12-02',
        'Rym Haddad',
        10,
        15,
        602.5,
        'La Manouba',
        0
    ]
];
const slug = (s)=>s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '');
const initials = (name)=>name.split(/\s+/).filter((w)=>w.length > 1 || /[A-Z]/.test(w)).slice(0, 2).map((w)=>w[0]).join('').toUpperCase();
const orgInitials = (name)=>initials(name);
const CAP_BON = {
    taxId: '1532478/B/M/000',
    address: 'Rue Habib Bourguiba, Nabeul',
    city: 'Nabeul',
    phone: '+216 72 000 000',
    techs: 3,
    clients: 5,
    adminPending: false,
    commissioning: 1,
    history: [
        {
            id: 'h1',
            key: 'create',
            days: 15,
            ts: '2026-11-23T10:12:00+01:00',
            by: 'Yassine B. (STARK)'
        },
        {
            id: 'h2',
            key: 'reminder',
            n: 5,
            ts: '2026-12-03T08:00:00+01:00',
            by: 'system',
            tone: 'sun'
        },
        {
            id: 'h3',
            key: 'reminder',
            n: 1,
            ts: '2026-12-07T08:00:00+01:00',
            by: 'system',
            tone: 'warn'
        }
    ],
    notes: [
        {
            id: 'n1',
            text: 'Contact obtenu au salon ENR Tunis.',
            by: 'Yassine B. (STARK)',
            ts: '2026-11-23T10:15:00+01:00'
        }
    ],
    ai: 'off'
};
const ORG_SEED = T.map(_c = ([id, name, type, status, createdAt, end, adminName, sites, users, prod30, gov, offline])=>{
    const isCore = id === 'cap-bon-energie';
    const trialDays = status === 'trial' || status === 'read-only' ? Math.max(15, daysBetween(createdAt, end)) : null;
    const base = {
        id,
        name,
        type,
        status,
        createdAt,
        adminName,
        adminEmail: `${slug(adminName).split('.').map((p, i, a)=>i === 0 ? p[0] : p).join('.')}@exemple.tn`,
        adminPending: id === 'sahel-solaire-services',
        trialEndsAt: status === 'trial' ? end : null,
        expiredAt: status === 'read-only' ? end : null,
        trialDays,
        sites,
        users,
        prod30,
        gov,
        city: gov,
        offline,
        techs: Math.max(0, Math.round(users * 0.25)),
        clients: Math.max(0, Math.round(users * 0.42)),
        taxId: `${1000000 + id.length * 7919 % 900000}/${'ABCDEFG'[id.length % 7]}/M/000`,
        address: `Avenue de la République, ${gov}`,
        phone: '+216 71 000 000',
        history: [
            {
                id: 'h1',
                key: 'create',
                days: trialDays || 15,
                ts: `${createdAt}T09:30:00+01:00`,
                by: 'Yassine B. (STARK)'
            }
        ],
        notes: [],
        ai: 'off'
    };
    return isCore ? {
        ...base,
        ...CAP_BON
    } : base;
});
_c1 = ORG_SEED;
// a few orgs have the AI enabled (see saAi.js: per-org table)
for (const o of ORG_SEED)if ([
    'cap-bon-energie',
    'djerba-sun-install',
    'sfax-energie-solaire'
].includes(o.id)) o.ai = 'on';
// sites of the platform (dashboard « 214 sites surveillés ») – sum of org.sites
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('saOrgs', ORG_SEED);
const CORE_STATUS = {
    trial: 'trial',
    active: 'active',
    'read-only': 'read-only',
    suspended: 'suspended'
};
function trialLeft(o) {
    if (!o || o.status !== 'trial' || !o.trialEndsAt) return null;
    return Math.max(0, daysBetween(TODAY, o.trialEndsAt));
}
function findOrg(orgs, id) {
    return orgs.find((o)=>o.id === id) || null;
}
function changeOrgStatus({ orgId, to, reason, days, informAdmin = true, actor = SA_ACTOR }) {
    const trimmed = String(reason || '').trim();
    if (trimmed.length < 10) return {
        ok: false,
        error: 'reason'
    };
    const org = findOrg((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saOrgs'), orgId);
    if (!org) return {
        ok: false,
        error: 'org'
    };
    const from = org.status;
    let trialEndsAt = org.trialEndsAt;
    let expiredAt = org.expiredAt;
    if (to === 'trial') {
        const base = trialEndsAt && trialEndsAt > TODAY ? trialEndsAt : TODAY;
        trialEndsAt = addDays(base, Number(days) || 0);
        expiredAt = null;
    } else if (to === 'active') {
        trialEndsAt = null;
        expiredAt = null;
    } else if (to === 'read-only') {
        expiredAt = TODAY;
        trialEndsAt = null;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saOrgs', (list)=>list.map((o)=>o.id === orgId ? {
                ...o,
                status: to,
                trialEndsAt,
                expiredAt
            } : o));
    // keep the core session slice in step: it is what makes the other roles read-only / suspended
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('orgs', (list)=>list.map((o)=>o.id === orgId ? {
                ...o,
                status: CORE_STATUS[to],
                trialEndsAt
            } : o));
    const kind = to === 'trial' && from === 'trial' ? 'extend' : to;
    const entry = {
        id: `log-${((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('orgStatusLog') || []).length + 1}`,
        orgId,
        orgName: org.name,
        from,
        to,
        kind,
        reason: trimmed,
        days: to === 'trial' ? Number(days) || 0 : null,
        trialEndsAt,
        informAdmin,
        actor,
        at: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
        ts: Date.now()
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('orgStatusLog', (list)=>[
            entry,
            ...list
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role: 'super-admin',
        action: `Changement de statut : ${from} → ${to}`,
        target: org.name,
        detail: trimmed
    });
    return {
        ok: true,
        entry,
        trialEndsAt
    };
}
function resendInvitation(orgId) {
    const org = findOrg((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saOrgs'), orgId);
    if (!org) return null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: SA_ACTOR,
        role: 'super-admin',
        action: 'Invitation renvoyée',
        target: org.name,
        detail: org.adminEmail
    });
    return org;
}
function updateOrgInfo(orgId, patch) {
    const org = findOrg((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saOrgs'), orgId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saOrgs', (list)=>list.map((o)=>o.id === orgId ? {
                ...o,
                ...patch
            } : o));
    if (org) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: SA_ACTOR,
        role: 'super-admin',
        action: 'Fiche organisation modifiée',
        target: org.name
    });
}
function addOrgNote(orgId, text) {
    const note = {
        id: `n-${Date.now()}`,
        text: text.trim(),
        by: 'Yassine B. (STARK)',
        ts: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"]
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saOrgs', (list)=>list.map((o)=>o.id === orgId ? {
                ...o,
                notes: [
                    ...o.notes || [],
                    note
                ]
            } : o));
}
const slugId = (s)=>s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function createOrg(f) {
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saOrgs');
    let id = slugId(f.name) || 'organisation';
    if (list.some((o)=>o.id === id)) id = `${id}-${list.length + 1}`;
    const days = Number(f.trialDays) || 15;
    const org = {
        id,
        name: f.name.trim(),
        type: f.type,
        status: 'trial',
        createdAt: TODAY,
        adminName: `${f.adminFirst} ${f.adminLast}`.trim(),
        adminEmail: f.adminEmail.trim(),
        adminPending: true,
        trialEndsAt: addDays(TODAY, days),
        expiredAt: null,
        trialDays: days,
        sites: 0,
        users: 1,
        prod30: null,
        gov: f.gov,
        city: f.city || f.gov,
        offline: 0,
        techs: 0,
        clients: 0,
        taxId: f.taxId || '',
        address: f.city || f.gov,
        phone: f.phone,
        contactName: f.contactName,
        contactEmail: f.contactEmail,
        history: [
            {
                id: 'h1',
                key: 'create',
                days,
                ts: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
                by: 'Yassine B. (STARK)'
            }
        ],
        notes: f.note ? [
            {
                id: 'n1',
                text: f.note.trim(),
                by: 'Yassine B. (STARK)',
                ts: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"]
            }
        ] : [],
        ai: 'off'
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saOrgs', (l)=>[
            ...l,
            org
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: SA_ACTOR,
        role: 'super-admin',
        action: 'Organisation créée',
        target: org.name,
        detail: `Essai ${days} jours · invitation ${org.adminEmail}`
    });
    return org;
}
const fmtLogAt = (iso, lng = 'fr')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtDateTime"])(new Date(iso), lng);
;
const PERIODS = {
    7: {
        prod: 66874,
        delta: 3.1
    },
    30: {
        prod: 286412,
        delta: 4.8
    },
    90: {
        prod: 842960,
        delta: 6.2
    }
};
const DASH_COLLECT = {
    growatt: 'ok',
    pzemConnected: 631,
    pzemTotal: 642,
    calc: 'ok',
    last: '14:45',
    offline: 11,
    offline24: 2
};
const DASH_ACTIVITY = [
    {
        id: 'a1',
        kind: 'created',
        title: 'orgCreated',
        who: 'Tozeur Sun SARL',
        extra: {
            days: 15
        },
        when: {
            key: 'hoursAgo',
            n: 2
        }
    },
    {
        id: 'a2',
        kind: 'extended',
        title: 'trialExtended',
        who: 'Sahel Solaire Services',
        extra: {
            days: 4
        },
        when: {
            key: 'hoursAgo',
            n: 3
        }
    },
    {
        id: 'a3',
        kind: 'invited',
        title: 'userInvited',
        who: 'Karim Jebali · Cap Bon Énergie',
        when: {
            key: 'hoursAgo',
            n: 4
        }
    },
    {
        id: 'a4',
        kind: 'offline',
        title: 'siteOffline',
        who: 'Villa Hammamet · Cap Bon Énergie',
        when: {
            key: 'hoursMinAgo',
            h: 3,
            m: 12
        }
    },
    {
        id: 'a5',
        kind: 'activated',
        title: 'orgActivated',
        who: 'Sfax Énergie Solaire',
        when: {
            key: 'yesterday',
            at: '16:20'
        }
    }
];
// deterministic generators for the charts (kWh, all organisations)
const bell = (h, peak, w)=>Math.max(0, peak * Math.exp(-(((h - 12.6) / w) ** 2)));
function dayCurve() {
    const out = [];
    const nowIdx = 14 * 4 + 3; // 14:45
    for(let i = 0; i <= 96; i += 1){
        const h = i / 4;
        const x = `${String(Math.floor(h)).padStart(2, '0')}:${String(i % 4 * 15).padStart(2, '0')}`;
        if (i > nowIdx) {
            out.push({
                x,
                production: null,
                consumption: null,
                selfConsumption: null
            });
            continue;
        }
        const prod = h < 6.2 || h > 19 ? 0 : Math.round(bell(h, 540, 3.1) * 10) / 10;
        const cons = Math.round((150 + 80 * Math.exp(-(((h - 13) / 3.6) ** 2)) + i % 7) * 10) / 10;
        out.push({
            x,
            production: prod,
            consumption: cons,
            selfConsumption: Math.round(Math.min(prod, cons) * 0.97 * 10) / 10
        });
    }
    return out;
}
const wiggle = (i, a)=>Math.sin(i * 1.7) * a + Math.cos(i * 0.6) * a * 0.6;
function seriesFor(period) {
    if (period === 'jour') return {
        kind: 'day',
        rows: dayCurve()
    };
    if (period === 'semaine') {
        const labels = [
            '01/12',
            '02/12',
            '03/12',
            '04/12',
            '05/12',
            '06/12',
            '07/12'
        ];
        return {
            kind: 'week',
            rows: labels.map((x, i)=>{
                const p = i === 6 ? null : 9400 + wiggle(i, 700);
                const c = i === 6 ? null : 6800 + wiggle(i + 2, 300);
                return {
                    x,
                    production: p && Math.round(p),
                    consumption: c && Math.round(c),
                    selfConsumption: p && c && Math.round(Math.min(p, c) * 0.72)
                };
            })
        };
    }
    if (period === 'mois') {
        return {
            kind: 'month',
            rows: Array.from({
                length: 30
            }, (_, i)=>{
                const d = i + 8;
                const dd = d > 30 ? d - 30 : d;
                const mm = d > 30 ? '12' : '11';
                const p = 9500 + wiggle(i, 1400);
                const c = 6900 + wiggle(i + 3, 380);
                if (i === 29) return {
                    x: `${String(dd).padStart(2, '0')}/${mm}`,
                    production: null,
                    consumption: null,
                    selfConsumption: null
                };
                return {
                    x: `${String(dd).padStart(2, '0')}/${mm}`,
                    production: Math.round(p),
                    consumption: Math.round(c),
                    selfConsumption: Math.round(Math.min(p, c) * 0.74)
                };
            })
        };
    }
    // année 2026: décembre est en cours (donnée absente = trou, jamais 0)
    const keys = [
        '01',
        '02',
        '03',
        '04',
        '05',
        '06',
        '07',
        '08',
        '09',
        '10',
        '11',
        '12'
    ];
    return {
        kind: 'year',
        rows: keys.map((k, i)=>{
            if (k === '12') return {
                x: k,
                production: null,
                consumption: null,
                selfConsumption: null
            };
            const season = 1 + 0.45 * Math.sin((i + 1) / 12 * Math.PI * 2);
            const p = 270000 * season;
            const c = 205000 + wiggle(i, 9000);
            return {
                x: k,
                production: Math.round(p),
                consumption: Math.round(c),
                selfConsumption: Math.round(Math.min(p, c) * 0.7)
            };
        })
    };
}
var _c, _c1;
__turbopack_context__.k.register(_c, "ORG_SEED$T.map");
__turbopack_context__.k.register(_c1, "ORG_SEED");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/saAi.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AI_FEATURES",
    ()=>AI_FEATURES,
    "patchAi",
    ()=>patchAi,
    "saveSub",
    ()=>saveSub,
    "setAiFeature",
    ()=>setAiFeature,
    "setAiOrg",
    ()=>setAiOrg,
    "withdrawSub",
    ()=>withdrawSub
]);
// Super Admin — AI configuration (W7) and sub-processor register.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/sa.js [app-client] (ecmascript) <locals>");
'use client';
;
;
;
const AI_FEATURES = [
    'chat',
    'alertGuide',
    'billExplain',
    'reportSummary'
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('saAi', {
    platform: true,
    features: {
        chat: true,
        alertGuide: true,
        billExplain: true,
        reportSummary: false
    },
    retention: '90',
    humanTo: 'org-then-n2',
    language: 'user',
    // per organisation: allowed, active functions, clients who refused, monthly limit (null = unlimited)
    orgs: [
        {
            id: 'cap-bon-energie',
            allowed: true,
            active: 3,
            refused: 1,
            limit: 2000
        },
        {
            id: 'djerba-sun-install',
            allowed: true,
            active: 4,
            refused: 2,
            limit: null
        },
        {
            id: 'sfax-energie-solaire',
            allowed: true,
            active: 2,
            refused: 1,
            limit: 1000
        },
        {
            id: 'kairouan-pv-services',
            allowed: false,
            active: null,
            refused: null,
            limit: null
        }
    ],
    // messages per day, 1–7 December (the 7th is the day in progress)
    usage: [
        {
            d: '01',
            n: 118
        },
        {
            d: '02',
            n: 131
        },
        {
            d: '03',
            n: 92
        },
        {
            d: '04',
            n: 150
        },
        {
            d: '05',
            n: 124
        },
        {
            d: '06',
            n: 71
        },
        {
            d: '07',
            n: 109
        }
    ],
    novemberMessages: 3412,
    humanRate: 6.2
});
const audit = (action, target, detail = '')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SA_ACTOR"],
        role: 'super-admin',
        action,
        target,
        detail
    });
function patchAi(patch, auditAction, target, detail) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saAi', (s)=>({
            ...s,
            ...patch
        }));
    if (auditAction) audit(auditAction, target, detail);
}
const setAiFeature = (key, on)=>{
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saAi', (s)=>({
            ...s,
            features: {
                ...s.features,
                [key]: on
            }
        }));
    audit('Fonction IA modifiée', key, on ? 'on' : 'off');
};
function setAiOrg(id, allowed) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saAi', (s)=>({
            ...s,
            orgs: s.orgs.map((o)=>o.id === id ? {
                    ...o,
                    allowed,
                    active: allowed ? o.active ?? 3 : null,
                    refused: allowed ? o.refused ?? 0 : null
                } : o)
        }));
    audit('IA organisation modifiée', id, allowed ? 'on' : 'off');
}
// sub-processors (« registre des tiers qui traitent les données de la plateforme »)
// data: identity | energy | conversations · status: active | review | withdrawn · agreement: { date, file } | null
const SUBS = [
    {
        id: 's-atlas',
        name: 'Atlas Cloud SA',
        service: 'Hébergement',
        data: [
            'identity',
            'energy'
        ],
        country: 'Tunisie',
        transfer: false,
        safeguards: '',
        authorityRef: '',
        agreement: {
            date: '2026-12-01',
            file: 'accord-atlas-cloud.pdf'
        },
        status: 'active',
        reviewedAt: '2026-12-01',
        reviewDue: '2027-12-01'
    },
    {
        id: 's-ai',
        name: '[FOURNISSEUR IA]',
        service: 'Assistant IA',
        data: [
            'conversations'
        ],
        country: '[PAYS]',
        transfer: true,
        safeguards: '',
        authorityRef: '',
        agreement: null,
        status: 'review',
        reviewedAt: null,
        reviewDue: '2026-12-15'
    },
    {
        id: 's-mail',
        name: 'Courrier Plus SARL',
        service: 'Envoi des e-mails',
        data: [
            'identity'
        ],
        country: 'Tunisie',
        transfer: false,
        safeguards: '',
        authorityRef: '',
        agreement: {
            date: '2026-11-15',
            file: 'accord-courrier-plus.pdf'
        },
        status: 'active',
        reviewedAt: '2026-11-15',
        reviewDue: '2027-11-15'
    },
    {
        id: 's-old',
        name: 'Ancien hébergeur',
        service: 'Hébergement',
        data: [
            'energy'
        ],
        country: 'Tunisie',
        transfer: false,
        safeguards: '',
        authorityRef: '',
        agreement: {
            date: '2025-01-10',
            file: 'accord-ancien-hebergeur.pdf'
        },
        status: 'withdrawn',
        reviewedAt: '2026-06-30',
        reviewDue: null,
        withdrawReason: 'Contrat terminé, données migrées chez Atlas Cloud SA.'
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('saSubs', SUBS);
function saveSub(s) {
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saSubs');
    const exists = list.some((x)=>x.id === s.id);
    const next = {
        ...s
    };
    if (s.status === 'review' && s.name && !/^\[.*\]$/.test(s.name) && s.agreement && !/^\[.*\]$/.test(s.country)) {
        next.status = 'active';
        next.reviewedAt = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TODAY"];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saSubs', exists ? list.map((x)=>x.id === s.id ? next : x) : [
        ...list,
        next
    ]);
    audit(exists ? 'Sous-traitant modifié' : 'Sous-traitant ajouté', next.name);
    return next;
}
function withdrawSub(id, reason) {
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saSubs').find((x)=>x.id === id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saSubs', (l)=>l.map((x)=>x.id === id ? {
                ...x,
                status: 'withdrawn',
                reviewedAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TODAY"],
                reviewDue: null,
                withdrawReason: reason.trim()
            } : x));
    audit('Sous-traitant retiré', s?.name || id, reason.trim());
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/saOrgDetail.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "coreSitesOf",
    ()=>coreSitesOf,
    "siteStatusOf",
    ()=>siteStatusOf,
    "usersOf",
    ()=>usersOf
]);
// Pure generators (no store) for the tabs of an organisation's fiche: users and sites.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-client] (ecmascript)");
;
const FIRST = [
    'Amine',
    'Salma',
    'Walid',
    'Ines',
    'Hatem',
    'Rim',
    'Slim',
    'Sarra',
    'Lotfi',
    'Dorra',
    'Marwen',
    'Yosra',
    'Chokri',
    'Leila',
    'Bilel',
    'Hanen',
    'Kamel',
    'Nour',
    'Fedi',
    'Meriem'
];
const LAST = [
    'Ben Ali',
    'Gharbi',
    'Mejri',
    'Ayari',
    'Jlassi',
    'Karray',
    'Dridi',
    'Mnif',
    'Saidi',
    'Tlili',
    'Cherif',
    'Nasri',
    'Rekik',
    'Soussi',
    'Haddad',
    'Zouari',
    'Ferjani',
    'Baccouche',
    'Mansouri',
    'Ouertani'
];
const norm = (s)=>s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '.');
function usersOf(org) {
    const out = [];
    const push = (name, role, state = 'active', email)=>out.push({
            id: `${org.id}-${out.length}`,
            name,
            role,
            state,
            email: email || `${norm(name)}@exemple.tn`,
            last: state === 'invited' ? null : `0${out.length % 7 + 1}/12/2026`
        });
    if (org.id === 'cap-bon-energie') {
        for (const p of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PEOPLE"].filter((x)=>x.orgId === org.id || x.orgIds?.includes(org.id)))push(p.name, p.role, p.active === false ? 'disabled' : 'active', p.email);
        push('Hela Mansouri', 'exploitant');
        for (const n of [
            'Hichem Gharbi',
            'Nadia Mabrouk',
            'Wassim Ennour',
            'Sofien Ben Ammar'
        ])push(n, 'client');
        return out;
    }
    push(org.adminName, 'admin', org.adminPending ? 'invited' : 'active', org.adminEmail);
    let i = 0;
    const next = ()=>`${FIRST[i % FIRST.length]} ${LAST[(i * 7 + 3) % LAST.length]}${i++ >= 20 ? ` ${i}` : ''}`;
    const techs = Math.min(org.techs || 0, org.users - 1);
    const clients = Math.min(org.clients || 0, org.users - 1 - techs);
    const rest = org.users - 1 - techs - clients;
    for(let k = 0; k < rest; k += 1)push(next(), k % 3 === 2 ? 'installateur' : 'exploitant');
    for(let k = 0; k < techs; k += 1)push(next(), 'technicien');
    for(let k = 0; k < clients; k += 1)push(next(), 'client');
    return out;
}
const siteStatusOf = (s)=>({
        connected: 'ok',
        late: 'ok',
        offline: 'offline',
        unattached: 'commissioning'
    })[s] || 'ok';
function coreSitesOf(orgId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITES"].filter((s)=>s.orgId === orgId).map((s)=>({
            id: s.id,
            name: s.name,
            city: s.city,
            phase: s.phase === 'Triphasé' ? 'tri' : 'mono',
            status: s.status
        }));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/saRef.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SEVERITIES",
    ()=>SEVERITIES,
    "addTariff",
    ()=>addTariff,
    "duplicateTariff",
    ()=>duplicateTariff,
    "importCodes",
    ()=>importCodes,
    "saveCode",
    ()=>saveCode,
    "saveTariff",
    ()=>saveTariff
]);
// Super Admin — référentiels: inverter fault codes (P2) and the STEG regulatory tariff grids (P2).
// Tariff values are placeholders to replace by the official STEG schedule (as in the design):
// the platform sells nothing, there are no prices, plans or online payment here.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/sa.js [app-client] (ecmascript) <locals>");
'use client';
;
;
;
const SEVERITIES = [
    'critical',
    'major',
    'minor',
    'info'
];
/** severity: critical|major|minor|info · models: array or 'all' · guide: array of 3-5 steps (client wording) */ const CODES = [
    {
        id: 'c-202',
        code: '202',
        brand: 'Growatt',
        models: [
            'MOD',
            'MIN'
        ],
        technical: 'Isolement PV faible',
        client: 'Problème d’isolement des panneaux',
        severity: 'critical',
        autoTicket: true,
        clientClose: false,
        modifiedAt: '2026-12-03',
        guide: [
            'Ne touchez pas à l’installation et éloignez les enfants.',
            'Notez si l’écran de l’onduleur affiche un voyant rouge.',
            'Un technicien va être envoyé : vous serez prévenu.'
        ]
    },
    {
        id: 'c-117',
        code: '117',
        brand: 'Growatt',
        models: 'all',
        technical: 'Tension réseau élevée',
        client: 'La tension du réseau est trop haute',
        severity: 'minor',
        autoTicket: false,
        clientClose: true,
        modifiedAt: '2026-11-28',
        guide: [
            'Vérifiez que l’onduleur est allumé.',
            'Attendez 30 minutes : la tension revient souvent seule.',
            'Si l’alerte revient, demandez de l’aide depuis l’application.',
            'Un technicien pourra vous rappeler.'
        ]
    },
    {
        id: 'c-104',
        code: '104',
        brand: 'Growatt',
        models: [
            'MOD'
        ],
        technical: 'Défaut ventilateur',
        client: 'Le ventilateur de l’onduleur est bloqué',
        severity: 'major',
        autoTicket: true,
        clientClose: false,
        modifiedAt: '2026-11-20',
        guide: [
            'Vérifiez que rien ne bouche les grilles de l’onduleur.',
            'Ne touchez pas au ventilateur.',
            'Un technicien interviendra sous 48 heures.'
        ]
    },
    {
        id: 'c-300',
        code: '300',
        brand: 'Growatt',
        models: 'all',
        technical: 'Communication perdue',
        client: 'L’onduleur n’envoie plus de données',
        severity: 'major',
        autoTicket: true,
        clientClose: true,
        modifiedAt: '2026-11-12',
        guide: [
            'Vérifiez que la box internet est allumée.',
            'Redémarrez la box, puis patientez 10 minutes.',
            'Si rien ne change, un technicien sera prévenu.'
        ]
    },
    {
        id: 'c-021',
        code: '021',
        brand: 'Growatt',
        models: [
            'MIN'
        ],
        technical: 'Mise à jour disponible',
        client: 'Une mise à jour est prête',
        severity: 'info',
        autoTicket: false,
        clientClose: false,
        modifiedAt: '2026-11-02',
        guide: []
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('saCodes', CODES);
const grid = (id, name, status, effect, extra = {})=>({
        id,
        name,
        status,
        effect,
        tranches: [
            {
                from: 0,
                to: 200,
                price: '[PRIX 1]'
            },
            {
                from: 201,
                to: 300,
                price: '[PRIX 2]'
            },
            {
                from: 301,
                to: 500,
                price: '[PRIX 3]'
            },
            {
                from: 501,
                to: null,
                price: '[PRIX 4]'
            }
        ],
        fixed: '[MONTANT]',
        contributions: '[MONTANT]',
        vat: '[TAUX]',
        injection: '[RÈGLE]',
        ...extra
    });
const TARIFFS = [
    grid('t-bt-res-2027', 'btResidential', 'upcoming', '2027-01-01'),
    grid('t-bt-res-2026', 'btResidential', 'active', '2026-01-01'),
    grid('t-bt-pro-2026', 'btProfessional', 'active', '2026-01-01'),
    grid('t-bt-res-2025', 'btResidential', 'archived', '2025-01-01')
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('saTariffs', TARIFFS);
const audit = (action, target, detail = '')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SA_ACTOR"],
        role: 'super-admin',
        action,
        target,
        detail
    });
function saveCode(code) {
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saCodes');
    const exists = list.some((c)=>c.id === code.id);
    const next = {
        ...code,
        modifiedAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TODAY"]
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saCodes', exists ? list.map((c)=>c.id === code.id ? next : c) : [
        next,
        ...list
    ]);
    audit(exists ? 'Code défaut modifié' : 'Code défaut ajouté', `${next.brand} · ${next.code}`);
    return next;
}
function importCodes(rows) {
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saCodes');
    const byKey = new Map(list.map((c)=>[
            `${c.brand}|${c.code}`.toLowerCase(),
            c
        ]));
    let n = 0;
    const added = [];
    for (const r of rows){
        const key = `${r.brand}|${r.code}`.toLowerCase();
        const prev = byKey.get(key);
        const next = {
            id: prev?.id || `c-${r.code}-${list.length + added.length + 1}`,
            models: 'all',
            autoTicket: false,
            clientClose: false,
            guide: [],
            ...prev,
            ...r,
            modifiedAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TODAY"]
        };
        if (prev) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saCodes', (l)=>l.map((c)=>c.id === prev.id ? next : c));
        else added.push(next);
        n += 1;
    }
    if (added.length) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saCodes', (l)=>[
            ...added,
            ...l
        ]);
    audit('Import CSV de codes défauts', 'Codes défauts onduleurs', String(n));
    return n;
}
function saveTariff(g) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saTariffs', (l)=>l.map((x)=>x.id === g.id ? g : x));
    audit('Grille tarifaire STEG enregistrée', g.name, g.effect);
}
function duplicateTariff(id) {
    const g = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('saTariffs').find((x)=>x.id === id);
    if (!g) return null;
    const copy = {
        ...g,
        id: `t-${Date.now()}`,
        status: 'upcoming',
        effect: '2027-01-01',
        tranches: g.tranches.map((t)=>({
                ...t
            }))
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saTariffs', (l)=>[
            copy,
            ...l
        ]);
    audit('Grille tarifaire STEG dupliquée', g.name, g.effect);
    return copy;
}
function addTariff(name = 'btResidential') {
    const copy = grid(`t-${Date.now()}`, name, 'upcoming', '2027-07-01');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('saTariffs', (l)=>[
            copy,
            ...l
        ]);
    audit('Nouvelle grille tarifaire STEG', name, copy.effect);
    return copy;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/saSources.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MEASURES",
    ()=>MEASURES,
    "SOURCE_SITES",
    ()=>SOURCE_SITES,
    "SOURCE_STATES",
    ()=>SOURCE_STATES,
    "SOURCE_SUMMARY",
    ()=>SOURCE_SUMMARY,
    "SOURCE_TYPES",
    ()=>SOURCE_TYPES
]);
// Super Admin — measurement sources (inverters + PZEM meters) of every site of the platform.
// 214 sites; the first five are the ones of the design, the rest is generated deterministically
// from the organisations' site counts (src/mocks/sa.js) so that the totals always add up.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/sa.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-client] (ecmascript)");
'use client';
;
;
;
const SOURCE_SUMMARY = {
    connected: 631,
    total: 642,
    late: 13,
    lateAt: {
        name: 'Hammamet',
        n: 4
    },
    offline24: 11,
    offline3d: 2,
    incomplete: 4
};
const SOURCE_STATES = [
    'connected',
    'late',
    'offline',
    'unattached'
];
const SOURCE_TYPES = [
    'inverter',
    'pzem'
];
const MEASURES = [
    'production',
    'consumption'
];
const eq = (id, kind, label, serial, measure, phase, completeness, state, last, kw)=>({
        id,
        kind,
        label,
        serial,
        measure,
        phase,
        completeness,
        state,
        last,
        kw
    });
const EXPLICIT = [
    {
        id: 'villa-hammamet',
        name: 'Villa Hammamet',
        orgId: 'cap-bon-energie',
        phase: 'tri',
        coverage: {
            prod: true,
            p1: true,
            p2: true,
            p3: true
        },
        completeness: 48,
        state: 'offline',
        last: '07/12 11:35',
        hours: 3.2,
        equipments: [
            eq('GRT-HAMM01', 'inverter', 'Growatt MOD 10KTL3-X', 'GRT-HAMM01', 'production', null, 48, 'offline', '07/12 11:35', 5.03),
            eq('PZ-0194', 'pzem', 'PZEM-004T', 'PZ-0194', 'consumption', 3, 45, 'late', '07/12 10:58', 0.23)
        ]
    },
    {
        id: 'maison-korba',
        name: 'Maison Korba',
        orgId: 'cap-bon-energie',
        phase: 'tri',
        coverage: {
            prod: true,
            p1: true,
            p2: true,
            p3: true
        },
        completeness: 100,
        state: 'connected',
        last: '07/12 14:45',
        equipments: [
            eq('GRT-KORB01', 'inverter', 'Growatt MOD 10KTL3-X', 'GRT-KORB01', 'production', null, 100, 'connected', '07/12 14:45', 3.84),
            eq('PZ-0211', 'pzem', 'PZEM-004T', 'PZ-0211', 'consumption', 1, 100, 'connected', '07/12 14:45', 0.41)
        ]
    },
    {
        id: 'kiosque-soliman',
        name: 'Kiosque Soliman',
        orgId: 'cap-bon-energie',
        phase: 'mono',
        coverage: {
            prod: true,
            p1: false
        },
        completeness: 57,
        state: 'unattached',
        last: '07/12 14:30',
        equipments: [
            eq('GRT-SOLI01', 'inverter', 'Growatt MIN 3000TL-X', 'GRT-SOLI01', 'production', null, 57, 'connected', '07/12 14:30', 1.12)
        ]
    },
    {
        id: 'centre-commercial-sfax-nord',
        name: 'Centre commercial Sfax Nord',
        orgId: 'djerba-sun-install',
        phase: 'tri',
        coverage: {
            prod: true,
            p1: true,
            p2: true,
            p3: true
        },
        completeness: 99.6,
        state: 'connected',
        last: '07/12 14:45',
        equipments: [
            eq('GRT-SFNO01', 'inverter', 'Growatt MID 25KTL3-X', 'GRT-SFNO01', 'production', null, 99.6, 'connected', '07/12 14:45', 14.2),
            eq('PZ-0302', 'pzem', 'PZEM-004T', 'PZ-0302', 'consumption', 1, 99.6, 'connected', '07/12 14:45', 2.2)
        ]
    },
    {
        id: 'atelier-kairouan-sud',
        name: 'Atelier Kairouan Sud',
        orgId: 'kairouan-pv-services',
        phase: 'tri',
        coverage: {
            prod: true,
            p1: true,
            p2: true,
            p3: true
        },
        completeness: 100,
        state: 'connected',
        last: '07/12 14:45',
        equipments: [
            eq('GRT-KAIR01', 'inverter', 'Growatt MOD 8KTL3-X', 'GRT-KAIR01', 'production', null, 100, 'connected', '07/12 14:45', 4.6),
            eq('PZ-0415', 'pzem', 'PZEM-004T', 'PZ-0415', 'consumption', 2, 100, 'connected', '07/12 14:45', 0.9)
        ]
    }
];
// Cap Bon's other core sites (ids of '@/mocks/data'), all connected
const CORE_REST = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITES"].filter((s)=>![
        'villa-hammamet',
        'maison-korba',
        'kiosque-soliman'
    ].includes(s.id)).map(_c = (s, i)=>({
        id: s.id,
        name: s.name,
        orgId: 'cap-bon-energie',
        phase: s.phase === 'Triphasé' ? 'tri' : 'mono',
        coverage: s.phase === 'Triphasé' ? {
            prod: true,
            p1: true,
            p2: true,
            p3: true
        } : {
            prod: true,
            p1: true
        },
        completeness: 100,
        state: 'connected',
        last: '07/12 14:45',
        equipments: [
            eq(`GRT-CB${i + 11}`, 'inverter', 'Growatt MOD 6KTL3-X', `GRT-CB${i + 11}`, 'production', null, 100, 'connected', '07/12 14:45', 2.5),
            eq(`PZ-05${i + 20}`, 'pzem', 'PZEM-004T', `PZ-05${i + 20}`, 'consumption', 1, 100, 'connected', '07/12 14:45', 0.6)
        ]
    }));
_c1 = CORE_REST;
const KINDS = [
    'Villa',
    'Maison',
    'Résidence',
    'Ferme',
    'Atelier',
    'Kiosque',
    'Entrepôt',
    'École',
    'Clinique',
    'Hôtel',
    'Usine',
    'Station'
];
const PLACES = [
    'El Manar',
    'Les Jasmins',
    'Ennasr',
    'Medina',
    'Les Oliviers',
    'Ezzahra',
    'La Corniche',
    'Ghazela',
    'Les Palmiers',
    'Ennour',
    'Horizon',
    'Les Dunes',
    'El Amel',
    'Beb Bhar',
    'Sidi Ali'
];
let seed = 20261207;
const rnd = ()=>{
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
};
function generate() {
    const left = {
        ...Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ORG_SEED"].map((o)=>[
                o.id,
                o.sites
            ]))
    };
    for (const s of [
        ...EXPLICIT,
        ...CORE_REST
    ])left[s.orgId] -= 1;
    const out = [];
    let n = 0;
    for (const org of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sa$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ORG_SEED"]){
        for(let k = 0; k < Math.max(0, left[org.id]); k += 1){
            n += 1;
            const phase = rnd() < 0.55 ? 'tri' : 'mono';
            const r = rnd();
            let state = 'connected';
            if (r > 0.965) state = 'unattached';
            else if (r > 0.93) state = 'offline';
            else if (r > 0.88) state = 'late';
            const c = state === 'connected' ? 99 + Math.round(rnd() * 10) / 10 : state === 'late' ? 90 + Math.round(rnd() * 80) / 10 : state === 'offline' ? 30 + Math.round(rnd() * 400) / 10 : 40 + Math.round(rnd() * 300) / 10;
            const completeness = Math.min(100, c);
            const name = `${KINDS[Math.floor(rnd() * KINDS.length)]} ${PLACES[Math.floor(rnd() * PLACES.length)]} ${n}`;
            const hh = state === 'connected' ? '14:45' : state === 'late' ? '14:05' : '09:50';
            const id = `gen-${n}`;
            out.push({
                id,
                name,
                orgId: org.id,
                phase,
                coverage: phase === 'tri' ? {
                    prod: true,
                    p1: true,
                    p2: true,
                    p3: true
                } : {
                    prod: true,
                    p1: state !== 'unattached'
                },
                completeness,
                state,
                last: `07/12 ${hh}`,
                equipments: [
                    eq(`GRT-${String(1000 + n)}`, 'inverter', 'Growatt MOD 8KTL3-X', `GRT-${1000 + n}`, 'production', null, completeness, state === 'unattached' ? 'connected' : state, `07/12 ${hh}`, state === 'connected' ? Math.round((2 + rnd() * 6) * 100) / 100 : null),
                    ...(phase === 'tri' ? [
                        1,
                        2,
                        3
                    ] : [
                        1
                    ]).map((p)=>eq(`PZ-${2000 + n * 3 + p}`, 'pzem', 'PZEM-004T', `PZ-${2000 + n * 3 + p}`, 'consumption', p, completeness, state === 'unattached' ? 'unattached' : state, `07/12 ${hh}`, state === 'connected' ? Math.round((0.2 + rnd()) * 100) / 100 : null))
                ]
            });
        }
    }
    return out;
}
const SOURCE_SITES = [
    ...EXPLICIT,
    ...CORE_REST,
    ...generate()
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('saSources', SOURCE_SITES);
var _c, _c1;
__turbopack_context__.k.register(_c, "CORE_REST$SITES.filter((s) => !['villa-hammamet', 'maison-korba', 'kiosque-soliman'].includes(s.id)).map");
__turbopack_context__.k.register(_c1, "CORE_REST");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/sites-data.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Pure fictitious data of the « sites » family (no store, safe to import anywhere).
// Extends the core SITES of mocks/data.js — same ids, never changed. Texts that must follow the
// language are i18n KEYS of the `sites` namespace (data.*); names, serial numbers and dates stay data.
// A missing measurement is `null` (never 0).
/** pin positions of the illustrative Cap Bon map, in % of the 900×716 drawing: [x, y] */ __turbopack_context__.s([
    "DEFAULT_EXT",
    ()=>DEFAULT_EXT,
    "EXPLOITANTS",
    ()=>EXPLOITANTS,
    "EXT",
    ()=>EXT,
    "MAP_ME",
    ()=>MAP_ME,
    "MAP_PINS",
    ()=>MAP_PINS,
    "QUALITY_COLOR",
    ()=>QUALITY_COLOR,
    "QUALITY_TONE",
    ()=>QUALITY_TONE,
    "STATUS_COLOR",
    ()=>STATUS_COLOR,
    "STATUS_ORDER",
    ()=>STATUS_ORDER,
    "TECHNICIANS",
    ()=>TECHNICIANS,
    "exploitantName",
    ()=>exploitantName,
    "extOf",
    ()=>extOf,
    "missingBand",
    ()=>missingBand,
    "todaySeries",
    ()=>todaySeries
]);
const MAP_PINS = {
    'villa-hammamet': [
        37.91,
        82.14
    ],
    'maison-korba': [
        59.82,
        57.43
    ],
    'residence-nabeul-centre': [
        48.64,
        74.86
    ],
    'ferme-grombalia': [
        27.27,
        54.29
    ],
    'dar-kelibia': [
        81.18,
        19.0
    ],
    'atelier-menzel-temime': [
        71.55,
        28.57
    ],
    'kiosque-soliman': [
        26.36,
        40.29
    ]
};
const MAP_ME = [
    37.78,
    78.21
];
const QUALITY_TONE = {
    complete: 'ok',
    estimated: 'yellow',
    missing: 'warn'
};
const QUALITY_COLOR = {
    complete: '#168760',
    estimated: '#7a5a00',
    missing: '#a8661a'
};
const STATUS_COLOR = {
    ok: '#168760',
    fault: '#c3454e',
    offline: '#71809b',
    commissioning: '#d78a24',
    disabled: '#8a96ac'
};
const STATUS_ORDER = [
    'ok',
    'fault',
    'offline',
    'commissioning'
];
const dev = (name, sn, role, phase, installed)=>({
        name,
        sn,
        role,
        phase,
        installed
    });
const EXT = {
    'villa-hammamet': {
        quality: 'missing',
        since: '3 h 12',
        coords: [
            36.4002,
            10.6167
        ],
        gov: 'Nabeul',
        street: 'villa',
        access: 'villa',
        orient: [
            'south',
            30
        ],
        km: 12,
        min: 20,
        commissioning: {
            date: '14/10/2026',
            by: 'Med Trabelsi'
        },
        nextMaintenance: '14/04/2027',
        clientAccess: true,
        sea: 'hammamet',
        today: {
            cut: '11:35',
            totals: {
                prod: 19.8,
                auto: 6.9,
                inj: 12.9,
                steg: 4.3
            }
        },
        devices: [
            dev('Growatt MOD 10KTL3-X', 'GRT3A21045', 'inverter', null, '14/10/2026'),
            dev('PZEM-004T', 'PZ-0192', 'meter', 1, '14/10/2026'),
            dev('PZEM-004T', 'PZ-0193', 'meter', 2, '14/10/2026'),
            dev('PZEM-004T', 'PZ-0194', 'meter', 3, '14/10/2026')
        ],
        srcState: [
            [
                'offline',
                48,
                '07/12/2026 11:35'
            ],
            [
                'offline',
                48,
                '07/12/2026 11:35'
            ],
            [
                'offline',
                48,
                '07/12/2026 11:35'
            ],
            [
                'late',
                45,
                '07/12/2026 10:58'
            ]
        ],
        gaps: [
            {
                k: 'since',
                time: '11:35'
            },
            {
                k: 'phase',
                n: 3,
                date: '03/12'
            }
        ],
        gapsEstimated: false,
        docs: [
            [
                'photoRoof',
                'photo',
                '14/10/2026',
                '2,4 Mo'
            ],
            [
                'photoPanels',
                'photo',
                '14/10/2026',
                '3,1 Mo'
            ],
            [
                'photoInverter',
                'photo',
                '14/10/2026',
                '1,8 Mo'
            ],
            [
                'photoMeters',
                'photo',
                '14/10/2026',
                '1,6 Mo'
            ],
            [
                'photoAccess',
                'photo',
                '12/10/2026',
                '2,0 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '12/10/2026',
                '0,8 Mo'
            ],
            [
                'docDatasheet',
                'doc',
                '12/10/2026',
                '1,2 Mo'
            ],
            [
                'docCommissioning',
                'doc',
                '14/10/2026',
                '0,4 Mo'
            ],
            [
                'docClientForm',
                'doc',
                '10/10/2026',
                '0,2 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '08/10/2026',
                'Anis Bouzid'
            ],
            [
                'checked',
                '12/10/2026',
                'Karim Jebali'
            ],
            [
                'validated',
                '14/10/2026',
                'Med Trabelsi'
            ]
        ],
        tech: {
            km: 2,
            intervention: {
                time: '16:30',
                tone: 'warn'
            }
        }
    },
    'maison-korba': {
        quality: 'complete',
        since: '2 h 14',
        coords: [
            36.5762,
            10.8612
        ],
        gov: 'Nabeul',
        street: 'korba',
        access: 'korba',
        orient: [
            'south',
            28
        ],
        km: 18,
        min: 28,
        commissioning: {
            date: '02/09/2026',
            by: 'Med Trabelsi'
        },
        nextMaintenance: '02/03/2027',
        clientAccess: true,
        sea: 'hammamet',
        today: {
            cut: '14:30',
            totals: {
                prod: 21.4,
                auto: 8.1,
                inj: 13.3,
                steg: 5.2
            }
        },
        devices: [
            dev('Growatt MOD 10KTL3-X', 'GRT3A21046', 'inverter', null, '02/09/2026'),
            dev('PZEM-004T', 'PZ-0201', 'meter', 1, '02/09/2026'),
            dev('PZEM-004T', 'PZ-0202', 'meter', 2, '02/09/2026'),
            dev('PZEM-004T', 'PZ-0203', 'meter', 3, '02/09/2026')
        ],
        srcState: [
            [
                'fault',
                96,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ]
        ],
        gaps: [],
        gapsEstimated: false,
        docs: [
            [
                'photoRoof',
                'photo',
                '02/09/2026',
                '2,6 Mo'
            ],
            [
                'photoInverter',
                'photo',
                '02/09/2026',
                '1,9 Mo'
            ],
            [
                'photoMeters',
                'photo',
                '02/09/2026',
                '1,5 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '30/08/2026',
                '0,9 Mo'
            ],
            [
                'docCommissioning',
                'doc',
                '02/09/2026',
                '0,4 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '25/08/2026',
                'Anis Bouzid'
            ],
            [
                'checked',
                '30/08/2026',
                'Karim Jebali'
            ],
            [
                'validated',
                '02/09/2026',
                'Med Trabelsi'
            ]
        ],
        tech: {
            km: 18,
            intervention: {
                time: '14:30',
                tone: 'danger'
            }
        }
    },
    'residence-nabeul-centre': {
        quality: 'complete',
        since: null,
        coords: [
            36.4513,
            10.7356
        ],
        gov: 'Nabeul',
        street: 'residence',
        access: 'residence',
        orient: [
            'south',
            25
        ],
        km: 6,
        min: 12,
        commissioning: {
            date: '21/06/2026',
            by: 'Med Trabelsi'
        },
        nextMaintenance: '21/12/2026',
        clientAccess: true,
        sea: 'hammamet',
        today: {
            cut: '14:30',
            totals: {
                prod: 58.2,
                auto: 31.0,
                inj: 27.2,
                steg: 14.6
            }
        },
        devices: [
            dev('Huawei SUN2000-15KTL', 'HW2K15A0871', 'inverter', null, '21/06/2026'),
            dev('PZEM-004T', 'PZ-0301', 'meter', 1, '21/06/2026'),
            dev('PZEM-004T', 'PZ-0302', 'meter', 2, '21/06/2026'),
            dev('PZEM-004T', 'PZ-0303', 'meter', 3, '21/06/2026')
        ],
        srcState: [
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                99,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ]
        ],
        gaps: [],
        gapsEstimated: false,
        docs: [
            [
                'photoRoof',
                'photo',
                '21/06/2026',
                '3,0 Mo'
            ],
            [
                'photoPanels',
                'photo',
                '21/06/2026',
                '2,8 Mo'
            ],
            [
                'photoInverter',
                'photo',
                '21/06/2026',
                '1,7 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '18/06/2026',
                '1,0 Mo'
            ],
            [
                'docDatasheet',
                'doc',
                '18/06/2026',
                '1,4 Mo'
            ],
            [
                'docCommissioning',
                'doc',
                '21/06/2026',
                '0,4 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '10/06/2026',
                'Anis Bouzid'
            ],
            [
                'checked',
                '17/06/2026',
                'Sami Bouaziz'
            ],
            [
                'validated',
                '21/06/2026',
                'Med Trabelsi'
            ]
        ],
        tech: {
            km: 11,
            intervention: null
        }
    },
    'ferme-grombalia': {
        quality: 'complete',
        since: null,
        coords: [
            36.5995,
            10.5016
        ],
        gov: 'Nabeul',
        street: 'ferme',
        access: 'ferme',
        orient: [
            'southEast',
            20
        ],
        km: 24,
        min: 32,
        commissioning: {
            date: '12/05/2026',
            by: 'Med Trabelsi'
        },
        nextMaintenance: '12/11/2026',
        clientAccess: false,
        sea: 'tunis',
        today: {
            cut: '14:30',
            totals: {
                prod: 30.1,
                auto: 12.3,
                inj: 17.8,
                steg: 7.9
            }
        },
        devices: [
            dev('Growatt MOD 8KTL3-X', 'GRT3A20877', 'inverter', null, '12/05/2026'),
            dev('PZEM-004T', 'PZ-0401', 'meter', 1, '12/05/2026'),
            dev('PZEM-004T', 'PZ-0402', 'meter', 2, '12/05/2026'),
            dev('PZEM-004T', 'PZ-0403', 'meter', 3, '12/05/2026')
        ],
        srcState: [
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                98,
                '07/12/2026 14:45'
            ]
        ],
        gaps: [],
        gapsEstimated: false,
        docs: [
            [
                'photoRoof',
                'photo',
                '12/05/2026',
                '2,2 Mo'
            ],
            [
                'photoInverter',
                'photo',
                '12/05/2026',
                '1,6 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '08/05/2026',
                '0,7 Mo'
            ],
            [
                'docCommissioning',
                'doc',
                '12/05/2026',
                '0,4 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '30/04/2026',
                'Anis Bouzid'
            ],
            [
                'checked',
                '07/05/2026',
                'Sami Bouaziz'
            ],
            [
                'validated',
                '12/05/2026',
                'Med Trabelsi'
            ]
        ],
        tech: {
            km: 27,
            intervention: null
        }
    },
    'dar-kelibia': {
        quality: 'estimated',
        since: null,
        coords: [
            36.8477,
            11.0939
        ],
        gov: 'Nabeul',
        street: 'dar',
        access: 'dar',
        orient: [
            'south',
            30
        ],
        km: 62,
        min: 55,
        commissioning: {
            date: '03/04/2026',
            by: 'Med Trabelsi'
        },
        nextMaintenance: '03/10/2027',
        clientAccess: true,
        sea: 'tunis',
        today: {
            cut: '14:30',
            totals: {
                prod: 24.6,
                auto: 9.4,
                inj: 15.2,
                steg: 3.1
            }
        },
        devices: [
            dev('Growatt MIN 6000TL-X', 'GRT1B30512', 'inverter', null, '03/04/2026'),
            dev('PZEM-004T', 'PZ-0501', 'meter', null, '03/04/2026')
        ],
        srcState: [
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                93,
                '07/12/2026 14:45'
            ]
        ],
        gaps: [
            {
                k: 'day',
                date: '05/12'
            }
        ],
        gapsEstimated: true,
        docs: [
            [
                'photoRoof',
                'photo',
                '03/04/2026',
                '2,1 Mo'
            ],
            [
                'photoMeters',
                'photo',
                '03/04/2026',
                '1,4 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '31/03/2026',
                '0,6 Mo'
            ],
            [
                'docClientForm',
                'doc',
                '29/03/2026',
                '0,2 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '20/03/2026',
                'Anis Bouzid'
            ],
            [
                'checked',
                '31/03/2026',
                'Karim Jebali'
            ],
            [
                'validated',
                '03/04/2026',
                'Med Trabelsi'
            ]
        ],
        tech: {
            km: 63,
            intervention: null
        }
    },
    'atelier-menzel-temime': {
        quality: 'complete',
        since: null,
        coords: [
            36.7798,
            10.9845
        ],
        gov: 'Nabeul',
        street: 'atelier',
        access: 'atelier',
        orient: [
            'south',
            25
        ],
        km: 41,
        min: 45,
        commissioning: {
            date: '06/12/2026',
            by: 'Med Trabelsi'
        },
        nextMaintenance: '06/06/2027',
        clientAccess: true,
        sea: 'tunis',
        today: {
            cut: '14:30',
            totals: {
                prod: 22.9,
                auto: 14.2,
                inj: 8.7,
                steg: 6.0
            }
        },
        devices: [
            dev('Huawei SUN2000-6KTL', 'HW2K06B1190', 'inverter', null, '06/12/2026'),
            dev('PZEM-004T', 'PZ-0601', 'meter', null, '06/12/2026')
        ],
        srcState: [
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ],
            [
                'ok',
                100,
                '07/12/2026 14:45'
            ]
        ],
        gaps: [],
        gapsEstimated: false,
        docs: [
            [
                'photoRoof',
                'photo',
                '05/12/2026',
                '2,3 Mo'
            ],
            [
                'photoInverter',
                'photo',
                '05/12/2026',
                '1,7 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '02/12/2026',
                '0,7 Mo'
            ],
            [
                'docCommissioning',
                'doc',
                '06/12/2026',
                '0,4 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '24/11/2026',
                'Anis Bouzid'
            ],
            [
                'checked',
                '02/12/2026',
                'Sami Bouaziz'
            ],
            [
                'validated',
                '06/12/2026',
                'Med Trabelsi'
            ]
        ],
        tech: {
            km: 52,
            intervention: null
        }
    },
    'kiosque-soliman': {
        quality: 'missing',
        since: null,
        coords: [
            36.6905,
            10.4922
        ],
        gov: 'Nabeul',
        street: 'kiosque',
        access: 'kiosque',
        orient: [
            'south',
            20
        ],
        km: 41,
        min: 42,
        commissioning: null,
        nextMaintenance: null,
        clientAccess: false,
        sea: 'tunis',
        today: {
            cut: null,
            totals: {
                prod: null,
                auto: null,
                inj: null,
                steg: null
            }
        },
        devices: [
            dev('Growatt MIN 3000TL-X', 'GRT1B31208', 'inverter', null, '04/12/2026'),
            dev('PZEM-004T', 'PZ-0701', 'meter', null, '04/12/2026')
        ],
        srcState: [
            [
                'pending',
                null,
                null
            ],
            [
                'pending',
                null,
                null
            ]
        ],
        gaps: [
            {
                k: 'none'
            }
        ],
        gapsEstimated: false,
        docs: [
            [
                'photoRoof',
                'photo',
                '04/12/2026',
                '2,0 Mo'
            ],
            [
                'docDiagram',
                'doc',
                '02/12/2026',
                '0,6 Mo'
            ],
            [
                'docClientForm',
                'doc',
                '01/12/2026',
                '0,2 Mo'
            ]
        ],
        mes: [
            [
                'requested',
                '03/12/2026',
                'Anis Bouzid'
            ],
            [
                'scheduled',
                '09/12/2026',
                'Karim Jebali'
            ]
        ],
        tech: {
            km: 41,
            intervention: null,
            mes: '09/12'
        }
    }
};
const DEFAULT_EXT = {
    quality: 'missing',
    since: null,
    coords: [
        36.45,
        10.73
    ],
    gov: 'Nabeul',
    street: null,
    access: null,
    orient: null,
    km: null,
    min: null,
    commissioning: null,
    nextMaintenance: null,
    clientAccess: false,
    sea: 'hammamet',
    today: {
        cut: null,
        totals: {
            prod: null,
            auto: null,
            inj: null,
            steg: null
        }
    },
    devices: [],
    srcState: [],
    gaps: [
        {
            k: 'none'
        }
    ],
    gapsEstimated: false,
    docs: [],
    mes: [],
    tech: {
        km: null,
        intervention: null
    }
};
const extOf = (siteOrId)=>EXT[typeof siteOrId === 'string' ? siteOrId : siteOrId?.id] || DEFAULT_EXT;
const EXPLOITANTS = [
    {
        id: 'u-med',
        name: 'Med Trabelsi',
        kind: 'exploitant',
        fem: false,
        base: 0
    },
    {
        id: 'u-ines',
        name: 'Ines Gharsalli',
        kind: 'exploitant',
        fem: true,
        base: 2
    },
    {
        id: 'ext-sahel-maintenance',
        name: 'Sahel Maintenance',
        kind: 'subcontractor',
        until: '31/12/2026'
    }
];
const TECHNICIANS = [
    {
        id: 'tech-rami',
        name: 'Rami Jlassi',
        kind: 'technician',
        week: 3,
        current: true
    },
    {
        id: 'tech-sami',
        name: 'Sami Ben Salem',
        kind: 'technician',
        week: 1
    },
    {
        id: 'ext-sahel-maintenance',
        name: 'Sahel Maintenance',
        kind: 'subcontractor',
        until: '31/12/2026'
    }
];
const exploitantName = (id)=>EXPLOITANTS.find((e)=>e.id === id)?.name || '—';
// ───────────────────────── today's curve (every 30 minutes, kW) ─────────────────────────
const toMin = (hhmm)=>{
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
};
const NOW_MIN = 14 * 60 + 47;
const hh = (m)=>`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const sun = (h)=>h < 6.5 || h > 18.5 ? 0 : Math.sin(Math.PI * (h - 6.5) / 12);
const load = (h)=>0.35 + 0.25 * Math.sin(Math.PI * (h - 4) / 10) ** 2 + (h > 6.5 && h < 8.5 ? 0.35 : 0) + (h > 18.5 && h < 22.5 ? 0.7 : 0);
function todaySeries(siteId) {
    const e = extOf(siteId);
    const cut = e.today.cut ? toMin(e.today.cut) : null;
    const pts = [];
    for(let m = 0; m < 24 * 60; m += 30)pts.push({
        x: hh(m),
        m,
        p: sun(m / 60),
        c: load(m / 60)
    });
    const present = (m)=>cut !== null && m <= cut && m <= NOW_MIN;
    const sp = pts.filter((p)=>present(p.m)).reduce((s, p)=>s + p.p * 0.5, 0);
    const sc = pts.filter((p)=>present(p.m)).reduce((s, p)=>s + p.c * 0.5, 0);
    const { prod, auto, steg } = e.today.totals;
    const kp = prod != null && sp ? prod / sp : 0;
    const kc = auto != null && steg != null && sc ? (auto + steg) / sc : 0;
    return pts.map((p)=>({
            x: p.x,
            production: present(p.m) ? Math.round(p.p * kp * 100) / 100 : null,
            consumption: present(p.m) ? Math.round(p.c * kc * 100) / 100 : null
        }));
}
function missingBand(siteId) {
    const e = extOf(siteId);
    if (!e.today.cut) return null;
    const cut = toMin(e.today.cut);
    if (cut >= NOW_MIN - 30) return null; // measurement is up to date
    const first = Math.floor(cut / 30) * 30 + 30;
    const last = Math.floor(NOW_MIN / 30) * 30;
    return {
        x1: hh(first),
        x2: hh(last)
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/sites.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "assignExploitant",
    ()=>assignExploitant,
    "assignTechnician",
    ()=>assignTechnician,
    "createSite",
    ()=>createSite,
    "deactivateSite",
    ()=>deactivateSite,
    "reactivateSite",
    ()=>reactivateSite,
    "requestIntervention",
    ()=>requestIntervention,
    "updateSite",
    ()=>updateSite,
    "useSiteOps",
    ()=>useSiteOps
]);
// Client-only: registers the slices of the « sites » family and holds the actions that write to the store.
// The core `sites` slice (mocks/core.js) stays the single source of the list: edits, creation, (de)activation
// and assignment write to it, so every role's perimeter sees the change. Never import from server code.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/core.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/** siteOps: technician assignment, intervention requests, status before deactivation, chatbot refusal */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('siteOps', {
    technician: {},
    requests: [],
    prevStatus: {},
    deactivation: {}
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('assistant', {
    refused: false,
    messages: null
});
const slug = (s)=>String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const who = (ctx)=>ctx?.user?.name || '—';
function updateSite(ctx, id, patch, action = 'site update') {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>list.map((s)=>s.id === id ? {
                ...s,
                ...patch
            } : s));
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites').find((x)=>x.id === id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action,
        target: s?.name || id,
        detail: Object.keys(patch).join(', ')
    });
}
function createSite(ctx, v) {
    const sites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites');
    let id = slug(v.name) || 'site';
    let n = 2;
    while(sites.some((s)=>s.id === id))id = `${slug(v.name)}-${n++}`;
    const site = {
        id,
        name: v.name,
        city: v.city,
        client: v.client,
        kwc: Number(v.kwc),
        phase: v.phase,
        status: 'commissioning',
        prod: null,
        last: '—',
        quality: 'missing',
        orgId: ctx.org?.id,
        exploitantId: 'u-med',
        installerId: null,
        technicienIds: []
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>[
            ...list,
            site
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action: 'site create',
        target: site.name
    });
    return site;
}
function deactivateSite(ctx, id, reason) {
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites').find((x)=>x.id === id);
    if (!s || s.status === 'disabled') return;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('siteOps', (o)=>({
            ...o,
            prevStatus: {
                ...o.prevStatus,
                [id]: s.status
            },
            deactivation: {
                ...o.deactivation,
                [id]: reason
            }
        }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>list.map((x)=>x.id === id ? {
                ...x,
                status: 'disabled'
            } : x));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action: 'site deactivate',
        target: s.name,
        detail: reason
    });
}
function reactivateSite(ctx, id) {
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites').find((x)=>x.id === id);
    if (!s) return;
    const prev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('siteOps').prevStatus[id] || 'ok';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>list.map((x)=>x.id === id ? {
                ...x,
                status: prev
            } : x));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action: 'site reactivate',
        target: s.name
    });
}
function assignExploitant(ctx, id, exploitantId) {
    const e = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EXPLOITANTS"].find((x)=>x.id === exploitantId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('sites', (list)=>list.map((x)=>x.id === id ? {
                ...x,
                exploitantId
            } : x));
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites').find((x)=>x.id === id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action: 'site assign exploitant',
        target: s?.name || id,
        detail: e?.name
    });
}
function assignTechnician(ctx, id, techId) {
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TECHNICIANS"].find((x)=>x.id === techId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('siteOps', (o)=>({
            ...o,
            technician: {
                ...o.technician,
                [id]: techId
            }
        }));
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites').find((x)=>x.id === id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action: 'site assign technician',
        target: s?.name || id,
        detail: t?.name
    });
}
function requestIntervention(ctx, id, toId, byEmail) {
    const e = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EXPLOITANTS"].find((x)=>x.id === toId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('siteOps', (o)=>({
            ...o,
            requests: [
                ...o.requests,
                {
                    id: `req-${o.requests.length + 1}`,
                    siteId: id,
                    to: toId,
                    byEmail,
                    by: who(ctx)
                }
            ]
        }));
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('sites').find((x)=>x.id === id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: who(ctx),
        role: ctx?.role,
        action: 'site request intervention',
        target: s?.name || id,
        detail: e?.name
    });
}
function useSiteOps() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"])('siteOps')[0];
}
_s(useSiteOps, "/4wqaNJZ/BDiw63u4aFu6DefNNo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/support.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createRequest",
    ()=>createRequest,
    "nextRequestId",
    ()=>nextRequestId,
    "replyL2",
    ()=>replyL2,
    "replyRequest",
    ()=>replyRequest,
    "setL2Status",
    ()=>setL2Status
]);
// Mock data of the Support family. Two linked slices:
//   supportRequests : what an organisation member sees (Admin client · Exploitant · Installateur)
//   supportL2       : the same requests escalated to STARK (Super Admin « Support niveau 2 »)
// Seed texts live in the `support` locale (key `k` → seed.<k>.*); texts typed by the user are stored as is.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/clock.js [app-client] (ecmascript)");
'use client';
;
;
;
const T = (k, from, extra = {})=>({
        k,
        from,
        ...extra
    });
_c = T;
// status: waitStark | answered | inProgress | resolved · category: account | data | reports | bills | other
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('supportRequests', [
    {
        id: 'SUP-2026-0185',
        scope: 'admin',
        k: 'r0185',
        category: 'account',
        status: 'waitStark',
        openedAt: '2026-12-03T15:20:00+01:00',
        lastAt: '2026-12-07T14:02:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0179',
        scope: 'admin',
        k: 'r0179',
        category: 'account',
        status: 'answered',
        openedAt: '2026-12-05T09:10:00+01:00',
        lastAt: '2026-12-06T17:30:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0158',
        scope: 'admin',
        k: 'r0158',
        category: 'bills',
        status: 'resolved',
        openedAt: '2026-11-22T11:00:00+01:00',
        lastAt: '2026-11-25T10:00:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0188',
        scope: 'exploitant',
        k: 'r0188',
        category: 'account',
        status: 'answered',
        openedAt: '2026-12-04T10:12:00+01:00',
        lastAt: '2026-12-07T16:40:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0181',
        scope: 'exploitant',
        k: 'r0181',
        category: 'reports',
        status: 'inProgress',
        openedAt: '2026-12-05T08:30:00+01:00',
        lastAt: '2026-12-06T11:05:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0163',
        scope: 'exploitant',
        k: 'r0163',
        category: 'data',
        status: 'resolved',
        openedAt: '2026-11-26T14:00:00+01:00',
        lastAt: '2026-11-28T09:00:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0190',
        scope: 'installateur',
        k: 'r0190',
        category: 'data',
        status: 'waitStark',
        openedAt: '2026-12-05T09:30:00+01:00',
        lastAt: '2026-12-07T09:47:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    },
    {
        id: 'SUP-2026-0176',
        scope: 'installateur',
        k: 'r0176',
        category: 'account',
        status: 'resolved',
        openedAt: '2026-11-30T15:00:00+01:00',
        lastAt: '2026-12-01T10:00:00+01:00',
        messages: [
            T('m1', 'me'),
            T('m2', 'stark', {
                who: 'Sana K.'
            })
        ]
    }
]);
// priority: high | normal | low · status: new | inProgress | waiting | escalated | resolved · category: data | account | bills | ai
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('supportL2', [
    {
        id: 'SUP-0142',
        k: 'l0142',
        org: 'Cap Bon Énergie',
        requester: 'exploitant',
        category: 'data',
        priority: 'high',
        status: 'inProgress',
        assignee: 'Yassine B.',
        ageH: 2,
        context: {
            org: 'Cap Bon Énergie',
            site: 'Villa Hammamet',
            inverter: 'Growatt MOD 10KTL3-X',
            meter: 'PZEM-004T PZ-0192'
        },
        messages: [
            {
                k: 'm1',
                from: 'org',
                who: 'Med Trabelsi',
                role: 'exploitant',
                at: '07/12 18:02',
                attachment: 'capture-hammamet.png'
            },
            {
                k: 'm2',
                from: 'note',
                who: 'Yassine B.',
                at: '18:40'
            },
            {
                k: 'm3',
                from: 'stark',
                who: 'Yassine B.',
                at: '19:05'
            }
        ]
    },
    {
        id: 'SUP-0141',
        k: 'l0141',
        org: 'Djerba Sun Install',
        requester: 'admin',
        category: 'account',
        priority: 'normal',
        status: 'new',
        assignee: null,
        ageH: 5,
        context: {
            org: 'Djerba Sun Install'
        },
        messages: [
            {
                k: 'm1',
                from: 'org',
                who: 'Hela Jaziri',
                role: 'admin',
                at: '07/12 14:15'
            }
        ]
    },
    {
        id: 'SUP-0139',
        k: 'l0139',
        org: 'Sfax Énergie Solaire',
        requester: 'admin',
        category: 'bills',
        priority: 'normal',
        status: 'waiting',
        assignee: 'Amira K.',
        ageH: 24,
        context: {
            org: 'Sfax Énergie Solaire'
        },
        messages: [
            {
                k: 'm1',
                from: 'org',
                who: 'Slim Chaabane',
                role: 'admin',
                at: '06/12 16:30'
            },
            {
                k: 'm2',
                from: 'stark',
                who: 'Amira K.',
                at: '06/12 17:10'
            }
        ]
    },
    {
        id: 'SUP-0137',
        k: 'l0137',
        org: 'Cap Bon Énergie',
        requester: 'admin',
        category: 'ai',
        priority: 'low',
        status: 'escalated',
        assignee: 'Amira K.',
        ageH: 48,
        context: {
            org: 'Cap Bon Énergie'
        },
        messages: [
            {
                k: 'm1',
                from: 'org',
                who: 'Sana Ferchichi',
                role: 'admin',
                at: '05/12 15:20'
            }
        ]
    }
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('supportL2Stats', {
    open: 9,
    high: 2,
    waiting: 3,
    firstReply: '2 h 40',
    resolved30: 41,
    resolvedDelta: 6
});
const num = (id)=>parseInt(id.replace(/\D/g, '').slice(-4), 10) || 0;
const nextRequestId = ()=>`SUP-2026-${String(Math.max(0, ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('supportRequests').map((r)=>num(r.id))) + 1).padStart(4, '0')}`;
const nextL2Id = ()=>`SUP-${String(Math.max(0, ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('supportL2').map((r)=>num(r.id))) + 1).padStart(4, '0')}`;
function createRequest({ role, org, user, category, siteName, subject, description, attachment }) {
    const id = nextRequestId();
    const l2 = nextL2Id();
    const base = {
        id,
        scope: role,
        subject,
        category,
        status: 'waitStark',
        openedAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
        lastAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
        site: siteName || '',
        l2,
        messages: [
            {
                from: 'me',
                text: description,
                attachment: attachment || ''
            }
        ]
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportRequests', (list)=>[
            base,
            ...list
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2', (list)=>[
            {
                id: l2,
                subject,
                org: org?.name || '—',
                requester: role,
                category: category === 'reports' || category === 'other' ? 'data' : category,
                priority: 'normal',
                status: 'new',
                assignee: null,
                ageH: 0,
                ref: id,
                context: {
                    org: org?.name || '—',
                    site: siteName || ''
                },
                messages: [
                    {
                        from: 'org',
                        who: user?.name || '—',
                        role,
                        at: '07/12 14:47',
                        text: description,
                        attachment: attachment || ''
                    }
                ]
            },
            ...list
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2Stats', (s)=>({
            ...s,
            open: s.open + 1
        }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor: user?.name,
        role,
        action: 'Demande support créée',
        target: id,
        detail: subject
    });
    return base;
}
function replyRequest(id, text) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportRequests', (list)=>list.map((r)=>r.id !== id ? r : {
                ...r,
                lastAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
                status: r.status === 'answered' ? 'waitStark' : r.status,
                messages: [
                    ...r.messages,
                    {
                        from: 'me',
                        text
                    }
                ]
            }));
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('supportL2').find((x)=>x.ref === id);
    if (ref) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2', (list)=>list.map((x)=>x.id !== ref.id ? x : {
                ...x,
                messages: [
                    ...x.messages,
                    {
                        from: 'org',
                        who: '',
                        at: '07/12 14:47',
                        text
                    }
                ]
            }));
}
const TO_MEMBER = {
    new: 'waitStark',
    inProgress: 'inProgress',
    waiting: 'answered',
    escalated: 'inProgress',
    resolved: 'resolved'
};
function replyL2(id, { text, internal, actor, role }) {
    const entry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('supportL2').find((x)=>x.id === id);
    if (!entry) return;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2', (list)=>list.map((x)=>x.id !== id ? x : {
                ...x,
                assignee: x.assignee || 'Yassine B.',
                status: x.status === 'new' ? 'inProgress' : x.status,
                messages: [
                    ...x.messages,
                    {
                        from: internal ? 'note' : 'stark',
                        who: 'Yassine B.',
                        at: '07/12 14:47',
                        text
                    }
                ]
            }));
    if (!internal && entry.ref) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportRequests', (list)=>list.map((r)=>r.id !== entry.ref ? r : {
                    ...r,
                    status: 'answered',
                    lastAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"],
                    messages: [
                        ...r.messages,
                        {
                            from: 'stark',
                            who: 'Yassine B.',
                            text
                        }
                    ]
                }));
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: internal ? 'Note interne support' : 'Réponse support niveau 2',
        target: id
    });
}
function setL2Status(id, status, { actor, role } = {}) {
    const entry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["read"])('supportL2').find((x)=>x.id === id);
    if (!entry) return;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2', (list)=>list.map((x)=>x.id !== id ? x : {
                ...x,
                status,
                assignee: x.assignee || 'Yassine B.'
            }));
    if (entry.ref) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportRequests', (list)=>list.map((r)=>r.id !== entry.ref ? r : {
                ...r,
                status: TO_MEMBER[status],
                lastAt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOW_ISO"]
            }));
    const wasOpen = entry.status !== 'resolved';
    if (status === 'resolved' && wasOpen) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2Stats', (s)=>({
            ...s,
            open: Math.max(0, s.open - 1),
            resolved30: s.resolved30 + 1
        }));
    if (status !== 'resolved' && !wasOpen) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["update"])('supportL2Stats', (s)=>({
            ...s,
            open: s.open + 1,
            resolved30: Math.max(0, s.resolved30 - 1)
        }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
        actor,
        role,
        action: 'Statut support modifié',
        target: id,
        detail: status
    });
}
var _c;
__turbopack_context__.k.register(_c, "T");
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
}),"[project]/src/mocks/tickets.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ASSIGNABLE",
    ()=>ASSIGNABLE,
    "INTERVENTIONS_SEED",
    ()=>INTERVENTIONS_SEED,
    "JOBS_SEED",
    ()=>JOBS_SEED,
    "PARTS",
    ()=>PARTS,
    "TEAM",
    ()=>TEAM,
    "TICKETS_SEED",
    ()=>TICKETS_SEED,
    "nameOf",
    ()=>nameOf
]);
// « Work » domain — tickets, interventions (office list) and technician work sheets (« jobs »).
// Client-only module (calls defineSlice): never import it from server code.
// Texts that must follow the language are i18n KEYS prefixed with « @ » (namespace `tickets`),
// resolved by `L(t, value)` in src/screens/tickets/common.js. Free text typed by a user stays as typed.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
'use client';
;
const TEAM = {
    'u-karim': {
        name: 'Karim Jebali',
        role: 'technicien'
    },
    'u-sami': {
        name: 'Sami Bouaziz',
        role: 'technicien'
    },
    'u-rami': {
        name: 'Rami Jlassi',
        role: 'technicien'
    },
    'u-anis': {
        name: 'Anis Bouzid',
        role: 'installateur'
    }
};
const nameOf = (id)=>TEAM[id]?.name ?? null;
const ASSIGNABLE = [
    {
        id: 'u-karim',
        avail: 'busy',
        freeAt: '15:30'
    },
    {
        id: 'u-sami',
        avail: 'free'
    },
    {
        id: 'u-rami',
        avail: 'free'
    }
];
const D = (day, hm)=>`2026-12-${day}T${hm}:00+01:00`;
_c = D;
const N = (day, hm)=>`2026-11-${day}T${hm}:00+01:00`;
_c1 = N;
/** severity: critical | major | minor | info — status: new | assigned | in_progress | waiting | planned | closed */ const OPEN = [
    {
        id: 'tk-1042',
        ref: 'TK-2026-1042',
        title: '@fx.isolation',
        kind: 'autoAlarm',
        severity: 'critical',
        siteId: 'maison-korba',
        status: 'new',
        assignee: null,
        openedAt: D('07', '12:33'),
        alarm: true,
        warranty: true,
        device: 'Growatt MOD 10KTL3-X',
        info: 'code 202',
        note: '@fx.megohmmeter',
        events: [
            {
                k: 'alarm',
                at: D('07', '12:33'),
                sub: '@fx.safetyStop'
            },
            {
                k: 'opened',
                at: D('07', '12:33')
            }
        ]
    },
    {
        id: 'tk-1043',
        ref: 'TK-2026-1043',
        title: '@fx.offline',
        kind: 'noData',
        severity: 'major',
        siteId: 'villa-hammamet',
        status: 'new',
        assignee: null,
        openedAt: D('07', '11:35'),
        alarm: true,
        device: '@fx.gateway',
        info: '@fx.fourSources',
        events: [
            {
                k: 'alarm',
                at: D('07', '11:35'),
                sub: '@fx.noMeasure'
            },
            {
                k: 'opened',
                at: D('07', '11:35')
            }
        ]
    },
    {
        id: 'tk-1038',
        ref: 'TK-2026-1038',
        title: '@fx.highVoltage',
        kind: 'autoAlarm',
        severity: 'major',
        siteId: 'ferme-grombalia',
        status: 'in_progress',
        assignee: 'u-karim',
        openedAt: D('06', '12:47'),
        alarm: true,
        device: 'Growatt MID 8KTL3-X',
        info: 'code 117',
        events: [
            {
                k: 'alarm',
                at: D('06', '12:47'),
                sub: '@fx.gridHigh'
            },
            {
                k: 'opened',
                at: D('06', '12:47')
            },
            {
                k: 'assigned',
                at: D('06', '13:10'),
                who: 'u-karim'
            },
            {
                k: 'started',
                at: D('07', '09:05'),
                who: 'u-karim'
            }
        ]
    },
    {
        id: 'tk-1031',
        ref: 'TK-2026-1031',
        title: '@fx.estimatedRepeated',
        kind: 'dataCheck',
        severity: 'minor',
        siteId: 'dar-kelibia',
        status: 'waiting',
        assignee: 'u-sami',
        openedAt: D('04', '14:47'),
        alarm: false,
        device: 'PZEM-004T',
        info: 'PZEM-004T',
        events: [
            {
                k: 'opened',
                at: D('04', '14:47')
            },
            {
                k: 'assigned',
                at: D('04', '15:20'),
                who: 'u-sami'
            },
            {
                k: 'waiting',
                at: D('05', '10:00'),
                sub: '@fx.waitingPart'
            }
        ]
    },
    {
        id: 'tk-1029',
        ref: 'TK-2026-1029',
        title: '@fx.estimatedBill',
        kind: 'client',
        severity: 'info',
        siteId: 'residence-nabeul-centre',
        status: 'assigned',
        assignee: 'u-sami',
        openedAt: D('03', '14:47'),
        alarm: false,
        device: null,
        info: null,
        events: [
            {
                k: 'opened',
                at: D('03', '14:47')
            },
            {
                k: 'assigned',
                at: D('03', '16:00'),
                who: 'u-sami'
            }
        ]
    },
    {
        id: 'tk-1039',
        ref: 'TK-2026-1039',
        title: '@fx.phase3',
        kind: 'meter',
        severity: 'minor',
        siteId: 'villa-hammamet',
        status: 'planned',
        assignee: 'u-rami',
        plannedFor: '2026-12-09',
        openedAt: D('03', '00:15'),
        alarm: false,
        device: '@fx.meter',
        info: '@fx.meter',
        events: [
            {
                k: 'opened',
                at: D('03', '00:15')
            },
            {
                k: 'assigned',
                at: D('03', '08:30'),
                who: 'u-rami'
            },
            {
                k: 'planned',
                at: D('03', '08:45'),
                sub: '09/12'
            }
        ]
    },
    {
        id: 'tk-1033',
        ref: 'TK-2026-1033',
        title: '@fx.commissioning',
        kind: 'request',
        severity: 'info',
        siteId: 'kiosque-soliman',
        status: 'in_progress',
        assignee: 'u-anis',
        openedAt: N('30', '08:00'),
        alarm: false,
        device: null,
        info: null,
        events: [
            {
                k: 'opened',
                at: N('30', '08:00')
            },
            {
                k: 'assigned',
                at: N('30', '09:00'),
                who: 'u-anis'
            }
        ]
    }
];
// 12 resolved tickets of the last 30 days; durations (h) average 30 h = « délai moyen 1 j 6 h »; 4 closed in the last 7 days
const RESOLVED_SPEC = [
    // [n, siteId, severity, title key, openedAt, hoursToClose]
    [
        '1027',
        'maison-korba',
        'major',
        '@fx.lowProduction',
        D('06', '08:47'),
        30
    ],
    [
        '1026',
        'dar-kelibia',
        'minor',
        '@fx.meterOffline',
        D('05', '08:47'),
        36
    ],
    [
        '1024',
        'residence-nabeul-centre',
        'major',
        '@fx.inverterRestart',
        D('03', '08:47'),
        28
    ],
    [
        '1022',
        'villa-hammamet',
        'minor',
        '@fx.cleaning',
        N('30', '08:47'),
        36
    ],
    [
        '1020',
        'ferme-grombalia',
        'critical',
        '@fx.isolation',
        N('27', '08:47'),
        18
    ],
    [
        '1018',
        'atelier-menzel-temime',
        'minor',
        '@fx.meterOffline',
        N('25', '08:47'),
        30
    ],
    [
        '1016',
        'maison-korba',
        'info',
        '@fx.estimatedBill',
        N('23', '08:47'),
        24
    ],
    [
        '1015',
        'dar-kelibia',
        'major',
        '@fx.lowProduction',
        N('21', '08:47'),
        34
    ],
    [
        '1013',
        'villa-hammamet',
        'minor',
        '@fx.estimatedRepeated',
        N('19', '08:47'),
        36
    ],
    [
        '1011',
        'residence-nabeul-centre',
        'info',
        '@fx.estimatedBill',
        N('17', '08:47'),
        26
    ],
    [
        '1010',
        'kiosque-soliman',
        'minor',
        '@fx.commissioning',
        N('14', '08:47'),
        36
    ],
    [
        '1008',
        'ferme-grombalia',
        'major',
        '@fx.inverterRestart',
        N('12', '08:47'),
        30
    ]
];
const addH = (iso, h)=>new Date(new Date(iso).getTime() + h * 3600000).toISOString().replace('.000Z', '+00:00');
const RESOLVED = RESOLVED_SPEC.map(_c2 = ([n, siteId, severity, title, openedAt, h], i)=>({
        id: `tk-${n}`,
        ref: `TK-2026-${n}`,
        title,
        kind: severity === 'info' ? 'client' : 'autoAlarm',
        severity,
        siteId,
        status: 'closed',
        assignee: [
            'u-karim',
            'u-sami',
            'u-rami'
        ][i % 3],
        openedAt,
        closedAt: addH(openedAt, h),
        alarm: false,
        device: null,
        info: null,
        events: [
            {
                k: 'opened',
                at: openedAt
            },
            {
                k: 'closed',
                at: addH(openedAt, h),
                sub: '@fx.resolved'
            }
        ]
    }));
_c3 = RESOLVED;
const TICKETS_SEED = [
    ...OPEN,
    ...RESOLVED
].map(_c4 = (x)=>({
        comments: [],
        source: x.kind === 'client' ? 'client' : x.alarm ? 'alarm' : 'manual',
        ...x
    }));
_c5 = TICKETS_SEED;
/** interventions listed by the office roles. status: enroute | planned | toPlan | done */ const FINISHED_TXT = [
    [
        '@fx.cleaningCheck',
        '@fx.dustConnectors',
        '1 h 40',
        '@fx.prodUp'
    ],
    [
        '@fx.gatewayReset',
        '@fx.gatewayFound',
        '0 h 55',
        '@fx.dataBack'
    ],
    [
        '@fx.meterReplace',
        '@fx.meterFound',
        '2 h 10',
        '@fx.readingsOk'
    ],
    [
        '@fx.inverterCheck',
        '@fx.inverterFound',
        '1 h 15',
        '@fx.noFault'
    ]
];
const FIN_SITES = [
    'ferme-grombalia',
    'residence-nabeul-centre',
    'dar-kelibia',
    'maison-korba',
    'villa-hammamet',
    'atelier-menzel-temime'
];
const FIN_TECH = [
    'Sami Ben Salem',
    'Karim Jebali',
    'Rami Jlassi',
    'Sami Bouaziz'
];
const FINISHED = Array.from({
    length: 18
}, (_, i)=>{
    const n = 318 - i;
    const t = FINISHED_TXT[i % 4];
    const day = 4 - Math.floor(i / 2); // 04/12 … then earlier days (some in November)
    const date = day >= 1 ? `2026-12-0${day}` : `2026-11-${String(30 + day).padStart(2, '0')}`;
    return {
        id: `INT-2026-0${n}`,
        ref: `INT-2026-0${n}`,
        date,
        from: '09:00',
        to: '11:00',
        siteId: FIN_SITES[i % 6],
        motif: t[0],
        techName: i === 0 ? 'Sami Ben Salem' : FIN_TECH[i % 4],
        tech: null,
        status: 'done',
        report: {
            motif: t[0],
            finding: t[1],
            duration: t[2],
            result: t[3],
            photos: 4
        }
    };
});
const INTERVENTIONS_SEED = [
    {
        id: 'INT-2026-0322',
        ref: 'INT-2026-0322',
        date: '2026-12-07',
        from: '14:00',
        to: '16:00',
        siteId: 'villa-hammamet',
        motif: '@fx.offlineGateway',
        tech: 'u-rami',
        status: 'enroute'
    },
    {
        id: 'INT-2026-0323',
        ref: 'INT-2026-0323',
        date: '2026-12-09',
        from: '09:00',
        to: '11:00',
        siteId: 'villa-hammamet',
        motif: '@fx.phase3',
        tech: 'u-rami',
        status: 'planned'
    },
    {
        id: 'INT-2026-0324',
        ref: 'INT-2026-0324',
        date: '2026-12-10',
        from: '08:30',
        to: '12:00',
        siteId: 'kiosque-soliman',
        motif: '@fx.endCommissioning',
        tech: 'u-anis',
        status: 'planned'
    },
    {
        id: 'INT-2026-0325',
        ref: 'INT-2026-0325',
        date: '2026-12-15',
        from: null,
        to: null,
        siteId: 'maison-korba',
        motif: '@fx.isolation',
        tech: null,
        status: 'toPlan'
    },
    ...FINISHED
];
/** technician work sheets (ids = tasks of the Technicien app: int-2041 · 2042 · 2043) */ const CHECK = (rows)=>rows.map(([label, done, sub], i)=>({
            id: `c${i + 1}`,
            label,
            done,
            sub: sub || null
        }));
_c6 = CHECK;
const JOBS_SEED = [
    {
        id: 'int-2041',
        ticketId: 'tk-1042',
        siteId: 'maison-korba',
        client: 'Famille Mabrouk',
        device: 'Growatt MOD 10KTL3-X',
        sn: 'GRT3A20977',
        status: 'in_progress',
        startedAt: D('07', '14:05'),
        checklist: CHECK([
            [
                '@fx.c.cutInverter',
                true,
                '@job.doneAt|14:41'
            ],
            [
                '@fx.c.measureIso',
                true,
                '@fx.c.chain2'
            ],
            [
                '@fx.c.inspect',
                true,
                '@fx.c.defectFound'
            ],
            [
                '@fx.c.replace',
                true,
                '@fx.c.mc4'
            ],
            [
                '@fx.c.remeasure',
                false
            ],
            [
                '@fx.c.restart',
                false
            ]
        ]),
        photos: [
            {
                id: 'p1',
                pos: '60% 40%',
                label: '@fx.photoPanels'
            },
            {
                id: 'p2',
                pos: '90% 80%',
                label: '@fx.photoInverter'
            }
        ],
        minPhotos: 3,
        parts: [
            {
                id: 'mc4',
                label: '@fx.p.mc4',
                qty: 2
            }
        ],
        report: 'Connecteur MC4 chaîne 2 endommagé, remplacé. Isolement mesuré à 4,2 MΩ.',
        reassign: null
    },
    {
        id: 'int-2042',
        ticketId: 'tk-1043',
        siteId: 'villa-hammamet',
        client: 'Famille Gharbi',
        device: '@fx.gateway',
        sn: 'GW-HAM-0412',
        status: 'planned',
        startedAt: null,
        checklist: CHECK([
            [
                '@fx.c.powerGateway',
                false
            ],
            [
                '@fx.c.checkRouter',
                false
            ],
            [
                '@fx.c.restartGateway',
                false
            ],
            [
                '@fx.c.checkUplink',
                false
            ],
            [
                '@fx.c.confirmData',
                false
            ]
        ]),
        photos: [],
        minPhotos: 2,
        parts: [],
        report: '',
        reassign: null
    },
    {
        id: 'int-2043',
        ticketId: null,
        siteId: 'dar-kelibia',
        client: 'Famille Toumi',
        device: 'Growatt MIN 6000TL-X',
        sn: 'GRT1A60844',
        status: 'closed',
        startedAt: D('07', '10:00'),
        closedAt: D('07', '11:20'),
        checklist: CHECK([
            [
                '@fx.c.visual',
                true,
                '@job.doneAt|10:12'
            ],
            [
                '@fx.c.clean',
                true,
                '@job.doneAt|10:40'
            ],
            [
                '@fx.c.torque',
                true,
                '@job.doneAt|10:58'
            ],
            [
                '@fx.c.logs',
                true,
                '@job.doneAt|11:10'
            ]
        ]),
        photos: [
            {
                id: 'p1',
                pos: '30% 30%',
                label: '@fx.photoPanels'
            },
            {
                id: 'p2',
                pos: '70% 60%',
                label: '@fx.photoInverter'
            }
        ],
        minPhotos: 2,
        parts: [],
        report: 'Nettoyage des panneaux et contrôle des connecteurs. RAS.',
        reassign: null
    }
];
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('tickets', TICKETS_SEED);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('interventions', INTERVENTIONS_SEED);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('jobs', JOBS_SEED);
const PARTS = [
    {
        id: 'mc4',
        label: '@fx.p.mc4'
    },
    {
        id: 'fuse',
        label: '@fx.p.fuse'
    },
    {
        id: 'cable',
        label: '@fx.p.cable'
    },
    {
        id: 'spd',
        label: '@fx.p.spd'
    },
    {
        id: 'breaker',
        label: '@fx.p.breaker'
    }
];
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "D");
__turbopack_context__.k.register(_c1, "N");
__turbopack_context__.k.register(_c2, "RESOLVED$RESOLVED_SPEC.map");
__turbopack_context__.k.register(_c3, "RESOLVED");
__turbopack_context__.k.register(_c4, "TICKETS_SEED$[...OPEN, ...RESOLVED].map");
__turbopack_context__.k.register(_c5, "TICKETS_SEED");
__turbopack_context__.k.register(_c6, "CHECK");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_mocks_1-fcnvywuc-2p._.js.map