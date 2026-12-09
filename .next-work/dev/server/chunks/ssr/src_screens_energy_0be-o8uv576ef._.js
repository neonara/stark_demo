(()=>{"use strict";module.exports=["[project]/src/screens/energy/ClientEnergy.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ClientEnergy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// « Mon énergie » of the client (phone, dark glass): 3 steps — what to see → which period → (phase) then chart + 4 tiles.
// Missing data is never zero: a missing day has no bar (hatched placeholder), estimated days are dashed.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-ssr] (ecmascript) <export default as Notice>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-ssr] (ecmascript) <export default as Skeleton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/shared.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/screens/energy/model.js [app-ssr] (ecmascript) <locals>");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
const C = {
    production: '#6f93dc',
    consumption: '#f6c344',
    selfConsumption: '#2fb985',
    injection: '#9b84e0',
    stegSupplement: '#e0646d',
    bill: '#ffe39a',
    quality: '#c8d3ea',
    bilan: '#ffffff'
};
const ACTIONS = [
    'production',
    'consumption',
    'selfConsumption',
    'injection',
    'stegSupplement',
    'bilan',
    'bill',
    'quality'
];
const KINDS = [
    'day',
    'week',
    'month',
    'year',
    'custom'
];
const GLASS = 'glass-dark !p-3.5 flex flex-col gap-2.5';
function ClientEnergy() {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [etat, setEtat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('etat');
    const site = ctx.perimeter[0];
    const [action, setAction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('bilan');
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["DEFAULT_WEEK"]);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [custom, setCustom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        from: '2026-12-01',
        to: '2026-12-06'
    });
    const siteIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>site ? [
            site.id
        ] : [], [
        site
    ]);
    const step = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["stepOfPeriod"])(period.kind);
    const tri = site?.phase === 'Triphasé';
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seriesFor"])({
            siteIds,
            period,
            step,
            phase,
            profile: 'client'
        }), [
        siteIds,
        period,
        step,
        phase
    ]);
    const qRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["qualityFor"])({
            siteIds,
            period,
            step,
            phase
        }), [
        siteIds,
        period,
        step,
        phase
    ]);
    const { totals } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["totalsOf"])(rows), [
        rows
    ]);
    const dl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deltas"])({
            siteIds,
            period,
            phase,
            profile: 'client'
        }), [
        siteIds,
        period,
        phase
    ]);
    const pickKind = (k)=>{
        if (k === 'custom') {
            setPeriod({
                kind: 'custom',
                ...custom
            });
            return;
        }
        setPeriod((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["periodContaining"])(k, period.kind === 'week' && k === 'day' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] : period.to > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] : period.to));
    };
    const label = ()=>{
        const f = (d)=>`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmm"])(d)}`;
        if (period.kind === 'week' || period.kind === 'custom') return `${f(period.from)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmm"])(period.to)}/${period.to.slice(0, 4)}`;
        if (period.kind === 'day') return `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmm"])(period.from)}/${period.from.slice(0, 4)}`;
        if (period.kind === 'month') return t(`period.month${period.from.slice(5, 7)}`, {
            year: period.from.slice(0, 4)
        });
        return period.from.slice(0, 4);
    };
    const prevKey = period.kind === 'custom' ? 'period' : period.kind;
    const estimated = rows.filter((r)=>r.estimated && !r.noData).map((r)=>r.label);
    // bars: [{ label, left: [{v,color}], right?: [...] , missing, estimated, title }]
    const fmt = (v)=>v === null || v === undefined ? t('chart.missingShort') : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, step === 'month' ? 0 : 1, lng)} kWh`;
    const bars = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (action === 'quality') return qRows.map((r)=>({
                label: r.shortLabel,
                missing: r.missing,
                estimated: r.estimated,
                none: r.noData,
                left: r.quality === null ? null : [
                    {
                        v: r.quality,
                        color: C.quality
                    }
                ],
                title: `${r.label} · ${r.quality === null ? t('chart.missingShort') : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(r.quality, 0, lng)} %`}${r.estimated ? ` · ${t('client.estimated')}` : ''}`
            }));
        return rows.map((r)=>{
            const none = r.noData;
            const miss = r.missing;
            let left = null;
            let right = null;
            if (!none && !miss) {
                if (action === 'bilan') {
                    left = [
                        {
                            v: r.selfConsumption,
                            color: C.selfConsumption
                        },
                        {
                            v: r.injection,
                            color: C.injection
                        }
                    ];
                    right = [
                        {
                            v: r.selfConsumption,
                            color: C.selfConsumption
                        },
                        {
                            v: r.stegSupplement,
                            color: C.stegSupplement
                        }
                    ];
                } else if (r[action] !== null && r[action] !== undefined) left = [
                    {
                        v: r[action],
                        color: C[action]
                    }
                ];
            }
            return {
                label: r.shortLabel,
                missing: miss,
                estimated: r.estimated,
                none,
                left,
                right,
                title: miss ? `${r.label} · ${t('chart.missingShort')}` : `${r.label} · ${t('client.produced')} ${fmt(r.production)} · ${t('client.consumed')} ${fmt(r.consumption)}${r.estimated ? ` · ${t('client.estimated')}` : ''}`
            };
        });
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        rows,
        qRows,
        action,
        lng,
        step
    ]);
    const stackSum = (s)=>s ? s.reduce((a, x)=>a + (x.v ?? 0), 0) : 0;
    const max = Math.max(1, ...bars.map((b)=>Math.max(stackSum(b.left), stackSum(b.right))));
    const dense = bars.length > 12;
    const legend = action === 'bilan' ? [
        'selfConsumption',
        'injection',
        'stegSupplement'
    ] : action === 'bill' ? [] : [
        action
    ];
    const tile = (key, labelKey, extra)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "glass-dark !rounded-[20px] p-3.5 min-h-[104px]",
            style: {
                borderTop: `3px solid ${C[key]}`
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-[13px] text-white/85",
                    children: t(labelKey)
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 78,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-[26px] leading-8 font-extrabold",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: [
                            totals[key] === null || totals[key] === undefined ? '—' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(totals[key], 1, lng),
                            totals[key] === null ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[14px] font-bold text-white/80",
                                children: " kWh"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 79,
                                columnNumber: 184
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 79,
                        columnNumber: 61
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 79,
                    columnNumber: 7
                }, this),
                dl[key] !== null && dl[key] !== undefined ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-[12px] text-white/80",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: [
                                dl[key] >= 0 ? '▲' : '▼',
                                " ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(Math.abs(dl[key]) * 100, 1, lng),
                                " %"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                            lineNumber: 80,
                            columnNumber: 95
                        }, this),
                        key === 'production' ? ` ${t(`client.vs_${prevKey}`)}` : ''
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 80,
                    columnNumber: 52
                }, this) : null,
                extra ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-[12px] font-bold text-sun mt-0.5",
                    children: extra
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 81,
                    columnNumber: 16
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
            lineNumber: 77,
            columnNumber: 5
        }, this);
    const chartCard = ()=>{
        if (action === 'bill') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
                tone: "muted",
                className: "!bg-white/10 !text-white",
                title: t('client.billTitle'),
                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    size: "sm",
                    href: "/v2/client/facture",
                    className: "min-h-touch",
                    children: t('client.billOpen')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 87,
                    columnNumber: 110
                }, this),
                children: t('client.billText')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 87,
                columnNumber: 14
            }, this);
        }
        if (rows.every((r)=>r.noData || r.missing) && action !== 'quality') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
            tone: "dark",
            icon: "data",
            title: t('states.noMeasureTitle'),
            children: t('states.noMeasureText')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
            lineNumber: 89,
            columnNumber: 82
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "img",
            "aria-label": t('client.chartAria', {
                range: label()
            }),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-end gap-2 h-[190px] border-b border-white/25",
                    style: {
                        gap: dense ? 3 : 8
                    },
                    children: bars.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            title: b.title,
                            className: "flex-1 min-w-0 h-full flex items-end justify-center gap-[3px]",
                            children: b.missing || b.none || !b.left ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full h-full rounded-md",
                                style: b.none ? undefined : {
                                    background: 'repeating-linear-gradient(45deg,rgba(255,255,255,.28) 0 2px,transparent 2px 6px)',
                                    outline: b.estimated ? '2px dashed #ffe39a' : undefined
                                },
                                "aria-label": b.none ? undefined : t('chart.missingShort')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 96,
                                columnNumber: 17
                            }, this) : [
                                b.left,
                                b.right
                            ].filter(Boolean).map((stack, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col-reverse rounded-t-[5px] overflow-hidden justify-start",
                                    style: {
                                        width: b.right ? '42%' : '60%',
                                        height: `${stackSum(stack) / max * 100}%`,
                                        outline: b.estimated ? '2px dashed #ffe39a' : undefined,
                                        outlineOffset: b.estimated ? 1 : undefined
                                    },
                                    children: stack.map((s, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                height: `${s.v / stackSum(stack) * 100}%`,
                                                background: s.color,
                                                opacity: action === 'bilan' && k === 1 && j === 0 ? 0.85 : 1
                                            }
                                        }, j, false, {
                                            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                            lineNumber: 100,
                                            columnNumber: 42
                                        }, this))
                                }, k, false, {
                                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                    lineNumber: 99,
                                    columnNumber: 19
                                }, this))
                        }, i, false, {
                            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                            lineNumber: 94,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex mt-2 text-[11px] text-white/80",
                    style: {
                        gap: dense ? 3 : 8
                    },
                    children: bars.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex-1 min-w-0 text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                children: dense && i % Math.ceil(bars.length / 8) !== 0 ? '' : b.label
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 108,
                                columnNumber: 84
                            }, this)
                        }, i, false, {
                            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                            lineNumber: 108,
                            columnNumber: 31
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
            lineNumber: 91,
            columnNumber: 7
        }, this);
    };
    if (etat === 'chargement') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-busy": "true",
        className: "flex flex-col gap-3.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                tone: "dark",
                className: "h-[150px]",
                label: t('states.loading')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 114,
                columnNumber: 93
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                tone: "dark",
                className: "h-[330px]"
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 114,
                columnNumber: 167
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
        lineNumber: 114,
        columnNumber: 37
    }, this);
    if (etat === 'erreur') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
        tone: "danger",
        title: t('states.errorTitle'),
        action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
            variant: "secondary",
            size: "sm",
            onClick: ()=>setEtat(''),
            children: t('states.retry')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
            lineNumber: 115,
            columnNumber: 94
        }, this),
        children: t('states.errorText')
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
        lineNumber: 115,
        columnNumber: 33
    }, this);
    if (etat === 'vide' || !site) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        tone: "dark",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
            tone: "dark",
            icon: "zap",
            title: t('client.emptyTitle'),
            children: t('client.emptyText')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
            lineNumber: 116,
            columnNumber: 58
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
        lineNumber: 116,
        columnNumber: 40
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-1 pt-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[13px] text-white/80",
                        children: [
                            site.name,
                            " · ",
                            site.kwc,
                            " kWc"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "m-0 mt-0.5 text-[28px] leading-9 font-extrabold [text-shadow:0_2px_12px_rgba(0,0,0,.35)]",
                        children: t('client.title')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: GLASS,
                "aria-labelledby": "ce-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "ce-1",
                        className: "m-0 flex items-center gap-2.5 text-[14px] font-bold",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                n: 1,
                                tone: "dark"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 126,
                                columnNumber: 87
                            }, this),
                            t('client.step1')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "group",
                        "aria-label": t('client.step1'),
                        className: "flex gap-2 overflow-x-auto pb-0.5",
                        children: ACTIONS.map((a)=>{
                            const on = action === a;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-pressed": on,
                                onClick: ()=>setAction(a),
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('flex-none flex items-center gap-1.5 h-11 px-3.5 rounded-field text-[13px] whitespace-nowrap', on ? 'bg-white text-navy-2 font-bold' : 'bg-white/[.08] text-white border border-white/[.22]'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2 h-2 rounded-full",
                                        style: {
                                            background: C[a]
                                        },
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                        lineNumber: 133,
                                        columnNumber: 17
                                    }, this),
                                    t(`client.action_${a}`)
                                ]
                            }, a, true, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 131,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[12px] leading-[18px] text-white/80",
                        children: t(`client.hint_${action}`)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: GLASS,
                "aria-labelledby": "ce-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "ce-2",
                        className: "m-0 flex items-center gap-2.5 text-[14px] font-bold",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                n: 2,
                                tone: "dark"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 142,
                                columnNumber: 87
                            }, this),
                            t('client.step2')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "group",
                        "aria-label": t('client.step2'),
                        className: "flex bg-black/20 rounded-field p-1 text-[12px] font-semibold",
                        children: KINDS.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-pressed": period.kind === k,
                                onClick: ()=>pickKind(k),
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('flex-1 min-h-[44px] rounded-[10px] text-center', period.kind === k ? 'bg-white text-navy-2' : 'text-white'),
                                children: t(`client.kind_${k}`)
                            }, k, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    period.kind === 'custom' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            'from',
                            'to'
                        ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex-1 flex flex-col gap-1 text-[12px] font-semibold",
                                children: [
                                    t(`client.${k}`),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "date",
                                        value: custom[k],
                                        max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"],
                                        min: k === 'to' ? custom.from : undefined,
                                        className: "h-11 rounded-field px-3 bg-white/10 border border-white/25 text-white [color-scheme:dark]",
                                        onChange: (e)=>{
                                            const c = {
                                                ...custom,
                                                [k]: e.target.value
                                            };
                                            setCustom(c);
                                            if (c.from && c.to && c.from <= c.to) setPeriod({
                                                kind: 'custom',
                                                ...c
                                            });
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                        lineNumber: 153,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, k, true, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 152,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this) : null,
                    tri ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "group",
                        "aria-label": t('client.step3'),
                        className: "flex items-center gap-2.5 flex-wrap text-[12px] text-white/80",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                n: 3,
                                tone: "dark",
                                soft: true
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 161,
                                columnNumber: 13
                            }, this),
                            [
                                'all',
                                1,
                                2,
                                3
                            ].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-pressed": phase === p,
                                    onClick: ()=>setPhase(p),
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('min-h-[44px] px-3 rounded-pill border text-[13px] font-semibold', phase === p ? 'bg-white text-navy-2 border-white' : 'border-white/25 text-white'),
                                    children: p === 'all' ? t('sa.total') : t('analysis.phase', {
                                        n: p
                                    })
                                }, p, false, {
                                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                    lineNumber: 163,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 160,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2.5 items-center text-[12px] text-white/75",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                n: 3,
                                tone: "dark",
                                soft: true
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 167,
                                columnNumber: 80
                            }, this),
                            t('client.mono')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "glass-dark !p-4 flex flex-col gap-3",
                "aria-label": t('client.chartTitle'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center text-[13px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": t(`client.prev_${period.kind === 'custom' ? 'custom' : period.kind}`),
                                onClick: ()=>setPeriod((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["stepPeriod"])(period, -1)),
                                className: "w-11 h-11 rounded-xl border border-white/25 text-[16px]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rtl-flip inline-block",
                                    "aria-hidden": "true",
                                    children: "‹"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                    lineNumber: 173,
                                    columnNumber: 234
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 173,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: label()
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                    lineNumber: 174,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 174,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": t(`client.next_${period.kind === 'custom' ? 'custom' : period.kind}`),
                                disabled: !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canGoNext"])(period),
                                onClick: ()=>setPeriod((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["stepPeriod"])(period, 1)),
                                className: "w-11 h-11 rounded-xl border border-white/25 text-[16px] disabled:opacity-40",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rtl-flip inline-block",
                                    "aria-hidden": "true",
                                    children: "›"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                    lineNumber: 175,
                                    columnNumber: 283
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    legend.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "m-0 p-0 list-none flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-white/85",
                        children: legend.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-[9px] h-[9px] rounded-[3px]",
                                        style: {
                                            background: C[k]
                                        },
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                        lineNumber: 179,
                                        columnNumber: 82
                                    }, this),
                                    t(`client.legend_${k}`)
                                ]
                            }, k, true, {
                                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                                lineNumber: 179,
                                columnNumber: 32
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this) : null,
                    chartCard(),
                    action !== 'bill' && estimated.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[12px] text-sun",
                        children: t('client.estimatedNote', {
                            days: estimated.join(', ')
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                        lineNumber: 183,
                        columnNumber: 50
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-3",
                children: [
                    tile('production', 'client.tileProduced'),
                    tile('selfConsumption', 'client.tileUsed', (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(totals.selfConsumption, totals.production) === null ? null : t('client.ofProduction', {
                        pct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(totals.selfConsumption, totals.production), 1, lng)
                    })),
                    tile('injection', 'client.tileSent'),
                    tile('stegSupplement', 'client.tileBought', (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(totals.selfConsumption, totals.consumption) === null ? null : t('client.sunCover', {
                        pct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(totals.selfConsumption, totals.consumption), 1, lng)
                    }))
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/v2/client/assistant",
                "aria-label": t('client.assistant'),
                className: "fixed bottom-[104px] end-4 z-30 w-[60px] h-[60px] rounded-full bg-white border-[3px] border-sun shadow-[0_8px_24px_rgba(0,0,0,.4)] flex items-center justify-center overflow-hidden",
                style: {
                    insetInlineEnd: 'max(16px, calc(50% - 204px))'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: "/img/assistant-mascot.svg",
                    alt: "",
                    width: 44,
                    height: 44
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                    lineNumber: 195,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
                lineNumber: 193,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/ClientEnergy.jsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/energy/DataExplorer.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DataExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Guided data explorer (expert mode): Admin client (desktop) and Technicien (phone bottom sheet).
// Everything is built from pickers / chips / checkboxes with FRIENDLY labels — no query box, and no database,
// bucket or field name anywhere. Missing data is never zero: curves break and the period is hatched.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript) <export default as Badge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-ssr] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DropMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DropMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DropMenu.jsx [app-ssr] (ecmascript) <export default as DropMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-ssr] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-ssr] (ecmascript) <export default as Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Modal.jsx [app-ssr] (ecmascript) <export default as Modal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-ssr] (ecmascript) <export default as Notice>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.jsx [app-ssr] (ecmascript) <export default as PageHeader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Tabs.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-ssr] (ecmascript) <export default as Skeleton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Field.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/energy.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/energy-explorer.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/charts.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const PERIOD_KINDS = [
    'hour',
    '24h',
    '7d',
    '30d',
    '12m',
    'custom'
];
const REFRESH = [
    'off',
    '30s',
    '1m',
    '5m'
];
function useExplorer(role) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const sites = ctx.perimeter;
    const [views, setViews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('energyViews');
    const first = sites.find((s)=>s.id === 'villa-hammamet') || sites[0];
    const [siteId, setSiteId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(first?.id || '');
    const [equipment, setEquipment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [measureIds, setMeasureIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["DEFAULT_MEASURES"]);
    const [phases, setPhases] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        1,
        2
    ]);
    const [kind, setKind] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('24h');
    const [offset, setOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [custom, setCustom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        from: '2026-12-01',
        to: '2026-12-06'
    });
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('auto');
    const [fn, setFn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('default');
    const [compare, setCompare] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [refresh, setRefresh] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('1m');
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('chart');
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const tri = siteId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isTri"])(siteId) : false;
    const period = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            kind,
            offset,
            ...custom
        }), [
        kind,
        offset,
        custom
    ]);
    const phasesEff = tri ? phases : [
        'total'
    ];
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>siteId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["explorerData"])({
            siteId,
            measureIds,
            phases: phasesEff,
            period,
            step,
            fn,
            compare
        }) : null, // eslint-disable-next-line react-hooks/exhaustive-deps
    [
        siteId,
        measureIds,
        phases,
        tri,
        period,
        step,
        fn,
        compare
    ]);
    const stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["selectionStats"])(measureIds, phasesEff, siteId);
    const site = sites.find((s)=>s.id === siteId);
    const toggleMeasure = (id)=>setMeasureIds((cur)=>cur.includes(id) ? cur.filter((x)=>x !== id) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAdd"])(id, cur, phasesEff, siteId) ? [
                ...cur,
                id
            ] : cur);
    const togglePhase = (p)=>setPhases((cur)=>{
            if (p === 'total') return [];
            const next = cur.includes(p) ? cur.filter((x)=>x !== p) : [
                ...cur,
                p
            ].sort();
            return next;
        });
    const curveLabel = (c)=>`${t(`explorer.measure.${c.measureId}`)} · ${t(`explorer.group.${c.group}`)}${typeof c.phase === 'number' ? ` · ${t('analysis.phase', {
            n: c.phase
        })}` : ''}`;
    const mine = views.filter((v)=>v.owner === ctx.user.id);
    const loadView = (v)=>{
        setSiteId(v.siteId);
        setMeasureIds(v.measureIds);
        setPhases(v.phases.filter((p)=>p !== 'total'));
        setKind(v.period);
        setOffset(0);
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('explorer.viewLoaded', {
            name: v.name
        }));
    };
    const saveView = (name)=>{
        setViews((l)=>[
                ...l,
                {
                    id: `v${l.length + 1}-${Date.now() % 100000}`,
                    name,
                    siteId,
                    measureIds,
                    phases: phasesEff,
                    period: kind === 'custom' ? '24h' : kind,
                    owner: ctx.user.id
                }
            ]);
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('explorer.viewSaved', {
            name
        }));
    };
    const copyLink = async ()=>{
        const u = new URL(window.location.href);
        u.searchParams.set('site', siteId);
        u.searchParams.set('periode', kind);
        try {
            await navigator.clipboard.writeText(u.toString());
        } catch  {}
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('explorer.linkCopied'));
    };
    const csv = ()=>({
            columns: [
                {
                    label: t('explorer.csvTime'),
                    key: 'stamp'
                },
                ...(data?.curves || []).map((c)=>({
                        label: `${curveLabel(c)} (${c.unit})`,
                        key: c.key
                    }))
            ],
            rows: data?.rows || []
        });
    return {
        t,
        ctx,
        role,
        sites,
        site,
        siteId,
        setSiteId,
        equipment,
        setEquipment,
        measureIds,
        toggleMeasure,
        phases,
        togglePhase,
        tri,
        kind,
        setKind,
        offset,
        setOffset,
        custom,
        setCustom,
        step,
        setStep,
        fn,
        setFn,
        compare,
        setCompare,
        refresh,
        setRefresh,
        view,
        setView,
        query,
        setQuery,
        data,
        stats,
        curveLabel,
        mine,
        loadView,
        saveView,
        copyLink,
        csv,
        period
    };
}
const fmtVal = (v, unit, lng)=>v === null || v === undefined ? '—' : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, unit === 'cos φ' ? 3 : 2, lng)} ${unit}`;
function Swatch({ i, curve, wide = true }) {
    const dash = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["curveDash"])(curve);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: wide ? 22 : 16,
        height: "8",
        "aria-hidden": "true",
        className: "flex-none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
            x1: "0",
            y1: "4",
            x2: wide ? 22 : 16,
            y2: "4",
            stroke: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["curveColor"])(i),
            strokeWidth: "3",
            strokeDasharray: dash
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
            lineNumber: 85,
            columnNumber: 90
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 85,
        columnNumber: 10
    }, this);
}
function StatCard({ c, i, lng, t, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass p-4 flex flex-col gap-1 min-w-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 text-[13px] font-semibold",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Swatch, {
                        i: i,
                        curve: c
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 91,
                        columnNumber: 74
                    }, this),
                    label
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[26px] leading-8 font-extrabold",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: fmtVal(c.stats.last, c.unit, lng)
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                    lineNumber: 92,
                    columnNumber: 61
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            c.stats.lastAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[11px] text-muted",
                children: t('explorer.at', {
                    when: c.stats.lastAt
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 93,
                columnNumber: 25
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[11px] text-muted",
                children: t('explorer.noValue')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 93,
                columnNumber: 118
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-x-3 text-[11px] text-ink-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            t('explorer.min'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: fmtVal(c.stats.min, c.unit, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 95,
                                    columnNumber: 43
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 95,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            t('explorer.max'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: fmtVal(c.stats.max, c.unit, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 96,
                                    columnNumber: 43
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 96,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            t('explorer.avg'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: fmtVal(c.stats.avg, c.unit, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 97,
                                    columnNumber: 43
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 97,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[11px] text-muted",
                children: t('explorer.missingPct', {
                    pct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(c.stats.missingPct, 1, lng)
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            c.stats.missingPct > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__["Badge"], {
                tone: "yellow",
                className: "self-start !text-[11px]",
                children: t('explorer.missingBadge')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 100,
                columnNumber: 33
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
function ResultTable({ ex, lng }) {
    const { t, data } = ex;
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                id: 'stamp',
                accessorFn: (r)=>r.stamp,
                header: t('explorer.csvTime')
            },
            ...data.curves.map((c)=>({
                    id: c.key,
                    accessorFn: (r)=>r[c.key],
                    header: `${ex.curveLabel(c)} (${c.unit})`,
                    cell: ({ getValue })=>{
                        const v = getValue();
                        return v === null || v === undefined ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, c.unit === 'cos φ' ? 3 : 2, lng)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                            lineNumber: 109,
                            columnNumber: 211
                        }, this);
                    }
                }))
        ], [
        data,
        lng
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
        columns: columns,
        data: data.rows,
        getRowId: (r)=>String(r.t),
        pageSize: 12,
        dense: true,
        caption: t('explorer.tableTitle')
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 112,
        columnNumber: 10
    }, this);
}
function SaveViewModal({ open, onClose, onSave, t }) {
    const { register, handleSubmit, reset, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: {
            name: ''
        }
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (open) reset({
            name: ''
        });
    }, [
        open,
        reset
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
        open: open,
        onClose: onClose,
        title: t('explorer.saveTitle'),
        subtitle: t('explorer.saveSub'),
        size: "sm",
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: onClose,
                    children: t('explorer.cancel')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                    lineNumber: 120,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    type: "submit",
                    form: "save-view-form",
                    write: true,
                    children: t('explorer.saveView')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                    lineNumber: 120,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
            lineNumber: 120,
            columnNumber: 15
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            id: "save-view-form",
            noValidate: true,
            onSubmit: handleSubmit(({ name })=>{
                onSave(name.trim());
                onClose();
            }),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                label: t('explorer.viewName'),
                required: true,
                autoFocus: true,
                error: errors.name?.message,
                ...register('name', {
                    required: t('explorer.nameRequired'),
                    validate: (v)=>!!v.trim() || t('explorer.nameRequired')
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 122,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
            lineNumber: 121,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
// ───────────────────────── desktop ─────────────────────────
function Desktop({ ex }) {
    const { t, data, site } = ex;
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [prefs, setPrefs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('prefs');
    const [saveOpen, setSaveOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [zoomKey, setZoomKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [zoomed, setZoomed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!prefs.expert) setPrefs({
            ...prefs,
            expert: true
        });
    }, [
        prefs,
        setPrefs
    ]);
    const q = ex.query.trim().toLowerCase();
    const groups = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["EXPLORER_GROUPS"].filter((g)=>ex.equipment === 'all' || g.id === ex.equipment);
    const live = ex.refresh !== 'off' && ex.offset === 0;
    const win = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["windowOf"])(ex.period);
    const rangeText = ex.kind === 'custom' ? `${ex.custom.from} → ${ex.custom.to}` : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fmtStamp"])(win.start)} → ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fmtStamp"])(win.end)}`;
    const nonDefaultSite = ex.sites.map((s)=>({
            value: s.id,
            label: `${s.name} · ${s.city} · ${s.phase === 'Triphasé' ? t('explorer.tri') : t('explorer.mono')}`
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__["PageHeader"], {
                title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        t('explorer.title'),
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "align-middle text-[12px] font-extrabold text-violet bg-brand-soft rounded-[10px] px-2 py-0.5",
                            children: t('explorer.beta')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                            lineNumber: 147,
                            columnNumber: 50
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                    lineNumber: 147,
                    columnNumber: 26
                }, this),
                sub: t('explorer.lead'),
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "#feedback",
                    onClick: (e)=>{
                        e.preventDefault();
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].info(t('explorer.feedbackToast'));
                    },
                    className: "text-[13px] font-semibold underline",
                    children: t('explorer.feedback')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                    lineNumber: 148,
                    columnNumber: 18
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-5 items-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                        as: "aside",
                        "aria-label": t('explorer.build'),
                        className: "flex-[0_0_372px] max-w-full flex flex-col gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "m-0 text-[17px] font-bold",
                                children: t('explorer.build')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                "aria-labelledby": "ex-s1",
                                className: "flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        id: "ex-s1",
                                        className: "m-0 flex items-center gap-2 text-[14px] font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                n: 1
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 153,
                                                columnNumber: 90
                                            }, this),
                                            t('explorer.source')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 153,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex flex-col gap-1 text-[12px] font-semibold text-muted",
                                        children: [
                                            t('explorer.site'),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "field !text-[14px] !text-ink font-normal",
                                                value: ex.siteId,
                                                onChange: (e)=>ex.setSiteId(e.target.value),
                                                children: nonDefaultSite.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: o.value,
                                                        children: o.label
                                                    }, o.value, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 155,
                                                        columnNumber: 168
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 155,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex flex-col gap-1 text-[12px] font-semibold text-muted",
                                        children: [
                                            t('explorer.equipment'),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "field !text-[14px] !text-ink font-normal",
                                                value: ex.equipment,
                                                onChange: (e)=>ex.setEquipment(e.target.value),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "all",
                                                        children: t('explorer.allEquipment')
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 159,
                                                        columnNumber: 17
                                                    }, this),
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["EXPLORER_GROUPS"].map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: g.id,
                                                            children: t(`explorer.group.${g.id}`)
                                                        }, g.id, false, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 159,
                                                            columnNumber: 102
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 158,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                className: "m-0 border-line"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 163,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                "aria-labelledby": "ex-s2",
                                className: "flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        id: "ex-s2",
                                        className: "m-0 flex items-center gap-2 text-[14px] font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                n: 2
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 165,
                                                columnNumber: 90
                                            }, this),
                                            t('explorer.measures')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-muted",
                                        "aria-live": "polite",
                                        children: t('explorer.limits', {
                                            curves: ex.stats.curves,
                                            maxCurves: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MAX_CURVES"],
                                            units: ex.stats.units,
                                            maxUnits: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MAX_UNITS"]
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 166,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "relative block",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "sr-only",
                                                children: t('explorer.searchMeasure')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 167,
                                                columnNumber: 47
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__["Icon"], {
                                                name: "search",
                                                size: 16,
                                                className: "absolute start-3 top-3.5 text-muted"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 168,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "search",
                                                value: ex.query,
                                                onChange: (e)=>ex.setQuery(e.target.value),
                                                placeholder: t('explorer.searchMeasure'),
                                                className: "field ps-9 !text-[13px]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 169,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 167,
                                        columnNumber: 13
                                    }, this),
                                    groups.map((g)=>{
                                        const list = g.measures.filter((m)=>!q || t(`explorer.measure.${m.id}`).toLowerCase().includes(q));
                                        if (!list.length) return null;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                            className: "m-0 p-0 border-0 flex flex-col",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                    className: "text-[11px] font-extrabold tracking-wide text-muted uppercase py-1.5",
                                                    children: t(`explorer.groupHead.${g.id}`)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 176,
                                                    columnNumber: 19
                                                }, this),
                                                list.map((m)=>{
                                                    const on = ex.measureIds.includes(m.id);
                                                    const blocked = !on && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAdd"])(m.id, ex.measureIds, ex.tri ? ex.phases : [
                                                        'total'
                                                    ], ex.siteId);
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('flex items-center gap-3 min-h-[42px] text-[14px]', blocked ? 'text-muted cursor-not-allowed' : 'cursor-pointer'),
                                                        title: blocked ? t('explorer.limitReached') : undefined,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "checkbox",
                                                                className: "w-[18px] h-[18px] accent-[#3f65ae]",
                                                                checked: on,
                                                                disabled: blocked,
                                                                onChange: ()=>ex.toggleMeasure(m.id)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 182,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "flex-1",
                                                                children: t(`explorer.measure.${m.id}`)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 183,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[11px] font-bold text-muted",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                                    children: m.unit
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                    lineNumber: 184,
                                                                    columnNumber: 76
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 184,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, m.id, true, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 181,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            ]
                                        }, g.id, true, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 175,
                                            columnNumber: 17
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                className: "m-0 border-line"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                "aria-labelledby": "ex-s3",
                                className: "flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        id: "ex-s3",
                                        className: "m-0 flex items-center gap-2 text-[14px] font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                n: 3
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 194,
                                                columnNumber: 90
                                            }, this),
                                            t('explorer.phase')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 194,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        role: "group",
                                        "aria-label": t('explorer.phase'),
                                        className: "flex flex-wrap gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PhaseBtn, {
                                                on: !ex.tri || ex.phases.length === 0,
                                                onClick: ()=>ex.togglePhase('total'),
                                                children: t('sa.total')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 196,
                                                columnNumber: 15
                                            }, this),
                                            [
                                                1,
                                                2,
                                                3
                                            ].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PhaseBtn, {
                                                    on: ex.tri && ex.phases.includes(p),
                                                    disabled: !ex.tri,
                                                    onClick: ()=>ex.togglePhase(p),
                                                    children: [
                                                        ex.tri && ex.phases.includes(p) ? '✓ ' : '',
                                                        t('analysis.phase', {
                                                            n: p
                                                        })
                                                    ]
                                                }, p, true, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 197,
                                                    columnNumber: 37
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 195,
                                        columnNumber: 13
                                    }, this),
                                    !ex.tri ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-muted",
                                        children: t('explorer.monoNote')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 199,
                                        columnNumber: 24
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 193,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                className: "m-0 border-line"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                "aria-labelledby": "ex-s4",
                                className: "flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        id: "ex-s4",
                                        className: "m-0 flex items-center gap-2 text-[14px] font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                n: 4
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 203,
                                                columnNumber: 90
                                            }, this),
                                            t('explorer.aggregation')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 203,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "flex-1 flex flex-col gap-1 text-[12px] font-semibold text-muted",
                                                children: [
                                                    t('explorer.stepLabel'),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        className: "field !text-[14px] !text-ink font-normal",
                                                        value: ex.step,
                                                        onChange: (e)=>ex.setStep(e.target.value),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "auto",
                                                                children: t('explorer.auto')
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 207,
                                                                columnNumber: 19
                                                            }, this),
                                                            Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["STEPS"]).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: s,
                                                                    children: t(`explorer.step_${s}`)
                                                                }, s, false, {
                                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                    lineNumber: 207,
                                                                    columnNumber: 100
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 206,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 205,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "flex-1 flex flex-col gap-1 text-[12px] font-semibold text-muted",
                                                children: [
                                                    t('explorer.function'),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        className: "field !text-[14px] !text-ink font-normal",
                                                        value: ex.fn,
                                                        onChange: (e)=>ex.setFn(e.target.value),
                                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["FUNCTIONS"].map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: f,
                                                                children: t(`explorer.fn_${f}`)
                                                            }, f, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 210,
                                                                columnNumber: 157
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 210,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 209,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 204,
                                        columnNumber: 13
                                    }, this),
                                    data && ex.step !== 'auto' && data.step !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["STEPS"][ex.step] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-muted",
                                        children: t('explorer.stepAdjusted', {
                                            step: t(`explorer.step_${Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["STEPS"]).find((k)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["STEPS"][k] === data.step)}`)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 212,
                                        columnNumber: 75
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                className: "m-0 border-line"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 214,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                "aria-labelledby": "ex-s5",
                                className: "flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        id: "ex-s5",
                                        className: "m-0 flex items-center gap-2 text-[14px] font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                n: 5
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 216,
                                                columnNumber: 90
                                            }, this),
                                            t('explorer.period')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 216,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        role: "group",
                                        "aria-label": t('explorer.period'),
                                        className: "flex flex-wrap gap-2",
                                        children: PERIOD_KINDS.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PhaseBtn, {
                                                on: ex.kind === k,
                                                onClick: ()=>{
                                                    ex.setKind(k);
                                                    ex.setOffset(0);
                                                },
                                                children: t(`explorer.kind_${k}`)
                                            }, k, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 218,
                                                columnNumber: 40
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this),
                                    ex.kind === 'custom' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2",
                                        children: [
                                            'from',
                                            'to'
                                        ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "flex-1 flex flex-col gap-1 text-[12px] font-semibold text-muted",
                                                children: [
                                                    t(`sa.${k}`),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "date",
                                                        className: "field",
                                                        value: ex.custom[k],
                                                        max: "2026-12-07",
                                                        onChange: (e)=>{
                                                            const c = {
                                                                ...ex.custom,
                                                                [k]: e.target.value
                                                            };
                                                            if (c.from <= c.to) ex.setCustom(c);
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 224,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, k, true, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 223,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 221,
                                        columnNumber: 15
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-[11px] text-muted",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-label": t('explorer.prev'),
                                                onClick: ()=>ex.setOffset(ex.offset + 1),
                                                disabled: ex.kind === 'custom',
                                                className: "w-11 h-11 rounded-xl border border-line bg-white text-[16px] disabled:opacity-40",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rtl-flip inline-block",
                                                    "aria-hidden": "true",
                                                    children: "‹"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 229,
                                                    columnNumber: 238
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 229,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex-1 text-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                    children: rangeText
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 230,
                                                    columnNumber: 52
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 230,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-label": t('explorer.next'),
                                                onClick: ()=>ex.setOffset(Math.max(0, ex.offset - 1)),
                                                disabled: ex.offset === 0 || ex.kind === 'custom',
                                                className: "w-11 h-11 rounded-xl border border-line bg-white text-[16px] disabled:opacity-40",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rtl-flip inline-block",
                                                    "aria-hidden": "true",
                                                    children: "›"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 231,
                                                    columnNumber: 270
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 231,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 228,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 215,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-[1_1_620px] min-w-0 flex flex-col gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Segmented"], {
                                        label: t('explorer.display'),
                                        value: ex.view,
                                        onChange: ex.setView,
                                        options: [
                                            {
                                                value: 'chart',
                                                label: t('explorer.chart')
                                            },
                                            {
                                                value: 'table',
                                                label: t('explorer.table')
                                            }
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 238,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": ex.compare,
                                        onClick: ()=>ex.setCompare(!ex.compare),
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('btn btn-secondary', ex.compare && '!border-brand !bg-brand-soft'),
                                        children: [
                                            "⇄ ",
                                            t('explorer.compare')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 239,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex items-center gap-2 text-[12px] text-muted font-semibold",
                                        children: [
                                            t('explorer.refresh'),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "field !h-11 !w-auto !px-3 !text-[13px] !text-ink font-bold",
                                                value: ex.refresh,
                                                onChange: (e)=>ex.setRefresh(e.target.value),
                                                children: REFRESH.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: r,
                                                        children: t(`explorer.refresh_${r}`)
                                                    }, r, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 241,
                                                        columnNumber: 181
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 241,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 240,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('flex items-center gap-1.5 text-[12px] font-bold', live ? 'text-ok' : 'text-muted'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-2 h-2 rounded-full bg-current",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 243,
                                                columnNumber: 118
                                            }, this),
                                            live ? t('explorer.live') : t('explorer.paused')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 243,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 237,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DropMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DropMenu$3e$__["DropMenu"], {
                                        label: t('explorer.myViews'),
                                        triggerClassName: "btn btn-secondary",
                                        anchor: "bottom start",
                                        width: 300,
                                        trigger: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                t('explorer.myViews'),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-brand-soft text-brand text-[11px] font-bold px-1",
                                                    children: ex.mine.length
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 247,
                                                    columnNumber: 50
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    children: "▾"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 247,
                                                    columnNumber: 219
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 247,
                                            columnNumber: 24
                                        }, this),
                                        items: ex.mine.length ? ex.mine.map((v)=>({
                                                label: v.name,
                                                onClick: ()=>ex.loadView(v)
                                            })) : [
                                            {
                                                label: t('explorer.noViews'),
                                                disabled: true
                                            }
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        variant: "secondary",
                                        onClick: ex.copyLink,
                                        children: t('explorer.copyLink')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                                        filename: `explorateur-${ex.siteId}`,
                                        formats: [
                                            'xlsx',
                                            'csv'
                                        ],
                                        entity: t('explorer.title'),
                                        excelHint: t('export.excelHint'),
                                        getCsv: ex.csv
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 250,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        write: true,
                                        onClick: ()=>setSaveOpen(true),
                                        children: t('explorer.saveView')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 251,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 245,
                                columnNumber: 11
                            }, this),
                            !ex.data || !ex.data.curves.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                                    icon: "data",
                                    title: t('explorer.pickTitle'),
                                    children: t('explorer.pickText')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 255,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 255,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid gap-3.5",
                                        style: {
                                            gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))'
                                        },
                                        children: data.curves.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                                c: c,
                                                i: i,
                                                lng: lng,
                                                t: t,
                                                label: ex.curveLabel(c)
                                            }, c.key, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 259,
                                                columnNumber: 44
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 258,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-start gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "m-0 p-0 list-none flex flex-wrap gap-2 flex-1 min-w-0",
                                                        children: data.curves.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                className: "inline-flex items-center gap-2 px-3 min-h-[36px] rounded-xl border border-line bg-white text-[12px]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Swatch, {
                                                                        i: i,
                                                                        curve: c,
                                                                        wide: false
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                        lineNumber: 265,
                                                                        columnNumber: 151
                                                                    }, this),
                                                                    ex.curveLabel(c),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                                        children: [
                                                                            "( ",
                                                                            c.unit,
                                                                            " )"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                        lineNumber: 265,
                                                                        columnNumber: 209
                                                                    }, this)
                                                                ]
                                                            }, c.key, true, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 265,
                                                                columnNumber: 23
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 263,
                                                        columnNumber: 19
                                                    }, this),
                                                    ex.view === 'chart' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        disabled: !zoomed,
                                                        onClick: ()=>{
                                                            setZoomKey((k)=>k + 1);
                                                            setZoomed(false);
                                                        },
                                                        className: "min-h-[36px] px-3 rounded-xl border border-line text-[12px] text-muted disabled:opacity-60",
                                                        children: t('explorer.resetZoom')
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 268,
                                                        columnNumber: 42
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 262,
                                                columnNumber: 17
                                            }, this),
                                            ex.compare ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "m-0 mt-2 text-[11px] text-muted",
                                                children: t('explorer.compareNote')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 270,
                                                columnNumber: 31
                                            }, this) : null,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: ex.view === 'chart' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ExplorerChart"], {
                                                    data: data.rows,
                                                    curves: data.curves.map((c)=>({
                                                            ...c,
                                                            label: ex.curveLabel(c)
                                                        })),
                                                    missingFromIndex: data.missingFromIndex,
                                                    compare: ex.compare,
                                                    height: 330,
                                                    lng: lng,
                                                    ariaLabel: t('explorer.chartAria', {
                                                        site: site?.name || '',
                                                        range: rangeText
                                                    }),
                                                    onZoomChange: setZoomed
                                                }, `${zoomKey}-${data.rows.length}-${data.curves.map((c)=>c.key).join()}-${ex.compare}`, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 273,
                                                    columnNumber: 21
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ResultTable, {
                                                    ex: ex,
                                                    lng: lng
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 275,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 271,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 261,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 257,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SaveViewModal, {
                open: saveOpen,
                onClose: ()=>setSaveOpen(false),
                onSave: ex.saveView,
                t: t
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 282,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 146,
        columnNumber: 5
    }, this);
}
const Step = ({ n })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-brand text-white text-[12px] font-extrabold",
        "aria-hidden": "true",
        children: n
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 287,
        columnNumber: 25
    }, ("TURBOPACK compile-time value", void 0));
