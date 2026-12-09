(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/screens/logs/AccessHistory.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AccessHistory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-client] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-client] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-client] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__ = __turbopack_context__.i("[project]/src/components/ui/FilterSelect.jsx [app-client] (ecmascript) <export default as FilterSelect>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchInput$3e$__ = __turbopack_context__.i("[project]/src/components/ui/SearchInput.jsx [app-client] (ecmascript) <export default as SearchInput>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/logs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/logs/parts.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const RESULT_TONE = {
    success: 'ok',
    failed: 'danger',
    blocked: 'warn',
    refused: 'danger'
};
const ALL = 'all';
function AccessHistory({ role }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])('logs');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const sa = role === 'super-admin';
    const rows = sa ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_SA"] : role === 'admin' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_ADMIN"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_EXPLOITANT"];
    const refTs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AccessHistory.useMemo[refTs]": ()=>rows.reduce({
                "AccessHistory.useMemo[refTs]": (m, r)=>r.ts > m ? r.ts : m
            }["AccessHistory.useMemo[refTs]"], '0')
    }["AccessHistory.useMemo[refTs]"], [
        rows
    ]);
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(sa ? 'h24' : 'd7');
    const [org, setOrg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL);
    const [roleF, setRoleF] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL);
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL);
    const userName = (r)=>r.name || (sa ? t('common.unknownLower') : t('common.unknown'));
    const roleLabel = (r)=>r.role ? tc(`roles.${r.role}`) : null;
    const device = (r)=>r.dev.map((d)=>d === '@app' ? t('access.app') : d).join(' · ');
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AccessHistory.useMemo[filtered]": ()=>rows.filter({
                "AccessHistory.useMemo[filtered]": (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inPeriod"])(r.ts, period, refTs) && (org === ALL || r.org === org) && (user === ALL || r.email === user) && (roleF === ALL || r.role === roleF) && (result === ALL || r.result === result)
            }["AccessHistory.useMemo[filtered]"])
    }["AccessHistory.useMemo[filtered]"], [
        rows,
        period,
        refTs,
        org,
        user,
        roleF,
        result
    ]);
    const dirty = q || org !== ALL || user !== ALL || roleF !== ALL || result !== ALL;
    const reset = ()=>{
        setQ('');
        setOrg(ALL);
        setUser(ALL);
        setRoleF(ALL);
        setResult(ALL);
    };
    const resultPill = (r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                    tone: RESULT_TONE[r.result],
                    dot: true,
                    children: t(`access.result.${r.result}`)
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 45,
                    columnNumber: 7
                }, this),
                r.repeated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[11px] font-bold text-warn-ink",
                            children: t('access.repeated')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                            lineNumber: 46,
                            columnNumber: 24
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 46,
                    columnNumber: 21
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/logs/AccessHistory.jsx",
            lineNumber: 44,
            columnNumber: 5
        }, this);
    const userCell = (r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                    children: userName(r)
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 50,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 50,
                    columnNumber: 37
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-muted-design text-[12px]",
                    children: r.email
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 50,
                    columnNumber: 43
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/logs/AccessHistory.jsx",
            lineNumber: 50,
            columnNumber: 5
        }, this);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AccessHistory.useMemo[columns]": ()=>{
            const at = {
                id: 'at',
                header: t('access.col.at'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>r.ts
                }["AccessHistory.useMemo[columns]"],
                cell: {
                    "AccessHistory.useMemo[columns]": ({ row })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtLocal"])(row.original.ts)
                }["AccessHistory.useMemo[columns]"]
            };
            const usr = {
                id: 'user',
                header: t('access.col.user'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>`${r.name || ''} ${r.email}`
                }["AccessHistory.useMemo[columns]"],
                cell: {
                    "AccessHistory.useMemo[columns]": ({ row })=>userCell(row.original)
                }["AccessHistory.useMemo[columns]"]
            };
            const rol = {
                id: 'role',
                header: t('access.col.role'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>r.role || ''
                }["AccessHistory.useMemo[columns]"],
                cell: {
                    "AccessHistory.useMemo[columns]": ({ row })=>roleLabel(row.original) || '—'
                }["AccessHistory.useMemo[columns]"]
            };
            const orgC = {
                id: 'org',
                header: t('access.col.org'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>r.org
                }["AccessHistory.useMemo[columns]"]
            };
            const res = {
                id: 'result',
                header: t('access.col.result'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>r.result
                }["AccessHistory.useMemo[columns]"],
                cell: {
                    "AccessHistory.useMemo[columns]": ({ row })=>resultPill(row.original)
                }["AccessHistory.useMemo[columns]"]
            };
            const ip = {
                id: 'ip',
                header: t('access.col.ip'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>r.ip
                }["AccessHistory.useMemo[columns]"],
                cell: {
                    "AccessHistory.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            dir: "ltr",
                            children: row.original.ip
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                            lineNumber: 59,
                            columnNumber: 100
                        }, this)
                }["AccessHistory.useMemo[columns]"]
            };
            const dev = {
                id: 'dev',
                header: t('access.col.device'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>device(r)
                }["AccessHistory.useMemo[columns]"],
                cell: {
                    "AccessHistory.useMemo[columns]": ({ row })=>device(row.original)
                }["AccessHistory.useMemo[columns]"]
            };
            const loc = {
                id: 'loc',
                header: t('access.col.location'),
                accessorFn: {
                    "AccessHistory.useMemo[columns]": (r)=>r.loc
                }["AccessHistory.useMemo[columns]"]
            };
            return sa ? [
                at,
                usr,
                rol,
                orgC,
                res,
                ip,
                dev,
                loc
            ] : [
                at,
                usr,
                rol,
                dev,
                ip,
                res
            ];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["AccessHistory.useMemo[columns]"], [
        t,
        tc,
        sa
    ]);
    const getCsv = ()=>({
            columns: [
                {
                    label: t('access.col.at'),
                    value: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtLocal"])(r.ts)
                },
                {
                    label: t('access.col.user'),
                    value: userName
                },
                {
                    label: 'E-mail',
                    value: (r)=>r.email
                },
                {
                    label: t('access.col.role'),
                    value: (r)=>roleLabel(r)
                },
                ...sa ? [
                    {
                        label: t('access.col.org'),
                        value: (r)=>r.org
                    }
                ] : [],
                {
                    label: t('access.col.result'),
                    value: (r)=>t(`access.result.${r.result}`)
                },
                {
                    label: t('access.col.ip'),
                    value: (r)=>r.ip
                },
                {
                    label: t('access.col.device'),
                    value: device
                },
                ...sa ? [
                    {
                        label: t('access.col.location'),
                        value: (r)=>r.loc
                    }
                ] : []
            ],
            rows: filtered
        });
    // filter options built from the rows of the scope
    const uniq = (get)=>[
            ...new Map(rows.map((r)=>[
                    get(r),
                    r
                ])).values()
        ];
    const periodOpts = (sa ? [
        'h24',
        'd7',
        'd30',
        'd90'
    ] : [
        'd7',
        'd30',
        'd90'
    ]).map((p)=>({
            value: p,
            label: sa ? t(`common.period.${p}`) : t(`common.last.${p}`)
        }));
    const periodLabel = periodOpts.find((o)=>o.value === period)?.label;
    const orgOpts = [
        {
            value: ALL,
            label: t('common.allValue')
        },
        ...[
            ...new Set(rows.map((r)=>r.org))
        ].map((o)=>({
                value: o,
                label: o
            }))
    ];
    const userOpts = [
        {
            value: ALL,
            label: t('common.allValue')
        },
        ...uniq((r)=>r.email).map((r)=>({
                value: r.email,
                label: userName(r)
            }))
    ];
    const roleOpts = [
        {
            value: ALL,
            label: t('common.allValue')
        },
        ...[
            ...new Set(rows.map((r)=>r.role).filter(Boolean))
        ].map((r)=>({
                value: r,
                label: tc(`roles.${r}`)
            }))
    ];
    const resultOpts = [
        {
            value: ALL,
            label: t('common.allValue')
        },
        ...[
            'success',
            'failed',
            'blocked',
            'refused'
        ].filter((x)=>rows.some((r)=>r.result === x)).map((x)=>({
                value: x,
                label: t(`access.result.${x}`)
            }))
    ];
    const kpis = sa ? [
        {
            color: '#168760',
            label: t('access.kpi.ok'),
            value: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_KPIS_SA"].ok,
            sub: t('access.kpi.okSub')
        },
        {
            color: '#d78a24',
            label: t('access.kpi.failed'),
            value: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_KPIS_SA"].failed,
            sub: t('access.kpi.failedSub')
        },
        {
            color: '#c3454e',
            label: t('access.kpi.blocked'),
            value: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_KPIS_SA"].blocked,
            sub: t('access.kpi.blockedSub')
        },
        {
            color: '#71809b',
            label: t('access.kpi.refused'),
            value: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_KPIS_SA"].refused,
            sub: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCESS_KPIS_SA"].refusedOrg
        }
    ] : [];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PageHead"], {
                title: tc(`nav.${role}.access`),
                tag: sa ? 'P1' : undefined,
                sub: sa ? t('access.subSa') : role === 'admin' ? t('access.subAdmin') : t('access.subExploitant'),
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                    filename: t('access.csvName'),
                    formats: [
                        'xlsx',
                        'csv'
                    ],
                    getCsv: getCsv,
                    entity: tc(`nav.${role}.access`),
                    excelHint: t('common.excelHint')
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 97,
                    columnNumber: 18
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            sa ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]",
                children: kpis.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopTile"], {
                        ...k
                    }, k.label, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 101,
                        columnNumber: 28
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                lineNumber: 100,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchInput$3e$__["SearchInput"], {
                        value: q,
                        onChange: setQ,
                        label: sa ? t('access.searchSa') : t('access.searchTeam'),
                        placeholder: sa ? t('access.searchSa') : t('access.searchTeam'),
                        className: "!h-11 !flex-[1_1_260px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    sa ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: `${t('common.periodLabel')}`,
                        showValue: true,
                        value: period,
                        onChange: setPeriod,
                        options: periodOpts,
                        allValue: "__none"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 106,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: periodLabel,
                        value: period,
                        allValue: period,
                        onChange: setPeriod,
                        options: periodOpts
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 107,
                        columnNumber: 13
                    }, this),
                    sa ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('common.orgLabel'),
                        value: org,
                        onChange: setOrg,
                        options: orgOpts,
                        allValue: ALL
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 108,
                        columnNumber: 15
                    }, this) : null,
                    sa ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('common.userLabel'),
                        value: user,
                        onChange: setUser,
                        options: userOpts,
                        allValue: ALL
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 109,
                        columnNumber: 22
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('common.roleLabel'),
                        value: roleF,
                        onChange: setRoleF,
                        options: roleOpts,
                        allValue: ALL
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('common.resultLabel'),
                        value: result,
                        onChange: setResult,
                        options: resultOpts,
                        allValue: ALL
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 111,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                columns: columns,
                data: filtered,
                pageSize: sa ? 50 : 10,
                globalFilter: q,
                initialSort: {
                    id: 'at',
                    desc: true
                },
                getRowId: (r)=>r.id,
                caption: tc(`nav.${role}.access`),
                footerExtra: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-muted-design",
                    children: sa ? t('access.footerSa', {
                        per: 50
                    }) : t('access.footerTeam')
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 116,
                    columnNumber: 22
                }, this),
                empty: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                    icon: "search",
                    title: t('common.emptyTitle'),
                    action: dirty ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "secondary",
                        size: "sm",
                        onClick: reset,
                        children: t('common.resetFilters')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                        lineNumber: 117,
                        columnNumber: 89
                    }, this) : null,
                    children: t('common.emptyHint')
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                    lineNumber: 117,
                    columnNumber: 16
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AccessHistory.jsx",
                lineNumber: 113,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AccessHistory.jsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