function PhaseBtn({ on, onClick, disabled, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-pressed": on,
        disabled: disabled,
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('min-h-[38px] px-3.5 rounded-pill text-[13px] font-semibold border disabled:opacity-45 disabled:cursor-not-allowed', on ? 'bg-brand-soft text-brand border-brand' : 'bg-white text-ink-2 border-line'),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 289,
        columnNumber: 10
    }, this);
}
// ───────────────────────── phone (technicien) ─────────────────────────
function Phone({ ex }) {
    const { t, data, site, ctx } = ex;
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [vue, setVue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('vue');
    const open = vue !== 'resultat';
    const [saveOpen, setSaveOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const curves = data?.curves || [];
    const sub = `${site?.name || ''} · ${t(`explorer.kind_${ex.kind}`)} · ${t('explorer.curves', {
        count: curves.length
    })}`;
    const measureLabel = (m)=>`${t(`explorer.measure.${m.id}`)} · ${t(`explorer.group.${m.group}`)}`;
    const all = Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MEASURES"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex items-center justify-between px-4 py-3.5 text-white",
                style: {
                    background: 'linear-gradient(180deg,#15264a,#1b2f5c)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "m-0 text-[20px] font-extrabold flex items-center gap-2",
                        children: [
                            t('explorer.titleShort'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-extrabold tracking-wider bg-white/20 rounded-lg px-1.5 py-0.5",
                                children: t('explorer.beta')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 307,
                                columnNumber: 107
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 307,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-10 h-10 rounded-full bg-[#c89b3c] text-white font-extrabold flex items-center justify-center",
                        "aria-label": ctx.user.name,
                        children: ctx.user.initials
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 308,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 306,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-3.5 pt-3.5 flex flex-col gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setVue(''),
                                className: "flex-1 min-h-[48px] rounded-[16px] glass font-bold text-[15px]",
                                children: [
                                    "⚙ ",
                                    t('explorer.settings')
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 312,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>ex.setView(ex.view === 'chart' ? 'table' : 'chart'),
                                "aria-pressed": ex.view === 'table',
                                className: "min-h-[48px] px-5 rounded-[16px] glass font-bold text-[14px]",
                                children: ex.view === 'chart' ? t('explorer.table') : t('explorer.chart')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 313,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 311,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[12px] text-th",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 315,
                        columnNumber: 9
                    }, this),
                    !curves.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                            icon: "data",
                            title: t('explorer.pickTitle'),
                            children: t('explorer.pickText')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                            lineNumber: 316,
                            columnNumber: 33
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 316,
                        columnNumber: 27
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2.5 overflow-x-auto snap-x -mx-3.5 px-3.5 pb-1",
                                tabIndex: 0,
                                "aria-label": t('explorer.cards'),
                                children: curves.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass p-3.5 min-w-[200px] snap-start flex-none",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-1.5 text-[12px] font-bold",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Swatch, {
                                                        i: i,
                                                        curve: c,
                                                        wide: false
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 321,
                                                        columnNumber: 84
                                                    }, this),
                                                    ex.curveLabel(c)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 321,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[22px] font-extrabold",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                    children: fmtVal(c.stats.last, c.unit, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 322,
                                                    columnNumber: 63
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 322,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[11px] text-muted",
                                                children: c.stats.lastAt ? t('explorer.at', {
                                                    when: c.stats.lastAt
                                                }) : t('explorer.noValue')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 323,
                                                columnNumber: 19
                                            }, this),
                                            c.stats.missingPct > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__["Badge"], {
                                                tone: "yellow",
                                                className: "mt-1 !text-[11px]",
                                                children: t('explorer.missingBadge')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                lineNumber: 324,
                                                columnNumber: 45
                                            }, this) : null
                                        ]
                                    }, c.key, true, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 320,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 318,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                                padded: false,
                                className: "p-2.5",
                                children: ex.view === 'chart' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ExplorerChart"], {
                                    data: data.rows,
                                    curves: curves.map((c)=>({
                                            ...c,
                                            label: ex.curveLabel(c)
                                        })),
                                    missingFromIndex: data.missingFromIndex,
                                    compare: false,
                                    height: 260,
                                    lng: lng,
                                    compact: true,
                                    ariaLabel: t('explorer.chartAria', {
                                        site: site?.name || '',
                                        range: `${data.from} → ${data.to}`
                                    })
                                }, `${data.rows.length}-${curves.map((c)=>c.key).join()}`, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 330,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ResultTable, {
                                    ex: ex,
                                    lng: lng
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 331,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 328,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                                        filename: `explorateur-${ex.siteId}`,
                                        formats: [
                                            'xlsx',
                                            'csv'
                                        ],
                                        entity: t('explorer.title'),
                                        excelHint: t('export.excelHint'),
                                        getCsv: ex.csv
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 334,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        variant: "secondary",
                                        className: "min-h-touch",
                                        onClick: ex.copyLink,
                                        children: t('explorer.copyLink')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 335,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        className: "min-h-touch",
                                        write: true,
                                        onClick: ()=>setSaveOpen(true),
                                        children: t('explorer.saveView')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 336,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                lineNumber: 333,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 317,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 310,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                open: open,
                onClose: ()=>setVue('resultat'),
                className: "relative z-[70]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogBackdrop"], {
                        className: "fixed inset-0 bg-[rgba(13,24,50,.45)]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 343,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-x-0 bottom-0 mx-auto max-w-phone",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogPanel"], {
                            className: "bg-[#f6f8fc] rounded-t-[28px] shadow-pop max-h-[88vh] flex flex-col",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mx-auto mt-2 w-10 h-1 rounded-full bg-[#cfd7e6]",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 346,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between px-[18px] pt-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            as: "h2",
                                            className: "m-0 text-[18px] font-bold",
                                            children: t('explorer.build')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 348,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setVue('resultat'),
                                            "aria-label": t('explorer.close'),
                                            className: "w-11 h-11 rounded-[14px] border border-line bg-white text-[18px]",
                                            children: "×"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 349,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 347,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "px-[18px] py-3 overflow-y-auto flex flex-col gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                            className: "flex flex-col gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "m-0 flex items-center gap-2 text-[15px] font-bold",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                            n: 1
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 353,
                                                            columnNumber: 83
                                                        }, this),
                                                        t('explorer.source')
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 353,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    "aria-label": t('explorer.site'),
                                                    className: "field",
                                                    value: ex.siteId,
                                                    onChange: (e)=>ex.setSiteId(e.target.value),
                                                    children: ex.sites.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: s.id,
                                                            children: [
                                                                s.name,
                                                                " · ",
                                                                s.phase === 'Triphasé' ? t('explorer.triShort') : t('explorer.monoShort')
                                                            ]
                                                        }, s.id, true, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 355,
                                                            columnNumber: 40
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 354,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "m-0 text-[12px] text-th",
                                                    children: t('explorer.onlyAssigned', {
                                                        org: ctx.org?.name || ''
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 357,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 352,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                            className: "flex flex-col gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "m-0 flex items-center gap-2 text-[15px] font-bold",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                            n: 2
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 360,
                                                            columnNumber: 83
                                                        }, this),
                                                        t('explorer.measures'),
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[12px] text-th font-normal",
                                                            children: t('explorer.countOf', {
                                                                n: ex.measureIds.length,
                                                                max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MAX_CURVES"]
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 360,
                                                            columnNumber: 122
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 360,
                                                    columnNumber: 17
                                                }, this),
                                                all.map((m)=>{
                                                    const on = ex.measureIds.includes(m.id);
                                                    const blocked = !on && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$explorer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAdd"])(m.id, ex.measureIds, [
                                                        'total'
                                                    ], ex.siteId);
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('flex items-center gap-3 min-h-[48px] text-[15px]', blocked && 'text-muted'),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "checkbox",
                                                                className: "w-[22px] h-[22px] accent-[#3f65ae]",
                                                                checked: on,
                                                                disabled: blocked,
                                                                onChange: ()=>ex.toggleMeasure(m.id)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 366,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "flex-1",
                                                                children: measureLabel(m)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 367,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[12px] font-bold text-th",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                                    children: m.unit
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                    lineNumber: 367,
                                                                    columnNumber: 120
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                                lineNumber: 367,
                                                                columnNumber: 72
                                                            }, this)
                                                        ]
                                                    }, m.id, true, {
                                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                        lineNumber: 365,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 359,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                            className: "flex flex-col gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "m-0 flex items-center gap-2 text-[15px] font-bold",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Step, {
                                                            n: 3
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 373,
                                                            columnNumber: 83
                                                        }, this),
                                                        t('explorer.period')
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 373,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    role: "group",
                                                    "aria-label": t('explorer.period'),
                                                    className: "flex flex-wrap gap-2",
                                                    children: [
                                                        'hour',
                                                        '24h',
                                                        '7d'
                                                    ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            "aria-pressed": ex.kind === k,
                                                            onClick: ()=>ex.setKind(k),
                                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('min-h-[44px] px-4 rounded-pill border text-[14px] font-semibold', ex.kind === k ? 'bg-brand-soft text-brand border-brand' : 'bg-white border-line'),
                                                            children: t(`explorer.kind_${k}`)
                                                        }, k, false, {
                                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                            lineNumber: 375,
                                                            columnNumber: 53
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                                    lineNumber: 374,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                            lineNumber: 372,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 351,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "px-[18px] pb-5 pt-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setVue('resultat'),
                                        className: "w-full min-h-[52px] rounded-[16px] bg-brand text-white font-bold text-[15px]",
                                        children: t('explorer.showResult')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                        lineNumber: 379,
                                        columnNumber: 50
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                                    lineNumber: 379,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                            lineNumber: 345,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                        lineNumber: 344,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 342,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SaveViewModal, {
                open: saveOpen,
                onClose: ()=>setSaveOpen(false),
                onSave: ex.saveView,
                t: t
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 383,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 305,
        columnNumber: 5
    }, this);
}
function DataExplorer({ role }) {
    const ex = useExplorer(role);
    const { t } = ex;
    const [etat, setEtat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('etat');
    if (etat === 'chargement') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-busy": "true",
        className: "flex flex-col gap-4 p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                className: "h-[120px]",
                label: t('states.loading')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 392,
                columnNumber: 95
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                className: "h-[320px]"
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 392,
                columnNumber: 157
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 392,
        columnNumber: 37
    }, this);
    if (etat === 'erreur') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
            tone: "danger",
            title: t('states.errorTitle'),
            action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                variant: "secondary",
                size: "sm",
                onClick: ()=>setEtat(''),
                children: t('states.retry')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/DataExplorer.jsx",
                lineNumber: 393,
                columnNumber: 115
            }, this),
            children: t('states.errorText')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
            lineNumber: 393,
            columnNumber: 54
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 393,
        columnNumber: 33
    }, this);
    if (etat === 'vide' || !ex.sites.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
            icon: "data",
            title: t('explorer.noSiteTitle'),
            children: t('explorer.noSiteText')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/DataExplorer.jsx",
            lineNumber: 394,
            columnNumber: 57
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 394,
        columnNumber: 51
    }, this);
    return role === 'technicien' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Phone, {
        ex: ex
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 395,
        columnNumber: 34
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Desktop, {
        ex: ex
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/DataExplorer.jsx",
        lineNumber: 395,
        columnNumber: 54
    }, this);
}
}),"[project]/src/screens/energy/EnergyAnalysis.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>EnergyAnalysis
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// « Énergie » of the Admin client, the Exploitant and the Installateur: ONE component, `role` only changes the
// perimeter (sites of the session) and the lead sentence. Analysis order: Action → Filtre → Phase.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-ssr] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-ssr] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-ssr] (ecmascript) <export default as Notice>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.jsx [app-ssr] (ecmascript) <export default as PageHeader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Field.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-ssr] (ecmascript) <export default as Skeleton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/roles.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/charts.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/shared.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/screens/energy/model.js [app-ssr] (ecmascript) <locals>");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const ACTIONS = [
    'bilan',
    'production',
    'consumption',
    'selfConsumption',
    'injection',
    'stegSupplement'
];
const PHASES = [
    'all',
    1,
    2,
    3
];
const STEP_OPTIONS = [
    'day',
    'week'
];
function EnergyAnalysis({ role }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [etat, setEtat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('etat');
    const sites = ctx.perimeter;
    const [action, setAction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('bilan');
    const [siteSel, setSiteSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [periodSel, setPeriodSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodId"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERIOD_OPTIONS"][0]));
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('day');
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const period = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERIOD_OPTIONS"].find((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodId"])(p) === periodSel) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERIOD_OPTIONS"][0];
    const allIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>sites.map((s)=>s.id), [
        sites
    ]);
    const siteIds = siteSel === 'all' ? allIds : [
        siteSel
    ].filter((id)=>allIds.includes(id));
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seriesFor"])({
            siteIds,
            period,
            step,
            phase
        }), [
        siteIds,
        period,
        step,
        phase
    ]);
    const { totals, flaggedDays } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["totalsOf"])(rows), [
        rows
    ]);
    const noData = rows.every((r)=>r.noData || r.missing);
    const perSite = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>siteIds.map((id)=>{
            const dates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rangeDates"])(period.from, period.to);
            const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dailyRows"])([
                id
            ], dates, phase);
            const tot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["totalsOf"])(r);
            const real = r.filter((x)=>!x.noData);
            const na = phase !== 'all' && !allPhasesOf(id).includes(phase);
            const status = na ? 'na' : real.some((x)=>x.missing || x.incomplete) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITE_QUALITY"][id] === 'missing' ? 'missing' : real.some((x)=>x.estimated) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITE_QUALITY"][id] === 'estimated' ? 'estimated' : 'complete';
            return {
                id,
                name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["siteName"])(id),
                ...tot.totals,
                status
            };
        }), [
        siteIds,
        period,
        phase
    ]);
    const roleBase = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ROLES"][role].base;
    const unitKwh = 'kWh';
    const metricLabel = (m)=>t(`series.${m}`);
    const periodTexts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["periodText"])(t, period);
    const kpis = [
        {
            key: 'production',
            sub: flaggedDays ? t('kpi.incomplete', {
                count: flaggedDays
            }) : t('kpi.complete')
        },
        {
            key: 'consumption',
            sub: t('kpi.sites', {
                count: siteIds.length
            })
        },
        {
            key: 'selfConsumption',
            sub: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(totals.selfConsumption, totals.production) === null ? '' : t('kpi.ofProduction', {
                pct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(totals.selfConsumption, totals.production), 0, lng)
            })
        },
        {
            key: 'injection',
            sub: t('kpi.toGrid')
        },
        {
            key: 'stegSupplement',
            sub: t('kpi.fromGrid')
        }
    ];
    const stepLabel = t(`chart.by_${step}`);
    const title = action === 'bilan' ? t('chart.titleBilan', {
        by: stepLabel
    }) : t('chart.titleSingle', {
        metric: metricLabel(action),
        by: stepLabel
    });
    const aria = `${title}${t('chart.ariaRange', {
        from: rows[0]?.label ?? '',
        to: rows[rows.length - 1]?.label ?? ''
    })}`;
    const notes = step === 'day' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["incompleteNotes"])(t, rows, siteIds) : [];
    const csv = ()=>({
            columns: [
                {
                    label: t('table.site'),
                    key: 'site'
                },
                {
                    label: t('csv.period'),
                    key: 'label'
                },
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].map((m)=>({
                        label: `${metricLabel(m)} (kWh)`,
                        key: m
                    })),
                {
                    label: t('csv.status'),
                    key: 'status'
                }
            ],
            rows: siteIds.flatMap((id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seriesFor"])({
                    siteIds: [
                        id
                    ],
                    period,
                    step,
                    phase
                }).map((r)=>({
                        site: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["siteName"])(id),
                        label: r.label,
                        ...Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].map((m)=>[
                                m,
                                r.missing ? null : r[m] === null ? null : Math.round(r[m] * 10) / 10
                            ])),
                        status: r.missing ? t('csv.missing') : r.incomplete ? t('csv.incomplete') : r.estimated ? t('csv.estimated') : t('csv.complete')
                    })))
        });
    const lead = role === 'installateur' ? t('lead.installateur', {
        org: ctx.org?.name || ''
    }) : t(`lead.${role}`, {
        count: allIds.length
    });
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                accessorKey: 'name',
                header: t('table.site'),
                cell: ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `${roleBase}/sites/${row.original.id}`,
                        className: "font-semibold underline text-brand",
                        children: row.original.name
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                        lineNumber: 82,
                        columnNumber: 72
                    }, this)
            },
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].map((m)=>({
                    accessorKey: m,
                    header: metricLabel(m),
                    cell: ({ getValue })=>{
                        const v = getValue();
                        return v === null || v === undefined ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, 0, lng),
                                " ",
                                unitKwh
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 83,
                            columnNumber: 164
                        }, this);
                    }
                })),
            {
                accessorKey: 'status',
                header: t('table.data'),
                cell: ({ getValue })=>{
                    const s = getValue();
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                        status: s === 'complete' ? 'ok' : s === 'na' ? 'offline' : 'estimated',
                        children: t(`status.${s}`)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                        lineNumber: 84,
                        columnNumber: 110
                    }, this);
                }
            }
        ], [
        t,
        lng,
        roleBase
    ]);
    const body = ()=>{
        if (etat === 'chargement') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-5",
                "aria-busy": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                        className: "h-[210px]",
                        label: t('states.loading')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                        lineNumber: 90,
                        columnNumber: 68
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                        className: "h-[110px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                        lineNumber: 90,
                        columnNumber: 130
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                        className: "h-[420px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                        lineNumber: 90,
                        columnNumber: 164
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                lineNumber: 90,
                columnNumber: 14
            }, this);
        }
        if (etat === 'erreur') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
                tone: "danger",
                title: t('states.errorTitle'),
                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    size: "sm",
                    onClick: ()=>setEtat(''),
                    children: t('states.retry')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                    lineNumber: 93,
                    columnNumber: 75
                }, this),
                children: t('states.errorText')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                lineNumber: 93,
                columnNumber: 14
            }, this);
        }
        if (etat === 'vide' || !sites.length) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                    icon: "zap",
                    title: t('states.emptyTitle'),
                    children: t('states.emptyText')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                    lineNumber: 96,
                    columnNumber: 20
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                lineNumber: 96,
                columnNumber: 14
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                    className: "flex flex-col gap-3.5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-3.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepTitle"], {
                                n: 1,
                                children: t('analysis.step1')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "group",
                                "aria-label": t('analysis.step1'),
                                className: "flex flex-wrap gap-2",
                                children: ACTIONS.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChipButton"], {
                                        pressed: action === a,
                                        onClick: ()=>setAction(a),
                                        children: a === 'bilan' ? t('series.bilan') : metricLabel(a)
                                    }, a, false, {
                                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                        lineNumber: 104,
                                        columnNumber: 35
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 103,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepTitle"], {
                                n: 2,
                                children: t('analysis.step2')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectField"], {
                                        write: false,
                                        label: t('analysis.sites'),
                                        className: "flex-1 basis-[200px] min-w-0",
                                        value: siteSel,
                                        onChange: (e)=>setSiteSel(e.target.value),
                                        options: [
                                            {
                                                value: 'all',
                                                label: t('analysis.allSites', {
                                                    count: allIds.length
                                                })
                                            },
                                            ...sites.map((s)=>({
                                                    value: s.id,
                                                    label: s.name
                                                }))
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectField"], {
                                        write: false,
                                        label: t('analysis.period'),
                                        className: "flex-1 basis-[200px] min-w-0",
                                        value: periodSel,
                                        onChange: (e)=>setPeriodSel(e.target.value),
                                        options: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERIOD_OPTIONS"].map((p)=>({
                                                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodId"])(p),
                                                label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["periodText"])(t, p)
                                            }))
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectField"], {
                                        write: false,
                                        label: t('analysis.timeStep'),
                                        className: "flex-1 basis-[200px] min-w-0",
                                        value: step,
                                        onChange: (e)=>setStep(e.target.value),
                                        options: STEP_OPTIONS.map((s)=>({
                                                value: s,
                                                label: t(`analysis.step_${s}`)
                                            }))
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                        lineNumber: 112,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepTitle"], {
                                n: 3,
                                children: t('analysis.step3')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "group",
                                "aria-label": t('analysis.step3'),
                                className: "flex flex-wrap gap-2",
                                children: PHASES.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChipButton"], {
                                        pressed: phase === p,
                                        onClick: ()=>setPhase(p),
                                        children: p === 'all' ? t('analysis.allPhases') : t('analysis.phase', {
                                            n: p
                                        })
                                    }, p, false, {
                                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                        lineNumber: 117,
                                        columnNumber: 34
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 116,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-3.5",
                    style: {
                        gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))'
                    },
                    children: kpis.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiTile"], {
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"][k.key],
                            label: metricLabel(k.key),
                            value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(totals[k.key], 0, lng),
                            unit: totals[k.key] === null ? '' : unitKwh,
                            sub: k.sub
                        }, k.key, false, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 123,
                            columnNumber: 28
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                            title: title,
                            action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SeriesLegend"], {
                                items: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["balanceLegend"])(t)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 127,
                                columnNumber: 45
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this),
                        noData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                            icon: "data",
                            title: t('states.noMeasureTitle'),
                            children: phase !== 'all' ? t('states.noMeasurePhase') : t('states.noMeasureText')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 129,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BalanceChart"], {
                            rows: rows,
                            mode: action,
                            height: 380,
                            ariaLabel: aria,
                            lng: lng
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 131,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "m-0 mt-2 text-[12px] leading-[18px] text-muted",
                            children: [
                                t('chart.legendNote'),
                                notes.length ? ` ${notes.join(' ')}` : '',
                                notes.length ? ` ${t('chart.dayIncomplete')}` : ''
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                            title: t('table.title'),
                            level: 2,
                            action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                                filename: `energie-${role}-${period.from}`,
                                formats: [
                                    'xlsx',
                                    'csv'
                                ],
                                entity: t('table.title'),
                                excelHint: t('export.excelHint'),
                                getCsv: csv
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 140,
                                columnNumber: 21
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-3",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                                columns: columns,
                                data: perSite,
                                getRowId: (r)=>r.id,
                                pageSize: 10,
                                caption: t('table.title'),
                                empty: t('states.emptyTitle')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                                lineNumber: 142,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
            lineNumber: 99,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__["PageHeader"], {
                title: t('analysis.title'),
                sub: lead
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            ctx.readOnly && role === 'installateur' ? null : null,
            body()
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/EnergyAnalysis.jsx",
        lineNumber: 150,
        columnNumber: 5
    }, this);
}
function allPhasesOf(id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isTri"])(id) ? [
        1,
        2,
        3
    ] : [
        1
    ];
}
}),"[project]/src/screens/energy/SuperAdminEnergy.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Hatch",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Hatch"],
    "Link",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    "default",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$SuperAdminEnergy$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$SuperAdminEnergy$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/screens/energy/SuperAdminEnergy.jsx [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/shared.jsx [app-ssr] (ecmascript)");
}),"[project]/src/screens/energy/SuperAdminEnergy.jsx [app-ssr] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SuperAdminEnergy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// « Analyse énergétique » of the Super Admin (platform-wide balance): Action → périmètre / période → Phase.
// Same rules as the other roles: a missing day is hatched and left out of the totals (and the page says so).
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/menu/menu.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-ssr] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-ssr] (ecmascript) <export default as Notice>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.jsx [app-ssr] (ecmascript) <export default as PageHeader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Tabs.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-ssr] (ecmascript) <export default as Skeleton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/charts.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/shared.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/screens/energy/model.js [app-ssr] (ecmascript) <locals>");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const ACTIONS = [
    {
        id: 'production',
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].production
    },
    {
        id: 'consumption',
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].consumption
    },
    {
        id: 'selfConsumption',
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].selfConsumption
    },
    {
        id: 'injection',
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].injection
    },
    {
        id: 'stegSupplement',
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].stegSupplement
    },
    {
        id: 'bilan',
        color: '#15264a'
    },
    {
        id: 'bill',
        color: '#5b6880',
        phase: 'P2'
    },
    {
        id: 'quality',
        color: '#5b6880'
    }
];
const KINDS = [
    'day',
    'week',
    'month',
    'year',
    'custom'
];
const EQUIPMENT = [
    'all',
    'inverter',
    'meter'
];
const EQ_METRICS = {
    all: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"],
    inverter: [
        'production'
    ],
    meter: [
        'consumption',
        'injection',
        'stegSupplement'
    ]
};
/** « Organisation  Cap Bon Énergie ▾ » — label above the value, Headless UI menu (keyboard + focus handled) */ function Picker({ label, value, options, onChange, disabled }) {
    const cur = options.find((o)=>o.value === value);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Menu"], {
        as: "div",
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MenuButton"], {
                disabled: disabled,
                className: "min-h-[52px] min-w-[170px] px-3.5 py-1.5 text-start rounded-field border border-line bg-white/80 cursor-pointer hover:bg-white aria-expanded:border-brand disabled:opacity-50 disabled:cursor-not-allowed",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block text-[11px] text-muted leading-4",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block text-[14px] font-semibold leading-5",
                        children: [
                            cur?.label ?? '—',
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "text-[11px]",
                                children: "▾"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 34,
                                columnNumber: 89
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MenuItems"], {
                anchor: {
                    to: 'bottom start',
                    gap: 6,
                    padding: 8
                },
                className: "menu-panel z-[60] min-w-[220px] focus:outline-none",
                children: options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MenuItem"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onChange(o.value),
                            "aria-current": o.value === value ? 'true' : undefined,
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('menu-item justify-between', o.value === value && 'bg-brand-soft'),
                            children: [
                                o.label,
                                o.value === value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    children: "✓"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 40,
                                    columnNumber: 45
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 39,
                            columnNumber: 13
                        }, this)
                    }, o.value, false, {
                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
function SuperAdminEnergy() {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [etat, setEtat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('etat');
    const [action, setAction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('bilan');
    const [orgId, setOrgId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('cap-bon-energie');
    const [client, setClient] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('Famille Gharbi');
    const [siteId, setSiteId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('villa-hammamet');
    const [equipment, setEquipment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["DEFAULT_WEEK"]);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [hidden, setHidden] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>new Set());
    const [custom, setCustom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        from: '2026-12-01',
        to: '2026-12-06'
    });
    const orgSites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITES"].filter((s)=>s.orgId === orgId), [
        orgId
    ]);
    const clients = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            ...new Set(orgSites.map((s)=>s.client))
        ], [
        orgSites
    ]);
    const clientSites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>orgSites.filter((s)=>client === 'all' || s.client === client), [
        orgSites,
        client
    ]);
    const siteIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>siteId === 'all' ? clientSites.map((s)=>s.id) : [
            siteId
        ].filter((id)=>clientSites.some((s)=>s.id === id)), [
        siteId,
        clientSites
    ]);
    const step = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["stepOfPeriod"])(period.kind);
    const changeOrg = (id)=>{
        setOrgId(id);
        const list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITES"].filter((s)=>s.orgId === id);
        setClient(list[0]?.client || 'all');
        setSiteId(list[0]?.id || 'all');
    };
    const changeClient = (c)=>{
        setClient(c);
        const list = orgSites.filter((s)=>c === 'all' || s.client === c);
        setSiteId(list.length === 1 ? list[0].id : 'all');
    };
    const reset = ()=>{
        setPeriod(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["DEFAULT_WEEK"]);
        setPhase('all');
        setHidden(new Set());
        setAction('bilan');
        setEquipment('all');
        setOrgId('cap-bon-energie');
        setClient('Famille Gharbi');
        setSiteId('villa-hammamet');
    };
    const pickKind = (k)=>{
        if (k === 'custom') {
            setPeriod({
                kind: 'custom',
                ...custom
            });
            return;
        }
        setPeriod((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["periodContaining"])(k, period.to > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] : period.to === '2026-12-06' && k === 'day' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] : period.to));
    };
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seriesFor"])({
            siteIds,
            period,
            step,
            phase,
            profile: 'sa'
        });
        return base.map((r)=>equipment === 'all' ? r : {
                ...r,
                ...Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].filter((m)=>!EQ_METRICS[equipment].includes(m)).map((m)=>[
                        m,
                        null
                    ]))
            });
    }, [
        siteIds,
        period,
        step,
        phase,
        equipment
    ]);
    const qRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["qualityFor"])({
            siteIds,
            period,
            step,
            phase
        }), [
        siteIds,
        period,
        step,
        phase
    ]);
    const { totals, flaggedDays } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["totalsOf"])(rows), [
        rows
    ]);
    const dl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deltas"])({
            siteIds,
            period,
            phase,
            profile: 'sa'
        }), [
        siteIds,
        period,
        phase
    ]);
    const flagged = rows.filter((r)=>r.missing || r.incomplete).length;
    const realRows = rows.filter((r)=>!r.noData).length;
    const chartRows = action === 'quality' ? qRows : rows;
    const noMeasure = rows.every((r)=>r.noData || r.missing);
    const siteOne = siteIds.length === 1 ? siteIds[0] : null;
    const toggle = (k)=>setHidden((h)=>{
            const n = new Set(h);
            if (n.has(k)) n.delete(k);
            else n.add(k);
            return n;
        });
    const unit = action === 'quality' ? '%' : 'kWh';
    const periodName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["periodText"])(t, period, true);
    const prevKey = period.kind === 'custom' ? 'period' : period.kind;
    const csv = ()=>({
            columns: [
                {
                    label: t('table.site'),
                    key: 'site'
                },
                {
                    label: t('csv.period'),
                    key: 'label'
                },
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].map((m)=>({
                        label: `${t(`series.${m}`)} (kWh)`,
                        key: m
                    })),
                {
                    label: t('csv.status'),
                    key: 'status'
                }
            ],
            rows: siteIds.flatMap((id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seriesFor"])({
                    siteIds: [
                        id
                    ],
                    period,
                    step,
                    phase,
                    profile: 'sa'
                }).map((r)=>({
                        site: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["siteName"])(id),
                        label: r.label,
                        ...Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].map((m)=>[
                                m,
                                r.missing || r[m] === null ? null : Math.round(r[m] * 10) / 10
                            ])),
                        status: r.missing ? t('csv.missing') : r.incomplete ? t('csv.incomplete') : t('csv.complete')
                    })))
        });
    const delta = (m)=>{
        const v = dl[m];
        if (v === null || v === undefined) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[12px] text-muted",
            children: t('sa.noDelta')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
            lineNumber: 113,
            columnNumber: 47
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[12px] text-muted",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: [
                        v >= 0 ? '▲' : '▼',
                        " ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(Math.abs(v) * 100, 1, lng),
                        " %"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 114,
                    columnNumber: 53
                }, this),
                " ",
                t(`sa.vs_${prevKey}`),
                flaggedDays ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    title: t('sa.partialCompare'),
                    "aria-label": t('sa.partialCompare'),
                    children: " ⚠"
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 114,
                    columnNumber: 161
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
            lineNumber: 114,
            columnNumber: 12
        }, this);
    };
    const prod = totals.production;
    const selfC = totals.selfConsumption;
    const cons = totals.consumption;
    const kpi = [
        {
            key: 'production',
            label: t('series.production'),
            extra: null
        },
        {
            key: 'selfConsumption',
            label: t('series.selfConsumption'),
            extra: t('sa.selfRate', {
                pct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(selfC, prod), 1, lng)
            })
        },
        {
            key: 'injection',
            label: t('sa.injectionGrid'),
            extra: null
        },
        {
            key: 'stegSupplement',
            label: t('series.stegSupplement'),
            extra: t('sa.coverRate', {
                pct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["rate"])(selfC, cons), 1, lng)
            })
        }
    ];
    const legendItems = action === 'bilan' ? [
        {
            key: 'selfConsumption',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].selfConsumption,
            label: t('series.selfConsumption'),
            onClick: ()=>toggle('selfConsumption'),
            off: hidden.has('selfConsumption')
        },
        {
            key: 'injection',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].injection,
            label: t('series.injection'),
            onClick: ()=>toggle('injection'),
            off: hidden.has('injection')
        },
        {
            key: 'stegSupplement',
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"].stegSupplement,
            label: t('series.stegSupplement'),
            onClick: ()=>toggle('stegSupplement'),
            off: hidden.has('stegSupplement')
        }
    ] : [
        {
            key: action,
            color: action === 'quality' ? '#3f65ae' : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"][action],
            label: t(`series.${action}`)
        }
    ];
    legendItems.push({
        key: 'missing',
        hatch: true,
        label: t('chart.missingShort')
    });
    const missingBadge = flagged ? t(`sa.missingBadge_${step}`, {
        count: flagged,
        total: realRows
    }) : null;
    const notes = step === 'day' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["incompleteNotes"])(t, rows, siteIds) : [];
    const analysis = ()=>{
        if (etat === 'chargement') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-busy": "true",
            className: "flex flex-col gap-5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                    className: "h-[200px]",
                    label: t('states.loading')
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 137,
                    columnNumber: 93
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
                    className: "h-[420px]"
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 137,
                    columnNumber: 155
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
            lineNumber: 137,
            columnNumber: 39
        }, this);
        if (etat === 'erreur') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
            tone: "danger",
            title: t('states.errorTitle'),
            action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                variant: "secondary",
                size: "sm",
                onClick: ()=>setEtat(''),
                children: t('states.retry')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 138,
                columnNumber: 96
            }, this),
            children: t('states.errorText')
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
            lineNumber: 138,
            columnNumber: 35
        }, this);
        if (etat === 'vide' || !siteIds.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                icon: "zap",
                title: t('sa.noSiteTitle'),
                children: t('sa.noSiteText')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 139,
                columnNumber: 58
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
            lineNumber: 139,
            columnNumber: 52
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2 mb-3.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                n: 3
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 143,
                                columnNumber: 69
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "m-0 text-[15px] font-bold flex items-baseline gap-2",
                                children: [
                                    t('analysis.step3'),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[12px] font-normal text-muted",
                                        children: siteOne ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isTri"])(siteOne) ? t('sa.tri') : t('sa.mono') : t('sa.manySites')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 143,
                                columnNumber: 88
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "group",
                                "aria-label": t('analysis.step3'),
                                className: "flex flex-wrap gap-2 ms-1",
                                children: [
                                    'all',
                                    1,
                                    2,
                                    3
                                ].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PhaseChip, {
                                        on: phase === p,
                                        onClick: ()=>setPhase(p),
                                        disabled: p !== 'all' && siteOne !== null && !((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isTri"])(siteOne) ? [
                                            1,
                                            2,
                                            3
                                        ] : [
                                            1
                                        ]).includes(p),
                                        children: p === 'all' ? t('sa.total') : t('analysis.phase', {
                                            n: p
                                        })
                                    }, p, false, {
                                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                        lineNumber: 146,
                                        columnNumber: 44
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                        lineNumber: 143,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                    variant: "secondary",
                                    onClick: ()=>setPeriod((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["stepPeriod"])(period, -1)),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "rtl-flip",
                                            children: "‹"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                            lineNumber: 152,
                                            columnNumber: 91
                                        }, this),
                                        " ",
                                        t('sa.prevPeriod')
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 152,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: "text-[16px]",
                                    children: periodName
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 153,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                    variant: "secondary",
                                    disabled: !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canGoNext"])(period),
                                    onClick: ()=>setPeriod((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$model$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["stepPeriod"])(period, 1)),
                                    children: [
                                        t('sa.nextPeriod'),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "rtl-flip",
                                            children: "›"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                            lineNumber: 154,
                                            columnNumber: 141
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this),
                                missingBadge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ms-auto inline-flex items-center rounded-pill bg-warn-soft text-warn-ink px-3 py-1 text-[12px] font-bold",
                                    children: missingBadge
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 155,
                                    columnNumber: 29
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this),
                        action === 'bill' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
                                tone: "info",
                                title: t('sa.billTitle'),
                                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                    variant: "secondary",
                                    size: "sm",
                                    href: "/v2/super-admin/factures",
                                    children: t('sa.billOpen')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 158,
                                    columnNumber: 89
                                }, this),
                                children: t('sa.billText')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 158,
                                columnNumber: 35
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 158,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SeriesLegend"], {
                                    items: legendItems,
                                    className: "mt-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 161,
                                    columnNumber: 15
                                }, this),
                                noMeasure && action !== 'quality' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                                    icon: "data",
                                    title: t('states.noMeasureTitle'),
                                    children: phase !== 'all' ? t('states.noMeasurePhase') : t('states.noMeasureText')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 162,
                                    columnNumber: 52
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BalanceChart"], {
                                        rows: chartRows,
                                        mode: action === 'bilan' || action === 'quality' ? action : action,
                                        hidden: hidden,
                                        height: 320,
                                        unit: unit,
                                        lightRight: false,
                                        lng: lng,
                                        ariaLabel: t('sa.chartAria', {
                                            range: periodName
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                        lineNumber: 164,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 163,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "m-0 mt-2 text-[12px] text-muted",
                                    children: [
                                        t('sa.chartNote'),
                                        notes.length ? ` ${notes.join(' ')}` : ''
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 168,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 160,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-3.5",
                    style: {
                        gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))'
                    },
                    children: kpi.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "glass p-[18px] flex flex-col gap-1",
                            style: {
                                borderTop: `4px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"][k.key]}`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[13px] text-ink-2",
                                    children: k.label
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 175,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[30px] leading-9 font-extrabold",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(totals[k.key], 1, lng),
                                            totals[k.key] === null ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[14px] font-medium text-muted",
                                                children: " kWh"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                                lineNumber: 176,
                                                columnNumber: 135
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                        lineNumber: 176,
                                        columnNumber: 69
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 176,
                                    columnNumber: 15
                                }, this),
                                delta(k.key),
                                k.extra ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: "text-[13px]",
                                    children: k.extra
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 178,
                                    columnNumber: 26
                                }, this) : null
                            ]
                        }, k.key, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 174,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 172,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                    padded: false,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        className: "group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                className: "cursor-pointer min-h-touch px-6 py-3.5 text-[14px] font-bold flex items-center",
                                children: t('sa.howTitle')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "m-0 px-6 pb-4 text-[13px] leading-5 text-ink-2",
                                children: t('sa.howText')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                lineNumber: 185,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                        lineNumber: 183,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 182,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
            lineNumber: 141,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__["PageHeader"], {
                title: t('sa.title'),
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                    filename: `energie-plateforme-${period.from}`,
                    formats: [
                        'xlsx',
                        'csv',
                        'pdf'
                    ],
                    entity: t('sa.title'),
                    excelHint: t('export.excelHint'),
                    pdfHint: t('export.pdfHint'),
                    getCsv: csv
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 194,
                    columnNumber: 50
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "m-0 flex items-center gap-2.5 text-[15px] font-bold",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                    n: 1
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 197,
                                    columnNumber: 79
                                }, this),
                                t('sa.step1')
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            role: "group",
                            "aria-label": t('sa.step1'),
                            className: "flex flex-wrap gap-2",
                            children: ACTIONS.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChipButton"], {
                                    dot: a.color,
                                    pressed: action === a.id,
                                    onClick: ()=>setAction(a.id),
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('h-11 text-[14px] font-semibold rounded-field', action === a.id ? '!bg-white !text-brand !border-brand border-2' : ''),
                                    children: [
                                        t(`series.${a.id}`),
                                        a.phase ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[10px] text-muted font-semibold",
                                            children: a.phase
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                            lineNumber: 202,
                                            columnNumber: 49
                                        }, this) : null
                                    ]
                                }, a.id, true, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 196,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "m-0 flex items-center gap-2.5 text-[15px] font-bold",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$shared$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StepBadge"], {
                                    n: 2
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 210,
                                    columnNumber: 79
                                }, this),
                                t('sa.step2')
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 210,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Picker, {
                                    label: t('sa.org'),
                                    value: orgId,
                                    onChange: changeOrg,
                                    options: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ORGS"].map((o)=>({
                                            value: o.id,
                                            label: o.name
                                        }))
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 212,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Picker, {
                                    label: t('sa.client'),
                                    value: client,
                                    onChange: changeClient,
                                    disabled: !clients.length,
                                    options: [
                                        ...clients.map((c)=>({
                                                value: c,
                                                label: c
                                            })),
                                        {
                                            value: 'all',
                                            label: t('sa.allClients')
                                        }
                                    ]
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 213,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Picker, {
                                    label: t('sa.site'),
                                    value: siteId,
                                    onChange: setSiteId,
                                    disabled: !clientSites.length,
                                    options: [
                                        ...clientSites.map((s)=>({
                                                value: s.id,
                                                label: `${s.name} · ${s.kwc} kWc`
                                            })),
                                        {
                                            value: 'all',
                                            label: t('sa.allSites')
                                        }
                                    ]
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 214,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Picker, {
                                    label: t('sa.equipment'),
                                    value: equipment,
                                    onChange: setEquipment,
                                    options: EQUIPMENT.map((e)=>({
                                            value: e,
                                            label: t(`sa.eq_${e}`)
                                        }))
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 215,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Segmented"], {
                                    label: t('sa.periodKind'),
                                    value: period.kind,
                                    onChange: pickKind,
                                    options: KINDS.map((k)=>({
                                            value: k,
                                            label: t(`sa.kind_${k}`)
                                        }))
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 218,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: reset,
                                    className: "min-h-touch px-2 text-[13px] font-semibold underline text-brand",
                                    children: t('sa.reset')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 219,
                                    columnNumber: 13
                                }, this),
                                period.kind === 'custom' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-end gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex flex-col text-[12px] font-semibold gap-1",
                                            children: [
                                                t('sa.from'),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "date",
                                                    className: "field !h-11 !w-[160px]",
                                                    value: custom.from,
                                                    max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"],
                                                    onChange: (e)=>{
                                                        const c = {
                                                            ...custom,
                                                            from: e.target.value
                                                        };
                                                        setCustom(c);
                                                        if (c.from && c.to && c.from <= c.to) setPeriod({
                                                            kind: 'custom',
                                                            ...c
                                                        });
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                                    lineNumber: 222,
                                                    columnNumber: 96
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                            lineNumber: 222,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex flex-col text-[12px] font-semibold gap-1",
                                            children: [
                                                t('sa.to'),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "date",
                                                    className: "field !h-11 !w-[160px]",
                                                    value: custom.to,
                                                    max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"],
                                                    min: custom.from,
                                                    onChange: (e)=>{
                                                        const c = {
                                                            ...custom,
                                                            to: e.target.value
                                                        };
                                                        setCustom(c);
                                                        if (c.from && c.to && c.from <= c.to) setPeriod({
                                                            kind: 'custom',
                                                            ...c
                                                        });
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                                    lineNumber: 223,
                                                    columnNumber: 94
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                            lineNumber: 223,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                                    lineNumber: 221,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                    lineNumber: 209,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            analysis()
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
function PhaseChip({ on, onClick, disabled, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-pressed": on,
        disabled: disabled,
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('min-h-[36px] px-4 rounded-pill text-[13px] font-semibold border disabled:opacity-45 disabled:cursor-not-allowed', on ? 'bg-brand-soft text-brand border-brand border-2' : 'bg-white text-ink border-line hover:bg-[#f6f8fc]'),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/SuperAdminEnergy.jsx",
        lineNumber: 236,
        columnNumber: 5
    }, this);
}
;
}),"[project]/src/screens/energy/charts.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BalanceChart",
    ()=>BalanceChart,
    "COLORS",
    ()=>COLORS,
    "ExplorerChart",
    ()=>ExplorerChart,
    "curveColor",
    ()=>curveColor,
    "curveDash",
    ()=>curveDash
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Energy charts (recharts). « Missing data is NEVER zero »:
//   • a missing value is null → no bar / the line breaks (connectNulls = false)
//   • a day with no measure (or an incomplete one) is hatched, never drawn as 0
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Bar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Brush$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Brush.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/ComposedChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Line.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$ReferenceArea$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/ReferenceArea.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/energy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const COLORS = {
    production: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].production.color,
    consumption: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].consommation.color,
    selfConsumption: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].autoconsommation.color,
    injection: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].injection.color,
    stegSupplement: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].complementSteg.color
};
const AUTO_LIGHT = '#7fbaa8'; // autoconsommation seen from the consumption bar (lighter green, as in the design)
function HatchDefs({ id }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
            id: id,
            width: "8",
            height: "8",
            patternUnits: "userSpaceOnUse",
            patternTransform: "rotate(45)",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    width: "8",
                    height: "8",
                    fill: "rgba(255,255,255,.55)"
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/charts.jsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    width: "3.5",
                    height: "8",
                    fill: "#c9d1e0"
                }, void 0, false, {
                    fileName: "[project]/src/screens/energy/charts.jsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/energy/charts.jsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/charts.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
function BarTooltip({ active, payload, mode, unit, t, lng }) {
    if (!active || !payload?.length) return null;
    const row = payload[0].payload;
    const f = (v)=>v === null || v === undefined ? t('chart.missingShort') : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, unit === '%' ? 0 : 1, lng)} ${unit}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white/95 border border-line rounded-xl shadow-pop px-3 py-2 text-[12px] leading-5 text-ink",
        dir: "auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                className: "block",
                children: row.label
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            row.missing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: t('chart.missingDay')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 38,
                columnNumber: 22
            }, this) : mode === 'bilan' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    color: COLORS.production
                                },
                                children: "●"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/charts.jsx",
                                lineNumber: 40,
                                columnNumber: 35
                            }, this),
                            " ",
                            t('series.production'),
                            " · ",
                            f(row.production)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    color: COLORS.consumption
                                },
                                children: "●"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/charts.jsx",
                                lineNumber: 41,
                                columnNumber: 35
                            }, this),
                            " ",
                            t('series.consumption'),
                            " · ",
                            f(row.consumption)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    color: COLORS.selfConsumption
                                },
                                children: "●"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/charts.jsx",
                                lineNumber: 42,
                                columnNumber: 35
                            }, this),
                            " ",
                            t('series.selfConsumption'),
                            " · ",
                            f(row.selfConsumption)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    color: COLORS.injection
                                },
                                children: "●"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/charts.jsx",
                                lineNumber: 43,
                                columnNumber: 35
                            }, this),
                            " ",
                            t('series.injection'),
                            " · ",
                            f(row.injection)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    color: COLORS.stegSupplement
                                },
                                children: "●"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/energy/charts.jsx",
                                lineNumber: 44,
                                columnNumber: 35
                            }, this),
                            " ",
                            t('series.stegSupplement'),
                            " · ",
                            f(row.stegSupplement)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 39,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    t(`series.${mode === 'quality' ? 'quality' : mode}`),
                    " · ",
                    f(mode === 'quality' ? row.quality : row[mode])
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 46,
                columnNumber: 11
            }, this),
            row.incomplete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "block font-semibold text-warn-ink",
                children: t('chart.incomplete')
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 47,
                columnNumber: 25
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/charts.jsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
function BalanceChart({ rows, mode, hidden = new Set(), height = 340, ariaLabel, unit = 'kWh', lightRight = true, lng = 'fr' }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    const hatchId = `h${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])().replace(/[^a-z0-9]/gi, '')}`;
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>rows.map((r)=>{
            const o = {
                ...r
            };
            if (mode === 'bilan') {
                const hide = (k)=>hidden.has(k) ? null : r[k] ?? null;
                o.pa = hide('selfConsumption');
                o.pi = hide('injection');
                o.ca = hide('selfConsumption');
                o.cs = hide('stegSupplement');
            } else o.single = mode === 'quality' ? r.quality : r[mode] ?? null;
            return o;
        }), [
        rows,
        mode,
        hidden
    ]);
    const flagged = rows.filter((r)=>r.missing || r.incomplete);
    const dense = rows.length > 14;
    const color = mode === 'quality' ? '#3f65ae' : COLORS[mode];
    const cells = (key, fill)=>data.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                fill: fill,
                fillOpacity: r.incomplete ? 0.4 : 1
            }, `${key}${i}`, false, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 72,
                columnNumber: 51
            }, this));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "img",
        "aria-label": ariaLabel,
        dir: "ltr",
        style: {
            width: '100%',
            height,
            minWidth: 0
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
            width: "100%",
            height: "100%",
            initialDimension: {
                width: 800,
                height
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ComposedChart"], {
                data: data,
                margin: {
                    top: 26,
                    right: 8,
                    bottom: 0,
                    left: 0
                },
                barGap: 3,
                barCategoryGap: dense ? '12%' : '24%',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HatchDefs, {
                        id: hatchId
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 77,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                        stroke: "rgba(24,35,59,.08)",
                        vertical: false
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                        dataKey: "label",
                        tick: {
                            fontSize: dense ? 10 : 13,
                            fill: '#3a4660'
                        },
                        tickLine: false,
                        axisLine: false,
                        interval: dense ? Math.ceil(rows.length / 12) - 1 : 0
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                        tick: {
                            fontSize: 12,
                            fill: '#5f6d88'
                        },
                        tickLine: false,
                        axisLine: false,
                        width: 44,
                        domain: mode === 'quality' ? [
                            0,
                            100
                        ] : [
                            0,
                            'auto'
                        ],
                        allowDecimals: false,
                        label: {
                            value: unit,
                            position: 'top',
                            offset: 12,
                            fill: '#5f6d88',
                            fontSize: 12,
                            dx: 8
                        },
                        tickFormatter: (v)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, 0, lng)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                        cursor: {
                            fill: 'rgba(63,101,174,.06)'
                        },
                        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BarTooltip, {
                            mode: mode,
                            unit: unit,
                            t: t,
                            lng: lng
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 82,
                            columnNumber: 71
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this),
                    mode === 'bilan' ? [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                            dataKey: "pa",
                            stackId: "p",
                            fill: COLORS.selfConsumption,
                            isAnimationActive: false,
                            maxBarSize: 46,
                            children: cells('pa', COLORS.selfConsumption)
                        }, "pa", false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 84,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                            dataKey: "pi",
                            stackId: "p",
                            fill: COLORS.injection,
                            isAnimationActive: false,
                            maxBarSize: 46,
                            radius: [
                                4,
                                4,
                                0,
                                0
                            ],
                            children: cells('pi', COLORS.injection)
                        }, "pi", false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 85,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                            dataKey: "ca",
                            stackId: "c",
                            fill: COLORS.selfConsumption,
                            isAnimationActive: false,
                            maxBarSize: 46,
                            children: cells('ca', lightRight ? AUTO_LIGHT : COLORS.selfConsumption)
                        }, "ca", false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 86,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                            dataKey: "cs",
                            stackId: "c",
                            fill: COLORS.stegSupplement,
                            isAnimationActive: false,
                            maxBarSize: 46,
                            radius: [
                                4,
                                4,
                                0,
                                0
                            ],
                            children: cells('cs', COLORS.stegSupplement)
                        }, "cs", false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 87,
                            columnNumber: 13
                        }, this)
                    ] : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                        dataKey: "single",
                        fill: color,
                        isAnimationActive: false,
                        maxBarSize: 64,
                        radius: [
                            4,
                            4,
                            0,
                            0
                        ],
                        children: cells('s', color)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 89,
                        columnNumber: 13
                    }, this),
                    flagged.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$ReferenceArea$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ReferenceArea"], {
                            x1: r.label,
                            x2: r.label,
                            fill: `url(#${hatchId})`,
                            fillOpacity: r.missing ? 0.95 : 0.8,
                            stroke: "none",
                            ifOverflow: "visible",
                            label: r.incomplete ? {
                                value: t('chart.incomplete'),
                                position: 'top',
                                fill: '#8a5414',
                                fontSize: 14,
                                fontWeight: 700
                            } : undefined
                        }, r.key, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 76,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/charts.jsx",
            lineNumber: 75,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/charts.jsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