_s(AccessHistory, "5vkvj+Smaqpaa9qzatb6VHT5FXc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = AccessHistory;
var _c;
__turbopack_context__.k.register(_c, "AccessHistory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/screens/logs/AuditLog.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AuditLog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$Trans$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/Trans.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-client] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-client] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-client] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-client] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__ = __turbopack_context__.i("[project]/src/components/ui/FilterSelect.jsx [app-client] (ecmascript) <export default as FilterSelect>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript) <export default as Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchInput$3e$__ = __turbopack_context__.i("[project]/src/components/ui/SearchInput.jsx [app-client] (ecmascript) <export default as SearchInput>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/logs.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/logs/parts.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const ALL = 'all';
const SA_CAT_TONE = 'info';
const TYPE_TONE = {
    modification: 'info',
    affectation: 'violet',
    invitation: 'ok',
    validation: 'ok',
    parametre: 'yellow',
    statut: 'warn',
    creation: 'info',
    automatique: 'muted',
    export: 'info',
    autre: 'muted'
};
const B = {
    b: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {}, void 0, false, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 12,
        columnNumber: 16
    }, ("TURBOPACK compile-time value", void 0))
};
function AuditLog({ role }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])('logs');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const sa = role === 'super-admin';
    const live = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLiveAudit"])();
    const orgName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"])()?.org?.name || null;
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(sa ? 'd7' : 'd30');
    const [touched, setTouched] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // SA: the default « 7 jours » shows every design row until a period is picked
    const [f1, setF1] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL); // SA: organisation · admin: user
    const [f2, setF2] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL); // SA: author · admin: action type
    const [f3, setF3] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL); // SA: category · admin: object
    const [f4, setF4] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ALL); // SA: action
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(sa ? 'sa-1' : null);
    /* ───────── normalised rows ───────── */ const roleName = (r)=>r === 'super-admin' ? tc('roles.superAdmin') : r ? tc(`roles.${r}`) : '';
    const saRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AuditLog.useMemo[saRows]": ()=>{
            if (!sa) return [];
            const design = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUDIT_SA"].map({
                "AuditLog.useMemo[saRows].design": (r)=>({
                        id: r.id,
                        ts: r.ts,
                        sortKey: r.ts,
                        live: false,
                        author: r.author || t('common.system'),
                        authorSub: r.authorKind === 'sa' ? t('audit.superAdminRole') : r.authorKind === 'admin' ? tc('roles.admin') : r.authorKind === 'exploitant' ? tc('roles.exploitant') : '',
                        org: r.org,
                        cat: r.cat,
                        catLabel: t(`audit.cat.${r.cat}`),
                        action: r.action,
                        actionText: t(`audit.act.${r.action}`),
                        obj: r.obj,
                        reason: r.reason,
                        reasonText: r.reason ? t(`audit.reasons.${r.reason}`) : null,
                        ip: r.ip,
                        src: r,
                        tone: SA_CAT_TONE
                    })
            }["AuditLog.useMemo[saRows].design"]);
            const liveRows = live.map({
                "AuditLog.useMemo[saRows].liveRows": (e)=>({
                        id: e.id,
                        ts: e.ts,
                        sortKey: e.sortKey,
                        live: true,
                        author: e.actor,
                        authorSub: roleName(e.role),
                        org: e.role === 'super-admin' ? null : orgName,
                        cat: e.type === 'export' ? 'export' : e.type === 'invitation' ? 'user' : 'other',
                        catLabel: t(`audit.cat.${e.type === 'export' ? 'export' : e.type === 'invitation' ? 'user' : 'other'}`),
                        action: e.type,
                        actionText: e.actionText || t(`audit.type.${e.type}`),
                        obj: e.target,
                        reason: null,
                        reasonText: null,
                        ip: null,
                        detailText: e.detail,
                        src: null
                    })
            }["AuditLog.useMemo[saRows].liveRows"]);
            return [
                ...liveRows,
                ...design
            ];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["AuditLog.useMemo[saRows]"], [
        sa,
        live,
        t,
        tc,
        orgName
    ]);
    const detailNode = (d)=>{
        if (d.k === 'change') {
            const tok = (v)=>typeof v === 'string' && v.startsWith('@') ? t(`audit.det.${v.slice(1)}`) : v;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    t(`audit.det.${d.label === 'power' ? 'power' : d.label === 'technician' ? 'technician' : d.label === 'installers' ? 'installers' : 'trialEnd'}`),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("s", {
                        className: "text-[#9aa5ba]",
                        children: tok(d.from)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 57,
                        columnNumber: 163
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rtl-flip inline-block",
                        "aria-hidden": "true",
                        children: "→"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 57,
                        columnNumber: 211
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: tok(d.to)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 57,
                        columnNumber: 279
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 57,
                columnNumber: 14
            }, this);
        }
        return t(`audit.det.${d.key}`, {
            email: d.email,
            role: d.roleKey ? tc(`roles.${d.roleKey}`) : ''
        });
    };
    const detailPlain = (d)=>{
        if (d.k === 'change') {
            const tok = (v)=>typeof v === 'string' && v.startsWith('@') ? t(`audit.det.${v.slice(1)}`) : v;
            return `${t(`audit.det.${d.label === 'power' ? 'power' : d.label === 'technician' ? 'technician' : d.label === 'installers' ? 'installers' : 'trialEnd'}`)} ${tok(d.from)} → ${tok(d.to)}`;
        }
        return t(`audit.det.${d.key}`, {
            email: d.email,
            role: d.roleKey ? tc(`roles.${d.roleKey}`) : ''
        });
    };
    const adminRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AuditLog.useMemo[adminRows]": ()=>{
            if (sa) return [];
            const objText = {
                "AuditLog.useMemo[adminRows].objText": (kind, name)=>{
                    const k = t(`audit.obj.${kind}`);
                    return name ? kind === 'ticket' ? `${k} ${name}` : `${k} · ${name}` : k;
                }
            }["AuditLog.useMemo[adminRows].objText"];
            const design = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUDIT_ADMIN"].map({
                "AuditLog.useMemo[adminRows].design": (r)=>({
                        id: r.id,
                        ts: r.ts,
                        sortKey: r.ts,
                        live: false,
                        user: r.user === '@stark' ? 'STARK' : r.user === '@system' ? t('common.system') : r.user,
                        type: r.type,
                        typeLabel: t(`audit.type.${r.type}`),
                        objKind: r.objKind,
                        objText: objText(r.objKind, r.objName),
                        detail: r.detail,
                        detailText: detailPlain(r.detail)
                    })
            }["AuditLog.useMemo[adminRows].design"]);
            const liveRows = live.filter({
                "AuditLog.useMemo[adminRows].liveRows": (e)=>e.role !== 'super-admin'
            }["AuditLog.useMemo[adminRows].liveRows"]).map({
                "AuditLog.useMemo[adminRows].liveRows": (e)=>({
                        id: e.id,
                        ts: e.ts,
                        sortKey: e.sortKey,
                        live: true,
                        user: e.actor,
                        type: e.type,
                        typeLabel: t(`audit.type.${e.type}`),
                        objKind: e.type === 'export' ? 'export' : 'other',
                        objText: e.target || '—',
                        detail: null,
                        detailText: e.detail || e.actionText || ''
                    })
            }["AuditLog.useMemo[adminRows].liveRows"]);
            return [
                ...liveRows,
                ...design
            ];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["AuditLog.useMemo[adminRows]"], [
        sa,
        live,
        t,
        tc
    ]);
    const rows = sa ? saRows : adminRows;
    const refTs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AuditLog.useMemo[refTs]": ()=>(sa ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUDIT_SA"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUDIT_ADMIN"]).reduce({
                "AuditLog.useMemo[refTs]": (m, r)=>r.ts > m ? r.ts : m
            }["AuditLog.useMemo[refTs]"], '0')
    }["AuditLog.useMemo[refTs]"], [
        sa
    ]);
    const periodActive = sa ? touched : true;
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AuditLog.useMemo[filtered]": ()=>rows.filter({
                "AuditLog.useMemo[filtered]": (r)=>{
                    if (!r.live && periodActive && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inPeriod"])(r.ts, period, refTs)) return false;
                    if (sa) return (f1 === ALL || r.org === f1) && (f2 === ALL || r.author === f2) && (f3 === ALL || r.cat === f3) && (f4 === ALL || r.action === f4);
                    return (f1 === ALL || r.user === f1) && (f2 === ALL || r.type === f2) && (f3 === ALL || r.objKind === f3);
                }
            }["AuditLog.useMemo[filtered]"])
    }["AuditLog.useMemo[filtered]"], [
        rows,
        sa,
        period,
        periodActive,
        refTs,
        f1,
        f2,
        f3,
        f4
    ]);
    const dirty = q || f1 !== ALL || f2 !== ALL || f3 !== ALL || f4 !== ALL;
    const reset = ()=>{
        setQ('');
        setF1(ALL);
        setF2(ALL);
        setF3(ALL);
        setF4(ALL);
    };
    /* ───────── columns ───────── */ const selectBtn = (r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: ()=>setSel(r.id),
            "aria-pressed": sel === r.id,
            className: "bg-transparent border-0 p-0 text-inherit cursor-pointer text-start",
            children: [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtLocal"])(r.ts),
                r.live ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                            tone: "ok",
                            compact: true,
                            children: t('audit.live')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                            lineNumber: 98,
                            columnNumber: 36
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                    lineNumber: 98,
                    columnNumber: 33
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/logs/AuditLog.jsx",
            lineNumber: 97,
            columnNumber: 5
        }, this);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AuditLog.useMemo[columns]": ()=>{
            const at = {
                id: 'at',
                header: t('audit.col.at'),
                accessorFn: {
                    "AuditLog.useMemo[columns]": (r)=>r.sortKey
                }["AuditLog.useMemo[columns]"],
                cell: {
                    "AuditLog.useMemo[columns]": ({ row })=>sa ? selectBtn(row.original) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtLocal"])(row.original.ts),
                                row.original.live ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                                            tone: "ok",
                                            compact: true,
                                            children: t('audit.live')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                            lineNumber: 102,
                                            columnNumber: 189
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                    lineNumber: 102,
                                    columnNumber: 186
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                            lineNumber: 102,
                            columnNumber: 136
                        }, this)
                }["AuditLog.useMemo[columns]"]
            };
            if (sa) {
                return [
                    at,
                    {
                        id: 'author',
                        header: t('audit.col.author'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.author
                        }["AuditLog.useMemo[columns]"],
                        cell: {
                            "AuditLog.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: row.original.author
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                            lineNumber: 105,
                                            columnNumber: 106
                                        }, this),
                                        row.original.authorSub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                                    lineNumber: 105,
                                                    columnNumber: 172
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-muted-design text-[12px]",
                                                    children: row.original.authorSub
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                                    lineNumber: 105,
                                                    columnNumber: 178
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                            lineNumber: 105,
                                            columnNumber: 170
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                    lineNumber: 105,
                                    columnNumber: 104
                                }, this)
                        }["AuditLog.useMemo[columns]"]
                    },
                    {
                        id: 'org',
                        header: t('audit.col.org'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.org || ''
                        }["AuditLog.useMemo[columns]"],
                        cell: {
                            "AuditLog.useMemo[columns]": ({ row })=>row.original.org || '—'
                        }["AuditLog.useMemo[columns]"]
                    },
                    {
                        id: 'cat',
                        header: t('audit.col.category'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.catLabel
                        }["AuditLog.useMemo[columns]"],
                        cell: {
                            "AuditLog.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                                    tone: "info",
                                    compact: true,
                                    children: row.original.catLabel
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                    lineNumber: 107,
                                    columnNumber: 105
                                }, this)
                        }["AuditLog.useMemo[columns]"]
                    },
                    {
                        id: 'action',
                        header: t('audit.col.action'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.actionText
                        }["AuditLog.useMemo[columns]"]
                    },
                    {
                        id: 'obj',
                        header: t('audit.col.object'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.obj || ''
                        }["AuditLog.useMemo[columns]"],
                        cell: {
                            "AuditLog.useMemo[columns]": ({ row })=>row.original.obj || '—'
                        }["AuditLog.useMemo[columns]"]
                    },
                    {
                        id: 'reason',
                        header: t('audit.col.reason'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.reasonText || ''
                        }["AuditLog.useMemo[columns]"],
                        cell: {
                            "AuditLog.useMemo[columns]": ({ row })=>row.original.reasonText || '—'
                        }["AuditLog.useMemo[columns]"]
                    },
                    {
                        id: 'ip',
                        header: t('audit.col.ip'),
                        accessorFn: {
                            "AuditLog.useMemo[columns]": (r)=>r.ip || ''
                        }["AuditLog.useMemo[columns]"],
                        cell: {
                            "AuditLog.useMemo[columns]": ({ row })=>row.original.ip ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    dir: "ltr",
                                    children: row.original.ip
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                    lineNumber: 111,
                                    columnNumber: 117
                                }, this) : '—'
                        }["AuditLog.useMemo[columns]"]
                    }
                ];
            }
            return [
                at,
                {
                    id: 'user',
                    header: t('audit.col.user'),
                    accessorFn: {
                        "AuditLog.useMemo[columns]": (r)=>r.user
                    }["AuditLog.useMemo[columns]"]
                },
                {
                    id: 'type',
                    header: t('audit.col.action'),
                    accessorFn: {
                        "AuditLog.useMemo[columns]": (r)=>r.typeLabel
                    }["AuditLog.useMemo[columns]"],
                    cell: {
                        "AuditLog.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                                tone: TYPE_TONE[row.original.type] || 'muted',
                                children: row.original.typeLabel
                            }, void 0, false, {
                                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                lineNumber: 116,
                                columnNumber: 103
                            }, this)
                    }["AuditLog.useMemo[columns]"]
                },
                {
                    id: 'obj',
                    header: t('audit.col.object'),
                    accessorFn: {
                        "AuditLog.useMemo[columns]": (r)=>r.objText
                    }["AuditLog.useMemo[columns]"]
                },
                {
                    id: 'detail',
                    header: t('audit.col.detail'),
                    accessorFn: {
                        "AuditLog.useMemo[columns]": (r)=>r.detailText
                    }["AuditLog.useMemo[columns]"],
                    cell: {
                        "AuditLog.useMemo[columns]": ({ row })=>row.original.detail ? detailNode(row.original.detail) : row.original.detailText || '—'
                    }["AuditLog.useMemo[columns]"]
                }
            ];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["AuditLog.useMemo[columns]"], [
        t,
        tc,
        sa,
        sel
    ]);
    const getCsv = ()=>sa ? {
            columns: [
                {
                    label: t('audit.col.at'),
                    value: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtLocal"])(r.ts)
                },
                {
                    label: t('audit.col.author'),
                    value: (r)=>r.author
                },
                {
                    label: t('audit.col.org'),
                    value: (r)=>r.org
                },
                {
                    label: t('audit.col.category'),
                    value: (r)=>r.catLabel
                },
                {
                    label: t('audit.col.action'),
                    value: (r)=>r.actionText
                },
                {
                    label: t('audit.col.object'),
                    value: (r)=>r.obj
                },
                {
                    label: t('audit.col.reason'),
                    value: (r)=>r.reasonText
                },
                {
                    label: t('audit.col.ip'),
                    value: (r)=>r.ip
                }
            ],
            rows: filtered
        } : {
            columns: [
                {
                    label: t('audit.col.at'),
                    value: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtLocal"])(r.ts)
                },
                {
                    label: t('audit.col.user'),
                    value: (r)=>r.user
                },
                {
                    label: t('audit.col.action'),
                    value: (r)=>r.typeLabel
                },
                {
                    label: t('audit.col.object'),
                    value: (r)=>r.objText
                },
                {
                    label: t('audit.col.detail'),
                    value: (r)=>r.detailText
                }
            ],
            rows: filtered
        };
    /* ───────── filters ───────── */ const uniq = (arr)=>[
            ...new Set(arr.filter(Boolean))
        ];
    const allOpt = {
        value: ALL,
        label: t('common.allValue')
    };
    const periodOpts = (sa ? [
        'd7',
        'd30',
        'd90',
        'y1'
    ] : [
        'd7',
        'd30',
        'd90',
        'y1'
    ]).map((p)=>({
            value: p,
            label: sa ? t(`common.period.${p}`) : t(`common.last.${p}`)
        }));
    const periodLabel = periodOpts.find((o)=>o.value === period)?.label;
    const pickPeriod = (v)=>{
        setPeriod(v);
        setTouched(true);
    };
    const filters = sa ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('common.periodLabel'),
                showValue: true,
                value: period,
                onChange: pickPeriod,
                options: periodOpts,
                allValue: "__none"
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.org'),
                value: f1,
                onChange: setF1,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.org)).map((o)=>({
                            value: o,
                            label: o
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.author'),
                value: f2,
                onChange: setF2,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.author)).map((o)=>({
                            value: o,
                            label: o
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.category'),
                value: f3,
                onChange: setF3,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.cat)).map((o)=>({
                            value: o,
                            label: t(`audit.cat.${o}`)
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.action'),
                value: f4,
                onChange: setF4,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.action)).map((o)=>({
                            value: o,
                            label: rows.find((r)=>r.action === o).actionText
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 142,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.user'),
                value: f1,
                onChange: setF1,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.user)).map((o)=>({
                            value: o,
                            label: o
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.type'),
                value: f2,
                onChange: setF2,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.type)).map((o)=>({
                            value: o,
                            label: t(`audit.type.${o}`)
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: t('audit.filter.object'),
                value: f3,
                onChange: setF3,
                allValue: ALL,
                options: [
                    allOpt,
                    ...uniq(rows.map((r)=>r.objKind)).map((o)=>({
                            value: o,
                            label: t(`audit.obj.${o}`, {
                                defaultValue: t('audit.cat.other')
                            })
                        }))
                ]
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                label: periodLabel,
                value: period,
                allValue: period,
                onChange: pickPeriod,
                options: periodOpts
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 154,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 150,
        columnNumber: 5
    }, this);
    const selected = sa ? filtered.find((r)=>r.id === sel) || filtered[0] : null;
    const title = tc(`nav.${role}.audit`);
    const search = sa ? t('audit.searchSa') : t('audit.searchAdmin');
    const empty = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
        icon: "search",
        title: t('common.emptyTitle'),
        action: dirty ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
            variant: "secondary",
            size: "sm",
            onClick: reset,
            children: t('common.resetFilters')
        }, void 0, false, {
            fileName: "[project]/src/screens/logs/AuditLog.jsx",
            lineNumber: 161,
            columnNumber: 90
        }, this) : null,
        children: t('common.emptyHint')
    }, void 0, false, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 161,
        columnNumber: 17
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$parts$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PageHead"], {
                title: title,
                tag: sa ? 'P1' : undefined,
                sub: sa ? t('audit.subSa') : t('audit.subAdmin'),
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                    filename: t('audit.csvName'),
                    formats: [
                        'xlsx',
                        'csv'
                    ],
                    getCsv: getCsv,
                    entity: title,
                    excelHint: t('common.excelHint')
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                    lineNumber: 166,
                    columnNumber: 18
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchInput$3e$__["SearchInput"], {
                        value: q,
                        onChange: setQ,
                        label: search,
                        placeholder: search,
                        className: "!h-11 !flex-[1_1_260px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    filters
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            sa ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-5 items-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-[3_1_640px] min-w-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                            columns: columns,
                            data: filtered,
                            pageSize: 10,
                            globalFilter: q,
                            initialSort: {
                                id: 'at',
                                desc: true
                            },
                            getRowId: (r)=>r.id,
                            caption: title,
                            onRowClick: (r)=>setSel(r.id),
                            rowClassName: (r)=>selected && r.id === selected.id ? 'bg-[rgba(237,243,255,.7)]' : '',
                            footerExtra: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-muted-design",
                                children: t('audit.footerSa')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                lineNumber: 176,
                                columnNumber: 28
                            }, this),
                            empty: empty
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                            lineNumber: 174,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 173,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-[1_1_340px] min-w-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailPanel, {
                            row: selected,
                            t: t,
                            tc: tc
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                            lineNumber: 179,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 172,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                columns: columns,
                data: filtered,
                pageSize: 10,
                globalFilter: q,
                initialSort: {
                    id: 'at',
                    desc: true
                },
                getRowId: (r)=>r.id,
                caption: title,
                empty: empty
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 183,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 164,
        columnNumber: 5
    }, this);
}
_s(AuditLog, "drBjk/f5tmUiEBGrydGK/n8PVws=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$logs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLiveAudit"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"]
    ];
});
_c = AuditLog;
/** « Détail de l’action » panel (Super Admin): sentence, before/after, reason, source, request id, IP */ function DetailPanel({ row, t }) {
    const head = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap justify-between items-center gap-2.5 mb-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "m-0 text-[17px] font-bold",
                children: t('audit.detail.title')
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[12px] text-muted-design",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__["Icon"], {
                        name: "lock",
                        d: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
                        size: 13,
                        className: "inline align-[-2px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 194,
                        columnNumber: 55
                    }, this),
                    " ",
                    t('audit.detail.immutable')
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 194,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 192,
        columnNumber: 5
    }, this);
    if (!row) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        className: "!p-[22px]",
        children: [
            head,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "m-0 text-[13px] text-muted",
                children: t('audit.detail.pick')
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 197,
                columnNumber: 54
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 197,
        columnNumber: 20
    }, this);
    const src = row.src;
    const line = (x)=>x.k === 'endTrial' ? t('audit.detail.endTrial', {
            date: x.date
        }) : t(`audit.detail.${x.k}`);
    const sentenceKey = src ? src.sentence : 'generic';
    const sentence = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$Trans$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Trans"], {
        t: t,
        i18nKey: `audit.detail.${sentenceKey}`,
        values: {
            author: row.author,
            org: row.org,
            obj: row.obj,
            action: row.actionText
        },
        components: B
    }, void 0, false, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 202,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        className: "!p-[22px]",
        children: [
            head,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "m-0 mb-2.5 text-[14px]",
                "data-testid": "audit-sentence",
                children: sentence
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 207,
                columnNumber: 7
            }, this),
            row.detailText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "m-0 mb-2.5 text-[13px]",
                children: row.detailText
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 208,
                columnNumber: 25
            }, this) : null,
            src?.before ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-2.5 text-[13px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-danger-soft rounded-chip p-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] font-bold text-[#b23a43]",
                                children: t('audit.detail.before')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                lineNumber: 211,
                                columnNumber: 62
                            }, this),
                            src.before.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: line(x)
                                }, i, false, {
                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                    lineNumber: 211,
                                    columnNumber: 174
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-ok-soft rounded-chip p-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] font-bold text-[#11684a]",
                                children: t('audit.detail.after')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                lineNumber: 212,
                                columnNumber: 58
                            }, this),
                            src.after.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: line(x)
                                }, i, false, {
                                    fileName: "[project]/src/screens/logs/AuditLog.jsx",
                                    lineNumber: 212,
                                    columnNumber: 168
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 212,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 210,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "mt-3 mb-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[12px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        className: "text-muted-design",
                        children: t('audit.detail.reason')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        className: "m-0",
                        children: row.reasonText || '—'
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 216,
                        columnNumber: 74
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        className: "text-muted-design",
                        children: t('audit.detail.source')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        className: "m-0",
                        children: row.ip || row.live ? t('audit.detail.web') : t('audit.detail.system')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 217,
                        columnNumber: 74
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        className: "text-muted-design",
                        children: t('audit.detail.request')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 218,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        className: "m-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            dir: "ltr",
                            children: src?.req || '—'
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                            lineNumber: 218,
                            columnNumber: 95
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 218,
                        columnNumber: 75
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        className: "text-muted-design",
                        children: t('audit.detail.ip')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 219,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        className: "m-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            dir: "ltr",
                            children: row.ip || '—'
                        }, void 0, false, {
                            fileName: "[project]/src/screens/logs/AuditLog.jsx",
                            lineNumber: 219,
                            columnNumber: 90
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/AuditLog.jsx",
                        lineNumber: 219,
                        columnNumber: 70
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/AuditLog.jsx",
                lineNumber: 215,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/AuditLog.jsx",
        lineNumber: 205,
        columnNumber: 5
    }, this);
}
_c1 = DetailPanel;
var _c, _c1;
__turbopack_context__.k.register(_c, "AuditLog");
__turbopack_context__.k.register(_c1, "DetailPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/screens/logs/parts.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PILL",
    ()=>PILL,
    "PageHead",
    ()=>PageHead,
    "Pill",
    ()=>Pill,
    "TopTile",
    ()=>TopTile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// Small presentational pieces shared by the « logs » and « admin » screens (page head, KPI tile with a coloured top border, pills).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
'use client';
;
;
function PageHead({ title, tag, sub, actions, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex flex-wrap justify-between items-end gap-4', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "m-0 text-[30px] leading-[38px] font-extrabold",
                        children: [
                            title,
                            tag ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[12px] font-bold text-muted-design align-middle",
                                        children: tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/logs/parts.jsx",
                                        lineNumber: 11,
                                        columnNumber: 28
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/logs/parts.jsx",
                                lineNumber: 11,
                                columnNumber: 25
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/logs/parts.jsx",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 mb-0 text-[14px] text-th max-w-[760px]",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/src/screens/logs/parts.jsx",
                        lineNumber: 13,
                        columnNumber: 16
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/logs/parts.jsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            actions ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2.5 items-center",
                children: actions
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/parts.jsx",
                lineNumber: 15,
                columnNumber: 18
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/parts.jsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = PageHead;
function TopTile({ color, label, value, sub, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('glass !border-t-4 p-[18px]', className),
        style: {
            borderTopColor: color
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[13px] font-semibold text-ink-2",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/parts.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[26px] font-extrabold mt-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: value
                }, void 0, false, {
                    fileName: "[project]/src/screens/logs/parts.jsx",
                    lineNumber: 25,
                    columnNumber: 56
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/parts.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[12px] text-muted-design",
                children: sub
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/parts.jsx",
                lineNumber: 26,
                columnNumber: 14
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/parts.jsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c1 = TopTile;
const PILL = {
    ok: [
        '#e9f8f2',
        '#11684a'
    ],
    danger: [
        '#fff0f1',
        '#b23a43'
    ],
    warn: [
        '#fff5e6',
        '#8a5414'
    ],
    info: [
        '#edf3ff',
        '#315493'
    ],
    violet: [
        '#f1edfb',
        '#5e48a6'
    ],
    yellow: [
        '#fff7dc',
        '#6e5200'
    ],
    muted: [
        '#eef1f6',
        '#4f5b72'
    ]
};
function Pill({ tone = 'muted', dot = false, compact = false, children, className = '' }) {
    const [bg, fg] = PILL[tone] || PILL.muted;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('inline-flex items-center whitespace-nowrap font-bold', compact ? 'text-[11px] px-2 py-0.5 rounded-[10px] gap-1' : 'gap-1.5 text-[12px] px-2.5 py-1 rounded-pill', className),
        style: {
            background: bg,
            color: fg
        },
        children: [
            dot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-1.5 h-1.5 rounded-full bg-current",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/screens/logs/parts.jsx",
                lineNumber: 41,
                columnNumber: 14
            }, this) : null,
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/logs/parts.jsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c2 = Pill;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PageHead");
__turbopack_context__.k.register(_c1, "TopTile");
__turbopack_context__.k.register(_c2, "Pill");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_screens_logs_1yf0kwk8y7_s2._.js.map