// ── explorer: several curves, 2 units (left / right axis), missing period hatched, zoom ─────
const PALETTE = [
    '#3f65ae',
    '#f6c344',
    '#f6c344',
    '#2b3f73',
    '#d78a24',
    '#7f64c5'
];
const curveColor = (i)=>PALETTE[i % PALETTE.length];
const curveDash = (c)=>c.phase === 2 ? '6 4' : c.phase === 3 ? '2 3' : undefined;
function ExplorerTooltip({ active, payload, curves, t, lng, units }) {
    if (!active || !payload?.length) return null;
    const row = payload[0].payload;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white/95 border border-line rounded-xl shadow-pop px-3 py-2 text-[12px] leading-5 text-ink max-w-[320px]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                className: "block",
                children: row.stamp
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            curves.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "block",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                color: curveColor(i)
                            },
                            children: "●"
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 113,
                            columnNumber: 45
                        }, this),
                        " ",
                        c.label,
                        " · ",
                        row[c.key] === null || row[c.key] === undefined ? t('chart.missingShort') : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(row[c.key], c.unit === 'cos φ' ? 3 : 2, lng)} ${units[c.unit] || c.unit}`
                    ]
                }, c.key, true, {
                    fileName: "[project]/src/screens/energy/charts.jsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/charts.jsx",
        lineNumber: 110,
        columnNumber: 5
    }, this);
}
function ExplorerChart({ data, curves, missingFromIndex, compare, height = 300, ariaLabel, lng = 'fr', compact = false, resetKey = 0, onZoomChange }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    const hatchId = `x${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])().replace(/[^a-z0-9]/gi, '')}`;
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>data.map((r, i)=>({
                ...r,
                idx: i
            })), [
        data
    ]);
    const n = rows.length;
    const [range, setRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        0,
        Math.max(0, n - 1)
    ]);
    const start = Math.min(range[0], n - 1);
    const end = Math.min(Math.max(range[1], start), n - 1);
    const units = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            ...new Set(curves.map((c)=>c.unit))
        ], [
        curves
    ]);
    const axisOf = (u)=>units.indexOf(u) === 0 ? 'left' : 'right';
    const ticks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const k = compact ? 4 : 7;
        const span = Math.max(1, end - start);
        return Array.from({
            length: k
        }, (_, i)=>Math.round(start + span * i / (k - 1)));
    }, [
        start,
        end,
        compact
    ]);
    const domainOf = (u)=>u === 'cos φ' ? [
            0,
            1
        ] : u === 'Hz' ? [
            'auto',
            'auto'
        ] : [
            0,
            'auto'
        ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "img",
        "aria-label": ariaLabel,
        dir: "ltr",
        style: {
            width: '100%',
            height,
            minWidth: 0
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
            width: "100%",
            height: "100%",
            initialDimension: {
                width: 640,
                height
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ComposedChart"], {
                data: rows,
                margin: {
                    top: 22,
                    right: 4,
                    bottom: 0,
                    left: 0
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                            id: hatchId,
                            width: "8",
                            height: "8",
                            patternUnits: "userSpaceOnUse",
                            patternTransform: "rotate(45)",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    width: "8",
                                    height: "8",
                                    fill: "rgba(255,255,255,.4)"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/charts.jsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    width: "3",
                                    height: "8",
                                    fill: "#dfe5f0"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/charts.jsx",
                                    lineNumber: 140,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                        stroke: "rgba(24,35,59,.08)",
                        vertical: false
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 143,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                        type: "number",
                        dataKey: "idx",
                        domain: [
                            start,
                            end
                        ],
                        ticks: ticks,
                        allowDataOverflow: true,
                        tickFormatter: (i)=>rows[Math.round(i)]?.label ?? '',
                        tick: {
                            fontSize: 11,
                            fill: '#5f6d88'
                        },
                        tickLine: false,
                        axisLine: false
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this),
                    units.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                            yAxisId: axisOf(u),
                            orientation: axisOf(u) === 'left' ? 'left' : 'right',
                            domain: domainOf(u),
                            tick: {
                                fontSize: 11,
                                fill: '#5f6d88'
                            },
                            tickLine: false,
                            axisLine: false,
                            width: compact ? 34 : 44,
                            tickFormatter: (v)=>u === 'cos φ' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, 2, lng) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, u === 'Hz' ? 2 : 0, lng),
                            label: {
                                value: u,
                                position: 'top',
                                offset: 10,
                                fill: '#5f6d88',
                                fontSize: 11
                            }
                        }, u, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 146,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ExplorerTooltip, {
                            curves: curves,
                            t: t,
                            lng: lng,
                            units: {}
                        }, void 0, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 150,
                            columnNumber: 29
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this),
                    missingFromIndex !== null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$ReferenceArea$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ReferenceArea"], {
                        yAxisId: axisOf(units[0]),
                        x1: missingFromIndex,
                        x2: n - 1,
                        fill: `url(#${hatchId})`,
                        stroke: "none",
                        ifOverflow: "hidden",
                        label: {
                            value: t('chart.missingShort'),
                            position: 'insideTopLeft',
                            fill: '#5f6d88',
                            fontSize: 11,
                            offset: 8
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 152,
                        columnNumber: 13
                    }, this) : null,
                    compare ? curves.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Line"], {
                            yAxisId: axisOf(c.unit),
                            dataKey: `${c.key}_prev`,
                            stroke: curveColor(i),
                            strokeOpacity: 0.35,
                            strokeWidth: 1.5,
                            strokeDasharray: "2 3",
                            dot: false,
                            connectNulls: false,
                            isAnimationActive: false,
                            legendType: "none"
                        }, `${c.key}_prev`, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 156,
                            columnNumber: 13
                        }, this)) : null,
                    curves.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Line"], {
                            yAxisId: axisOf(c.unit),
                            dataKey: c.key,
                            stroke: curveColor(i),
                            strokeWidth: 2,
                            strokeDasharray: curveDash(c),
                            dot: false,
                            connectNulls: false,
                            isAnimationActive: false
                        }, c.key, false, {
                            fileName: "[project]/src/screens/energy/charts.jsx",
                            lineNumber: 159,
                            columnNumber: 13
                        }, this)),
                    n > 12 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Brush$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Brush"], {
                        dataKey: "label",
                        height: 16,
                        stroke: "#3f65ae",
                        fill: "rgba(63,101,174,.12)",
                        travellerWidth: 8,
                        startIndex: start,
                        endIndex: end,
                        tickFormatter: ()=>'',
                        onChange: (r)=>{
                            setRange([
                                r.startIndex,
                                r.endIndex
                            ]);
                            onZoomChange?.(r.startIndex !== 0 || r.endIndex !== n - 1);
                        }
                    }, resetKey, false, {
                        fileName: "[project]/src/screens/energy/charts.jsx",
                        lineNumber: 162,
                        columnNumber: 13
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/energy/charts.jsx",
                lineNumber: 136,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/energy/charts.jsx",
            lineNumber: 135,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/charts.jsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/energy/model.js [app-ssr] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_WEEK",
    ()=>DEFAULT_WEEK,
    "canGoNext",
    ()=>canGoNext,
    "incompleteNotes",
    ()=>incompleteNotes,
    "periodContaining",
    ()=>periodContaining,
    "periodText",
    ()=>periodText,
    "rangeLabel",
    ()=>rangeLabel,
    "rate",
    ()=>rate,
    "siteName",
    ()=>siteName,
    "stepOfPeriod",
    ()=>stepOfPeriod,
    "stepPeriod",
    ()=>stepPeriod,
    "totalsOf",
    ()=>totalsOf
]);
// Helpers shared by the energy screens (pure: no React).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/energy-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/energy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-ssr] (ecmascript)");
;
;
;
const siteName = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SITES"].find((s)=>s.id === id)?.name || id;
function totalsOf(rows) {
    const real = rows.filter((r)=>!r.noData);
    const usable = real.filter((r)=>!r.missing);
    const totals = Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["METRICS"].map((m)=>[
            m,
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sumWithGaps"])(usable.map((r)=>r[m])).total
        ]));
    return {
        totals,
        flaggedDays: real.filter((r)=>r.missing || r.incomplete).length,
        days: real.length
    };
}
const rate = (a, b)=>a === null || b === null || !b ? null : a / b * 100;
const rangeLabel = (period, withYear = false)=>`${withYear ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmmyyyy"])(period.from) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmm"])(period.from)}|${withYear ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmmyyyy"])(period.to) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmm"])(period.to)}`;
function periodText(t, period, withYear = false) {
    const [from, to] = rangeLabel(period, withYear).split('|');
    if (period.kind === 'week') return t('period.weekOf', {
        from,
        to
    });
    if (period.kind === 'month') return t(`period.month${period.from.slice(5, 7)}`, {
        year: period.from.slice(0, 4)
    }) + (period.to === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] && period.from.slice(0, 7) === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"].slice(0, 7) ? ` ${t('period.ongoing')}` : '');
    if (period.kind === 'year') return period.from.slice(0, 4);
    if (period.kind === 'day') return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmmyyyy"])(period.from);
    return t('period.range', {
        from,
        to
    });
}
const DEFAULT_WEEK = {
    kind: 'week',
    from: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DESIGN_WEEK_START"],
    to: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LAST_FULL_DAY"]
};
function incompleteNotes(t, rows, siteIds) {
    const out = [];
    rows.filter((r)=>r.incomplete || r.missing).forEach((r)=>{
        if (!r.date || r.date.length !== 10) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["incompleteSitesOn"])(siteIds, r.date).forEach((x)=>out.push(t('chart.siteMissingPhase', {
                date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ddmm"])(r.date),
                site: siteName(x.siteId),
                phase: x.phases.join(', ')
            })));
    });
    return out;
}
const canGoNext = (period)=>period.to < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"];
function stepPeriod(period, dir) {
    if (period.kind === 'day') {
        const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(period.from, dir);
        return {
            kind: 'day',
            from: d,
            to: d
        };
    }
    if (period.kind === 'week') {
        const from = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(period.from, 7 * dir);
        return {
            kind: 'week',
            from,
            to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(from, 6)
        };
    }
    if (period.kind === 'month' || period.kind === 'year') {
        const unit = period.kind === 'month' ? 1 : 12;
        const [y, m] = period.from.split('-').map(Number);
        const idx = y * 12 + (m - 1) + dir * unit;
        const ny = Math.floor(idx / 12);
        const nm = idx % 12 + 1;
        const from = `${ny}-${String(nm).padStart(2, '0')}-01`;
        const endIdx = idx + unit - 1;
        const ey = Math.floor(endIdx / 12);
        const em = endIdx % 12 + 1;
        const last = new Date(Date.UTC(ey, em, 0)).getUTCDate();
        return {
            kind: period.kind,
            from,
            to: `${ey}-${String(em).padStart(2, '0')}-${String(last).padStart(2, '0')}`
        };
    }
    const len = Math.round((Date.parse(period.to) - Date.parse(period.from)) / 86400000) + 1;
    return {
        kind: 'custom',
        from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(period.from, dir * len),
        to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(period.to, dir * len)
    };
}
function periodContaining(kind, ref) {
    const clamp = (p)=>p.to > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"] ? {
            ...p,
            to: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"]
        } : p;
    const [y, m] = ref.split('-').map(Number);
    if (kind === 'day') return {
        kind,
        from: ref,
        to: ref
    };
    if (kind === 'week') {
        const dow = (new Date(`${ref}T00:00:00Z`).getUTCDay() + 6) % 7;
        const from = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(ref, -dow);
        return clamp({
            kind,
            from,
            to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$energy$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDays"])(from, 6)
        });
    }
    if (kind === 'month') return clamp({
        kind,
        from: `${y}-${String(m).padStart(2, '0')}-01`,
        to: `${y}-${String(m).padStart(2, '0')}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0')}`
    });
    return clamp({
        kind: 'year',
        from: `${y}-01-01`,
        to: `${y}-12-31`
    });
}
const stepOfPeriod = (kind)=>kind === 'day' ? 'hour' : kind === 'year' ? 'month' : 'day';
;
}),"[project]/src/screens/energy/shared.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ChipButton",
    ()=>ChipButton,
    "FIVE",
    ()=>FIVE,
    "Hatch",
    ()=>Hatch,
    "KpiTile",
    ()=>KpiTile,
    "SeriesLegend",
    ()=>SeriesLegend,
    "StepBadge",
    ()=>StepBadge,
    "StepTitle",
    ()=>StepTitle,
    "balanceLegend",
    ()=>balanceLegend,
    "hasAnyData",
    ()=>hasAnyData,
    "num",
    ()=>num,
    "useEtatLabels",
    ()=>useEtatLabels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Small building blocks shared by the energy screens (roles, Super Admin, client, explorer).
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/charts.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function StepBadge({ n, tone = 'light', soft = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('inline-flex items-center justify-center flex-none rounded-full font-extrabold text-[12px]', tone === 'dark' ? 'w-6 h-6' : 'w-[22px] h-[22px]', tone === 'dark' ? soft ? 'bg-white/20 text-white' : 'bg-sun text-navy-2' : 'bg-navy-2 text-white'),
        "aria-hidden": "true",
        children: n
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/shared.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
function StepTitle({ n, children, tone = 'light', as: Tag = 'h2', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('m-0 flex items-center gap-2 text-[13px] font-bold', tone === 'dark' ? 'text-white text-[14px] gap-2.5' : 'text-ink-2', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StepBadge, {
                n: n,
                tone: tone
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/shared.jsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
function ChipButton({ pressed, onClick, children, dot, disabled, title, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-pressed": pressed,
        onClick: onClick,
        disabled: disabled,
        title: title,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('h-[38px] min-h-[38px] px-3.5 rounded-chip inline-flex items-center gap-2 text-[13px] font-bold border transition-colors disabled:opacity-45 disabled:cursor-not-allowed', pressed ? 'bg-brand text-white border-brand' : 'bg-white/70 text-ink border-line hover:bg-white', className),
        children: [
            dot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-2 h-2 rounded-full flex-none",
                style: {
                    background: dot
                },
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 30,
                columnNumber: 14
            }, this) : null,
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/shared.jsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
function SeriesLegend({ items, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('m-0 p-0 list-none flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-ink-2', className),
        children: items.map((it)=>{
            const swatch = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-2.5 h-2.5 rounded-[3px] flex-none",
                style: it.hatch ? {
                    background: 'repeating-linear-gradient(45deg,#c9d1e0 0 2px,#fff 2px 5px)',
                    border: '1px solid #dfe5f0'
                } : {
                    background: it.color
                },
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 41,
                columnNumber: 24
            }, this);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: it.onClick ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: it.onClick,
                    "aria-pressed": !it.off,
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('inline-flex items-center gap-1.5 min-h-[28px] rounded-lg px-1', it.off && 'opacity-45 line-through'),
                    children: [
                        swatch,
                        it.label
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/shared.jsx",
                    lineNumber: 45,
                    columnNumber: 15
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "inline-flex items-center gap-1.5",
                    children: [
                        swatch,
                        it.label
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/shared.jsx",
                    lineNumber: 46,
                    columnNumber: 17
                }, this)
            }, it.key, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 43,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/shared.jsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
const FIVE = [
    'production',
    'consumption',
    'selfConsumption',
    'injection',
    'stegSupplement'
];
function balanceLegend(t) {
    return FIVE.map((k)=>({
            key: k,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$charts$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COLORS"][k],
            label: t(`series.${k}`)
        }));
}
function KpiTile({ color, label, value, unit, sub, extra, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('glass p-[18px]', className),
        style: {
            borderTop: `4px solid ${color}`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[13px] font-semibold text-ink-2",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[26px] leading-8 font-extrabold mt-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: [
                        value,
                        unit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                ' ',
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[26px]",
                                    children: unit
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/energy/shared.jsx",
                                    lineNumber: 66,
                                    columnNumber: 93
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/energy/shared.jsx",
                            lineNumber: 66,
                            columnNumber: 86
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/energy/shared.jsx",
                    lineNumber: 66,
                    columnNumber: 66
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[12px] text-muted",
                children: sub
            }, void 0, false, {
                fileName: "[project]/src/screens/energy/shared.jsx",
                lineNumber: 67,
                columnNumber: 14
            }, this) : null,
            extra
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/energy/shared.jsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
const num = (v, digits, lng)=>v === null || v === undefined ? '—' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(v, digits, lng);
const hasAnyData = (rows, key)=>rows.some((r)=>r[key] !== null && r[key] !== undefined);
function Hatch({ className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('inline-block w-3 h-3 rounded-[3px] align-middle', className),
        style: {
            background: 'repeating-linear-gradient(45deg,#c9d1e0 0 2px,#fff 2px 5px)',
            border: '1px solid #dfe5f0'
        },
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/screens/energy/shared.jsx",
        lineNumber: 80,
        columnNumber: 10
    }, this);
}
function useEtatLabels() {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('energy');
    return {
        empty: t('states.emptyTitle'),
        error: t('states.errorTitle')
    };
}
})];})()

//# sourceMappingURL=src_screens_energy_0be-o8uv576ef._.js.map