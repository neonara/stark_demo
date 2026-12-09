(()=>{"use strict";module.exports=["[project]/src/screens/sites/FicheMap.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FicheMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-ssr] (ecmascript) <export default as Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/mapArt.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const PIN = {
    x: 53.8,
    y: 50
}; // the site is drawn at this point of the illustrative map
function FicheMap({ site, street, sea }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const [kind, setKind] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('plan');
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [full, setFull] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!full) return undefined;
        const onKey = (e)=>{
            if (e.key === 'Escape') setFull(false);
        };
        window.addEventListener('keydown', onKey);
        return ()=>window.removeEventListener('keydown', onKey);
    }, [
        full
    ]);
    const ariaMap = kind === 'plan' ? t('file.map.ariaPlan', {
        name: site.name
    }) : t('file.map.ariaSat', {
        name: site.name
    });
    const tab = (k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('h-8 min-w-[44px] px-3.5 rounded-[10px] border-0 text-[13px] font-bold cursor-pointer', kind === k ? 'bg-brand text-white' : 'bg-transparent text-ink');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            full ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "fixed inset-0 z-[79] bg-[rgba(13,24,50,.55)]",
                onClick: ()=>setFull(false)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                lineNumber: 28,
                columnNumber: 15
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('min-w-0 rounded-[16px] border border-ink/10 overflow-hidden bg-[#eef1ea]', full ? 'fixed inset-4 z-[80] shadow-pop' : 'relative h-[340px] flex-[3_1_560px]'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        style: {
                            transformOrigin: `${PIN.x}% ${PIN.y}%`,
                            transform: `scale(${zoom})`,
                            transition: 'transform .2s'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 900 340",
                            width: "100%",
                            height: "100%",
                            preserveAspectRatio: "xMidYMid slice",
                            role: "img",
                            "aria-label": ariaMap,
                            children: kind === 'plan' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlanArt"], {
                                street: street,
                                city: site.city,
                                sea: sea
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 32,
                                columnNumber: 32
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SatArt"], {}, void 0, false, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 32,
                                columnNumber: 89
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/FicheMap.jsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute flex flex-col items-center pointer-events-none",
                        style: {
                            left: `${PIN.x}%`,
                            top: `${PIN.y}%`,
                            transform: 'translate(-50%,-100%)'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bg-white text-ink rounded-chip px-2.5 py-1.5 text-[12px] font-bold shadow-[0_6px_18px_rgba(13,24,50,.25)] whitespace-nowrap flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2 h-2 rounded-full",
                                        style: {
                                            background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"][site.status]
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                        lineNumber: 37,
                                        columnNumber: 13
                                    }, this),
                                    site.name,
                                    " · ",
                                    t(`status.${site.status}`)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                "aria-hidden": "true",
                                width: "34",
                                height: "44",
                                viewBox: "0 0 34 44",
                                className: "mt-1",
                                style: {
                                    filter: 'drop-shadow(0 6px 8px rgba(13,24,50,.35))'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M17 43C17 43 32 26 32 16A15 15 0 1 0 2 16C2 26 17 43 17 43Z",
                                        fill: "#3f65ae",
                                        stroke: "#fff",
                                        strokeWidth: "2.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                        lineNumber: 40,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M18 8 12 18h5l-1 8 6-10h-5l1-8Z",
                                        fill: "#f6c344"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "group",
                        "aria-label": t('file.map.type'),
                        className: "absolute start-3 top-3 flex bg-white rounded-chip p-[3px] shadow-[0_4px_14px_rgba(13,24,50,.18)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-pressed": kind === 'plan',
                                onClick: ()=>setKind('plan'),
                                className: tab('plan'),
                                children: t('file.map.plan')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-pressed": kind === 'sat',
                                onClick: ()=>setKind('sat'),
                                className: tab('sat'),
                                children: t('file.map.satellite')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute end-3 bottom-3 flex flex-col rounded-chip overflow-hidden shadow-[0_4px_14px_rgba(13,24,50,.18)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": t('map.zoomIn'),
                                disabled: zoom >= 3,
                                onClick: ()=>setZoom((z)=>Math.min(3, z + 0.5)),
                                className: "w-9 h-9 min-w-[36px] border-0 border-b border-line bg-white text-ink text-[18px] font-bold cursor-pointer disabled:opacity-40",
                                children: "+"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": t('map.zoomOut'),
                                disabled: zoom <= 1,
                                onClick: ()=>setZoom((z)=>Math.max(1, z - 0.5)),
                                className: "w-9 h-9 min-w-[36px] border-0 bg-white text-ink text-[18px] font-bold cursor-pointer disabled:opacity-40",
                                children: "−"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": full ? t('file.map.exitFull') : t('file.map.full'),
                        "aria-pressed": full,
                        onClick: ()=>setFull((f)=>!f),
                        className: "absolute end-3 top-3 w-9 h-9 min-w-[36px] rounded-chip border-0 bg-white flex items-center justify-center cursor-pointer shadow-[0_4px_14px_rgba(13,24,50,.18)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__["Icon"], {
                            d: full ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/FicheMap.jsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute start-3 bottom-2.5 text-[11px] text-ink-2 bg-white/80 px-2 py-0.5 rounded-lg",
                        children: t('map.caption')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/FicheMap.jsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/FicheMap.jsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/FicheMap.jsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/SiteFile.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SiteFile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript) <export default as Badge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Tabs.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TimeChart$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TimeChart$3e$__ = __turbopack_context__.i("[project]/src/components/ui/TimeChart.jsx [app-ssr] (ecmascript) <export default as TimeChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/energy.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/SiteModals.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$FicheMap$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/FicheMap.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$VerifyDrawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/VerifyDrawer.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteFileTabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/SiteFileTabs.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)");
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
;
;
;
const TABS = [
    'apercu',
    'equipements',
    'sources',
    'documents',
    'mes'
];
function SiteFile({ role, params }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [all] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('sites');
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('onglet', 'apercu');
    const [verif, setVerif] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('verification');
    const [chk, setChk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null); // { kind:'all' } | { kind:'source', i }
    const [run, setRun] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [edit, setEdit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const core = ctx.perimeter.find((s)=>s.id === params?.siteId);
    const exists = all.some((s)=>s.id === params?.siteId);
    const site = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>core ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rowOf"])(core) : null, [
        core
    ]);
    const target = chk || (verif === 'ouvert' && site ? {
        kind: 'all'
    } : null);
    if (!site) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                icon: "panel",
                title: t(exists ? 'file.outOfScopeTitle' : 'file.notFoundTitle'),
                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])(role, 'sites'),
                    variant: "secondary",
                    children: t('file.backToList')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteFile.jsx",
                    lineNumber: 40,
                    columnNumber: 112
                }, this),
                children: t(exists ? 'file.outOfScopeHint' : 'file.notFoundHint')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 40,
                columnNumber: 13
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SiteFile.jsx",
            lineNumber: 40,
            columnNumber: 7
        }, this);
    }
    const ext = site.ext;
    const active = TABS.includes(tab) ? tab : 'apercu';
    const closeCheck = ()=>{
        setChk(null);
        setRun(0);
        if (verif) setVerif('');
    };
    const phase = t(`phase.${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseKey"])(site.phase)}`);
    const street = ext.street ? t(`data.street.${ext.street}`) : site.city;
    const cityLine = ext.street ? street : site.city;
    const sinceLine = ext.since ? ` ${t('file.since', {
        since: ext.since
    })}` : '';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                className: "flex flex-wrap items-center justify-between gap-6 !p-7 !rounded-[26px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-2 flex-[2_1_360px] min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center flex-wrap gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "m-0 text-[28px] leading-9 font-bold",
                                        children: site.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 58,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                        status: site.status,
                                        className: "!text-[13px] !px-3",
                                        children: `${t(`status.${site.status}`)}${site.status === 'offline' || site.status === 'fault' ? sinceLine : ''}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[13px] text-muted",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(site.kwc, 0, lng),
                                            " kWc"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this),
                                    " · ",
                                    phase,
                                    " · ",
                                    cityLine,
                                    " · ",
                                    t('file.client'),
                                    " : ",
                                    site.client,
                                    " · ",
                                    t('file.exploitant'),
                                    " : ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exploitantName"])(site.exploitantId)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2.5 flex-wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "secondary",
                                write: true,
                                onClick: ()=>setEdit(true),
                                className: "!text-[14px] !font-semibold",
                                children: t('file.edit')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                onClick: ()=>{
                                    setChk({
                                        kind: 'all'
                                    });
                                    setRun(0);
                                },
                                children: t('file.checkAll')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tabs"], {
                label: t('file.tabs.label'),
                value: active,
                onChange: (v)=>setTab(v === 'apercu' ? '' : v),
                tabs: [
                    {
                        value: 'apercu',
                        label: t('file.tabs.overview')
                    },
                    {
                        value: 'equipements',
                        label: t('file.tabs.equipment'),
                        count: `(${ext.devices.length})`
                    },
                    {
                        value: 'sources',
                        label: t('file.tabs.sources'),
                        count: `(${ext.devices.length})`
                    },
                    {
                        value: 'documents',
                        label: t('file.tabs.docs'),
                        count: `(${ext.docs.length})`
                    },
                    {
                        value: 'mes',
                        label: t('file.tabs.mes')
                    }
                ],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-5",
                    children: [
                        active === 'apercu' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Overview, {
                            site: site,
                            role: role,
                            street: cityLine,
                            lng: lng,
                            onCheck: (i)=>{
                                setChk({
                                    kind: 'source',
                                    i
                                });
                                setRun(0);
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                            lineNumber: 80,
                            columnNumber: 34
                        }, this) : null,
                        active === 'equipements' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteFileTabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EquipmentPanel"], {
                            site: site
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                            lineNumber: 81,
                            columnNumber: 39
                        }, this) : null,
                        active === 'sources' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteFileTabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourcesTable"], {
                            site: site,
                            withExport: true,
                            onCheck: (i)=>{
                                setChk({
                                    kind: 'source',
                                    i
                                });
                                setRun(0);
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                            lineNumber: 82,
                            columnNumber: 35
                        }, this) : null,
                        active === 'documents' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteFileTabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DocsPanel"], {
                            site: site
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                            lineNumber: 83,
                            columnNumber: 37
                        }, this) : null,
                        active === 'mes' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteFileTabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MesPanel"], {
                            site: site
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                            lineNumber: 84,
                            columnNumber: 31
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/SiteFile.jsx",
                    lineNumber: 79,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            target ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$VerifyDrawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                site: site,
                role: role,
                target: target,
                run: run,
                onRerun: ()=>setRun((n)=>n + 1),
                onClose: closeCheck
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 88,
                columnNumber: 17
            }, this) : null,
            edit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EditSiteModal"], {
                site: core,
                onClose: ()=>setEdit(false)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 89,
                columnNumber: 15
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFile.jsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
function Tile({ label, color, value, lng }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-field p-3 bg-white/60 border border-white/70",
        style: {
            borderTop: `3px solid ${color}`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[12px] text-muted",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[18px] font-semibold",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: value === null ? '—' : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(value, 1, lng)} kWh`
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteFile.jsx",
                    lineNumber: 98,
                    columnNumber: 50
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 98,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFile.jsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
function Overview({ site, role, street, lng, onCheck }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const ext = site.ext;
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todaySeries"])(site.id), [
        site.id
    ]);
    const band = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["missingBand"])(site.id);
    const { prod, auto, inj, steg } = ext.today.totals;
    const noData = !ext.today.cut;
    const gapCount = data.filter((d)=>d.production === null && d.x <= '14:30').length;
    const dist = ext.km ? t('file.distanceValue', {
        km: ext.km,
        min: ext.min
    }) : '—';
    const coords = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(ext.coords[0], 4, lng)} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(ext.coords[1], 4, lng)}`;
    const gov = ext.gov ? t('file.gov', {
        name: ext.gov
    }) : '';
    const copy = ()=>{
        const txt = `${ext.coords[0]}, ${ext.coords[1]}`;
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(()=>{});
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('file.copied', {
            coords: txt
        }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                        className: "flex flex-col gap-3 min-w-0 flex-[2_1_520px] !p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-2 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "m-0 text-[16px] font-semibold",
                                        children: t('file.today')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 124,
                                        columnNumber: 13
                                    }, this),
                                    band ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__["Badge"], {
                                        tone: "yellow",
                                        children: t('file.gapSince', {
                                            time: ext.today.cut
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 125,
                                        columnNumber: 21
                                    }, this) : noData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__["Badge"], {
                                        tone: "yellow",
                                        children: t('file.noMeasure')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 125,
                                        columnNumber: 107
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            noData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                                icon: "data",
                                title: t('file.noMeasureTitle'),
                                children: t('file.noMeasureHint')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TimeChart$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TimeChart$3e$__["TimeChart"], {
                                data: data,
                                xKey: "x",
                                unit: "kW",
                                height: 220,
                                ariaLabel: band ? t('file.chartAriaGap', {
                                    time: ext.today.cut
                                }) : t('file.chartAria'),
                                bands: band ? [
                                    {
                                        ...band,
                                        label: t('file.missing')
                                    }
                                ] : [],
                                series: [
                                    {
                                        key: 'production',
                                        name: t('file.prod'),
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].production.color,
                                        type: 'area'
                                    },
                                    {
                                        key: 'consumption',
                                        name: t('file.cons'),
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].consommation.color,
                                        type: 'line'
                                    }
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid gap-3 grid-cols-[repeat(auto-fit,minmax(130px,1fr))]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                        label: t('file.prod'),
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].production.color,
                                        value: prod,
                                        lng: lng
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                        label: t('file.auto'),
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].autoconsommation.color,
                                        value: auto,
                                        lng: lng
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                        label: t('file.inj'),
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].injection.color,
                                        value: inj,
                                        lng: lng
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                        label: t('file.steg'),
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$energy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SERIES"].complementSteg.color,
                                        value: steg,
                                        lng: lng
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 140,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "m-0 text-[12px] text-muted",
                                children: noData ? t('file.totalsNone') : band ? t('file.totalsGap', {
                                    time: ext.today.cut,
                                    count: gapCount
                                }) : t('file.totalsOk', {
                                    time: '14:47'
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                        className: "flex-[1_1_280px] !p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "m-0 mb-3 text-[16px] font-semibold",
                                children: t('file.info')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-[13px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('file.linkedClient')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0",
                                        children: [
                                            role === 'installateur' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])('installateur', 'clients'),
                                                className: "font-semibold",
                                                children: site.client
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 150,
                                                columnNumber: 60
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: site.client
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 150,
                                                columnNumber: 158
                                            }, this),
                                            ext.clientAccess ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    " · ",
                                                    t('file.clientAccess')
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 150,
                                                columnNumber: 209
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 150,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('file.commissioning')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 151,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0",
                                        children: ext.commissioning ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: [
                                                ext.commissioning.date,
                                                " · ",
                                                t('file.validatedBy', {
                                                    name: ext.commissioning.by
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                            lineNumber: 152,
                                            columnNumber: 54
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: t('file.scheduled', {
                                                date: ext.mes.find((m)=>m[0] === 'scheduled')?.[1] || '—'
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                            lineNumber: 152,
                                            columnNumber: 150
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 152,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('file.installer')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 153,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0",
                                        children: "Anis Bouzid"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('file.coords')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: coords
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                            lineNumber: 156,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 156,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('file.nextMaintenance')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0",
                                        children: ext.nextMaintenance ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                    children: ext.nextMaintenance
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                    lineNumber: 158,
                                                    columnNumber: 58
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-muted",
                                                    children: "P2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                    lineNumber: 158,
                                                    columnNumber: 91
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                            lineNumber: 158,
                                            columnNumber: 56
                                        }, this) : '—'
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
                className: "flex flex-wrap gap-5 !p-5",
                "aria-labelledby": "loc-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$FicheMap$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        site: site,
                        street: ext.street ? t(`data.street.${ext.street}`).split(',')[0] : t('file.street'),
                        sea: t(`map.sea.${ext.sea}`)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-3.5 flex-[1_1_260px] min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "loc-title",
                                className: "m-0 text-[16px] font-semibold",
                                children: t('file.location')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[14px]",
                                children: [
                                    street,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 167,
                                        columnNumber: 48
                                    }, this),
                                    gov
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[13px] flex items-center gap-2 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "px-2.5 py-1.5 rounded-[10px] border border-line",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: coords
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                            lineNumber: 169,
                                            columnNumber: 79
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 169,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: copy,
                                        className: "h-8 px-3 rounded-[10px] border border-[#d8dfeb] bg-white text-[13px] font-semibold cursor-pointer hover:bg-[#f6f8fc]",
                                        children: t('file.copy')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "m-0 text-[13px] flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-[12px] text-muted",
                                                children: t('file.orientation')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 173,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "m-0 font-semibold",
                                                children: ext.orient ? t('file.orientValue', {
                                                    dir: t(`file.dirs.${ext.orient[0]}`),
                                                    tilt: ext.orient[1]
                                                }) : '—'
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 173,
                                                columnNumber: 85
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 173,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-[12px] text-muted",
                                                children: t('file.access')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 174,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "m-0 font-semibold",
                                                children: ext.access ? t(`data.access.${ext.access}`) : '—'
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 174,
                                                columnNumber: 80
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 174,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-[12px] text-muted",
                                                children: t('file.distance')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 175,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "m-0 font-semibold",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                    children: dist
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                    lineNumber: 175,
                                                    columnNumber: 116
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                                lineNumber: 175,
                                                columnNumber: 82
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 175,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 172,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].info(t('file.routeToast', {
                                                name: site.name,
                                                min: ext.min || '—'
                                            })),
                                        className: "!font-bold",
                                        children: t('file.route')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 178,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])(role, 'sites'),
                                        variant: "secondary",
                                        className: "!font-semibold !text-[14px]",
                                        children: t('file.allSites')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SiteFile.jsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteFileTabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourcesTable"], {
                site: site,
                onCheck: onCheck
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFile.jsx",
                lineNumber: 184,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFile.jsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/SiteFileTabs.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DocsPanel",
    ()=>DocsPanel,
    "EquipmentPanel",
    ()=>EquipmentPanel,
    "MesPanel",
    ()=>MesPanel,
    "SRC_TONE",
    ()=>SRC_TONE,
    "SourcesTable",
    ()=>SourcesTable,
    "sourceRows",
    ()=>sourceRows
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript) <export default as Badge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript) <export default as Card>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-ssr] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-ssr] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-ssr] (ecmascript) <export default as Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Modal.jsx [app-ssr] (ecmascript) <export default as Modal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteChecks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteChecks.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const SRC_TONE = {
    offline: [
        '#eef1f6',
        '#5b6880',
        '#71809b'
    ],
    late: [
        '#fff7dc',
        '#7a5a00',
        '#f6c344'
    ],
    ok: [
        '#e9f8f2',
        '#168760',
        '#168760'
    ],
    fault: [
        '#fff0f1',
        '#c3454e',
        '#c3454e'
    ],
    pending: [
        '#fff7dc',
        '#7a5a00',
        '#f6c344'
    ]
};
const stateBadge = (t, s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center px-2.5 py-1 rounded-pill text-[12px] font-semibold",
        style: {
            background: SRC_TONE[s][0],
            color: SRC_TONE[s][1]
        },
        children: t(`file.src.${s}`)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 12,
        columnNumber: 30
    }, ("TURBOPACK compile-time value", void 0));
function sourceRows(ext) {
    return ext.devices.map((d, i)=>({
            i,
            ...d,
            state: ext.srcState[i]?.[0] || 'pending',
            pct: ext.srcState[i]?.[1] ?? null,
            last: ext.srcState[i]?.[2] ?? null
        }));
}
function SourcesTable({ site, onCheck, withExport = false }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>sourceRows(site.ext), [
        site.ext
    ]);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                id: 'eq',
                header: t('file.cols.equipment'),
                accessorFn: (r)=>r.name,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: r.name
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 24,
                        columnNumber: 114
                    }, this)
            },
            {
                id: 'sn',
                header: t('file.cols.serial'),
                accessorFn: (r)=>r.sn
            },
            {
                id: 'what',
                header: t('file.cols.measure'),
                accessorFn: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteChecks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["whatLabel"])(t, r)
            },
            {
                id: 'last',
                header: t('file.cols.last'),
                accessorFn: (r)=>r.last,
                cell: ({ row: { original: r } })=>r.last ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: r.last
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 27,
                        columnNumber: 121
                    }, this) : '—'
            },
            {
                id: 'pct',
                header: t('file.cols.completeness'),
                accessorFn: (r)=>r.pct,
                cell: ({ row: { original: r } })=>r.pct === null ? '—' : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex w-20 h-2 rounded bg-[#e3e8f1]",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-2 rounded",
                                    style: {
                                        width: `${r.pct}%`,
                                        background: SRC_TONE[r.state][2]
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                    lineNumber: 31,
                                    columnNumber: 83
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                children: [
                                    r.pct,
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
            },
            {
                id: 'state',
                header: t('file.cols.state'),
                accessorFn: (r)=>t(`file.src.${r.state}`),
                cell: ({ row: { original: r } })=>stateBadge(t, r.state)
            },
            {
                id: 'check',
                header: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only-abs",
                        children: t('file.cols.actions')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 36,
                        columnNumber: 34
                    }, this),
                enableSorting: false,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onCheck(r.i),
                        "aria-label": `${t('file.check')} — ${r.name} ${r.sn}`,
                        className: "h-8 px-3 rounded-chip border border-brand bg-white text-brand font-semibold cursor-pointer hover:bg-brand-soft",
                        children: t('file.check')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 37,
                        columnNumber: 43
                    }, this)
            }
        ], [
        t,
        onCheck
    ]);
    const getCsv = ()=>({
            columns: [
                {
                    label: t('file.cols.equipment'),
                    value: (r)=>r.name
                },
                {
                    label: t('file.cols.serial'),
                    value: (r)=>r.sn
                },
                {
                    label: t('file.cols.measure'),
                    value: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteChecks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["whatLabel"])(t, r)
                },
                {
                    label: t('file.cols.last'),
                    value: (r)=>r.last
                },
                {
                    label: t('file.cols.completeness'),
                    value: (r)=>r.pct
                },
                {
                    label: t('file.cols.state'),
                    value: (r)=>t(`file.src.${r.state}`)
                }
            ],
            rows
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                title: t('file.sources'),
                className: "mb-2",
                action: withExport ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                    filename: `sources-${site.id}`,
                    formats: [
                        'xlsx',
                        'csv'
                    ],
                    entity: `${site.name} · ${t('file.sources')}`,
                    getCsv: getCsv,
                    size: "sm"
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                    lineNumber: 48,
                    columnNumber: 83
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            rows.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                columns: columns,
                data: rows,
                getRowId: (r)=>String(r.i),
                pageSize: 10,
                className: "!bg-transparent !shadow-none !border-0 !backdrop-blur-none"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 49,
                columnNumber: 22
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                icon: "src",
                title: t('file.noSources'),
                children: t('file.noSourcesHint')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 50,
                columnNumber: 11
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
function EquipmentPanel({ site }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>sourceRows(site.ext), [
        site.ext
    ]);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                id: 'name',
                header: t('file.cols.equipment'),
                accessorFn: (r)=>r.name,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: r.name
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 60,
                        columnNumber: 116
                    }, this)
            },
            {
                id: 'sn',
                header: t('file.cols.serial'),
                accessorFn: (r)=>r.sn
            },
            {
                id: 'role',
                header: t('file.cols.role'),
                accessorFn: (r)=>r.role === 'inverter' ? t('file.role.inverter') : r.phase ? t('file.role.meterPhase', {
                        n: r.phase
                    }) : t('file.role.meter')
            },
            {
                id: 'installed',
                header: t('file.cols.installed'),
                accessorFn: (r)=>r.installed,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: r.installed
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 63,
                        columnNumber: 126
                    }, this)
            },
            {
                id: 'state',
                header: t('file.cols.state'),
                accessorFn: (r)=>t(`file.src.${r.state}`),
                cell: ({ row: { original: r } })=>stateBadge(t, r.state)
            }
        ], [
        t
    ]);
    const getCsv = ()=>({
            columns: [
                {
                    label: t('file.cols.equipment'),
                    value: (r)=>r.name
                },
                {
                    label: t('file.cols.serial'),
                    value: (r)=>r.sn
                },
                {
                    label: t('file.cols.role'),
                    value: (r)=>r.role === 'inverter' ? t('file.role.inverter') : t('file.role.meter')
                },
                {
                    label: t('file.cols.installed'),
                    value: (r)=>r.installed
                }
            ],
            rows
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                title: t('file.equipment'),
                sub: t('file.equipmentSub'),
                className: "mb-2",
                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                    filename: `equipements-${site.id}`,
                    formats: [
                        'xlsx',
                        'csv'
                    ],
                    entity: `${site.name} · ${t('file.equipment')}`,
                    getCsv: getCsv,
                    size: "sm"
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                    lineNumber: 72,
                    columnNumber: 101
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            rows.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                columns: columns,
                data: rows,
                getRowId: (r)=>String(r.i),
                pageSize: 10,
                className: "!bg-transparent !shadow-none !border-0 !backdrop-blur-none"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 73,
                columnNumber: 22
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                icon: "src",
                title: t('file.noEquipment'),
                children: t('file.noEquipmentHint')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 74,
                columnNumber: 11
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
function DocsPanel({ site }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const docs = site.ext.docs.map(([key, type, date, size])=>({
            key,
            type,
            date,
            size
        }));
    if (!docs.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
            icon: "report",
            title: t('file.noDocs'),
            children: t('file.noDocsHint')
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
            lineNumber: 84,
            columnNumber: 34
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 84,
        columnNumber: 28
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                title: t('file.docs'),
                sub: t('file.docsSub', {
                    count: docs.length
                }),
                className: "mb-3"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "m-0 p-0 list-none grid gap-3 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]",
                children: docs.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "rounded-field border border-line bg-white/70 p-3 flex gap-3 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-11 h-11 rounded-chip flex-none flex items-center justify-center",
                                style: {
                                    background: d.type === 'photo' ? '#edf3ff' : '#f1edfb',
                                    color: d.type === 'photo' ? '#3f65ae' : '#6a4fb0'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__["Icon"], {
                                    name: d.type === 'photo' ? 'pin' : 'report',
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                    lineNumber: 91,
                                    columnNumber: 215
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 91,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "block text-[13px] truncate",
                                        children: t(`file.doc.${d.key}`)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                        lineNumber: 93,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[12px] text-muted",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: [
                                                d.date,
                                                " · ",
                                                d.size
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                            lineNumber: 94,
                                            columnNumber: 56
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                        lineNumber: 94,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setOpen(d),
                                "aria-label": `${t('file.openDoc')} — ${t(`file.doc.${d.key}`)}`,
                                className: "h-9 px-3 rounded-chip border border-brand bg-white text-brand text-[13px] font-semibold cursor-pointer hover:bg-brand-soft",
                                children: t('file.openDoc')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this)
                        ]
                    }, d.key, true, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
                open: true,
                onClose: ()=>setOpen(null),
                size: "md",
                title: t(`file.doc.${open.key}`),
                subtitle: `${site.name} · ${open.date}`,
                footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            variant: "secondary",
                            onClick: ()=>setOpen(null),
                            children: t('file.close')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                            lineNumber: 102,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].info(t('file.downloadToast', {
                                    name: t(`file.doc.${open.key}`)
                                })),
                            children: t('file.download')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                            lineNumber: 102,
                            columnNumber: 105
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                    lineNumber: 102,
                    columnNumber: 19
                }, this),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-field h-[200px] flex items-center justify-center text-th text-[13px]",
                    style: {
                        background: 'linear-gradient(135deg,#e9effb,#f3f0fb)'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Badge$3e$__["Badge"], {
                            tone: open.type === 'photo' ? 'info' : 'violet',
                            children: t(`file.type.${open.type}`)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                            lineNumber: 104,
                            columnNumber: 13
                        }, this),
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: open.size
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                            lineNumber: 104,
                            columnNumber: 112
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                    lineNumber: 103,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 101,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
function MesPanel({ site }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const items = site.ext.mes;
    if (!items.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
            icon: "check",
            title: t('file.noMes'),
            children: t('file.noMesHint')
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
            lineNumber: 116,
            columnNumber: 35
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 116,
        columnNumber: 29
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Card$3e$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                title: t('file.mes'),
                sub: t('file.mesSub'),
                className: "mb-3"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "m-0 p-0 list-none flex flex-col",
                children: [
                    ...items
                ].reverse().map(([kind, date, who])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "flex gap-3.5 py-3 border-b border-line-2 last:border-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "w-[26px] h-[26px] rounded-full flex-none flex items-center justify-center text-[13px] font-extrabold",
                                style: kind === 'validated' ? {
                                    background: '#e9f8f2',
                                    color: '#168760'
                                } : kind === 'scheduled' ? {
                                    background: '#fff7dc',
                                    color: '#7a5a00'
                                } : {
                                    background: '#edf3ff',
                                    color: '#3f65ae'
                                },
                                children: kind === 'validated' ? '✓' : kind === 'scheduled' ? '◷' : '•'
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 123,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex flex-col gap-0.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "text-[14px]",
                                        children: t(`file.mesKind.${kind}`)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                        lineNumber: 124,
                                        columnNumber: 53
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[13px] text-ink-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                children: date
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                                lineNumber: 124,
                                                columnNumber: 162
                                            }, this),
                                            " · ",
                                            t('file.by', {
                                                name: who
                                            })
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                        lineNumber: 124,
                                        columnNumber: 121
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                                lineNumber: 124,
                                columnNumber: 13
                            }, this)
                        ]
                    }, kind, true, {
                        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                        lineNumber: 122,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SiteFileTabs.jsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/SiteModals.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AssignModal",
    ()=>AssignModal,
    "CreateSiteModal",
    ()=>CreateSiteModal,
    "DisableModal",
    ()=>DisableModal,
    "EditSiteModal",
    ()=>EditSiteModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Modal.jsx [app-ssr] (ecmascript) <export default as Modal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-ssr] (ecmascript) <export default as Notice>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Field.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)");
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
const num = (v)=>Number(String(v).replace(',', '.'));
/** shared fields of « Modifier le site » / « Ajouter un site » */ function SiteForm({ id, defaults, onSubmit }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const { register, handleSubmit, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: defaults
    });
    const phases = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PHASES"].map((p)=>({
            value: p,
            label: t(`phase.${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseKey"])(p)}`)
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        id: id,
        noValidate: true,
        onSubmit: handleSubmit(onSubmit),
        className: "flex flex-col gap-3",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid gap-3 sm:grid-cols-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                    label: t('edit.name'),
                    required: true,
                    error: errors.name?.message,
                    ...register('name', {
                        required: tc('form.required'),
                        setValueAs: (v)=>String(v).trim()
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                    label: t('edit.city'),
                    required: true,
                    error: errors.city?.message,
                    ...register('city', {
                        required: tc('form.required'),
                        setValueAs: (v)=>String(v).trim()
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                    label: t('edit.kwc'),
                    required: true,
                    inputMode: "decimal",
                    dir: "ltr",
                    error: errors.kwc?.message,
                    ...register('kwc', {
                        required: tc('form.required'),
                        validate: (v)=>Number.isFinite(num(v)) ? num(v) > 0 || tc('form.positive') : tc('form.number')
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectField"], {
                    label: t('edit.phase'),
                    options: phases,
                    ...register('phase')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                    label: t('edit.client'),
                    required: true,
                    className: "sm:col-span-2",
                    error: errors.client?.message,
                    ...register('client', {
                        required: tc('form.required'),
                        setValueAs: (v)=>String(v).trim()
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteModals.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
function EditSiteModal({ site, onClose }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const submit = (v)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateSite"])(ctx, site.id, {
            name: v.name,
            city: v.city,
            kwc: num(v.kwc),
            phase: v.phase,
            client: v.client
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('edit.saved', {
            name: v.name
        }));
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
        open: true,
        onClose: onClose,
        size: "lg",
        title: t('edit.title'),
        subtitle: `${site.name} · ${site.city}`,
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: onClose,
                    children: tc('actions.cancel')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 47,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    write: true,
                    type: "submit",
                    form: "site-edit",
                    children: tc('actions.save')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 47,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 47,
            columnNumber: 15
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SiteForm, {
                    id: "site-edit",
                    defaults: {
                        name: site.name,
                        city: site.city,
                        kwc: String(site.kwc).replace('.', ','),
                        phase: site.phase,
                        client: site.client
                    },
                    onSubmit: submit
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "m-0 text-[12px] text-muted",
                    children: t('edit.note')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 50,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 48,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteModals.jsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
function CreateSiteModal({ onClose }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const submit = (v)=>{
        const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createSite"])(ctx, {
            ...v,
            kwc: num(v.kwc)
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('create.done', {
            name: s.name
        }));
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
        open: true,
        onClose: onClose,
        size: "lg",
        title: t('create.title'),
        subtitle: t('create.sub'),
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: onClose,
                    children: tc('actions.cancel')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 68,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    write: true,
                    type: "submit",
                    form: "site-create",
                    children: t('create.submit')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 68,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 68,
            columnNumber: 15
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SiteForm, {
                    id: "site-create",
                    defaults: {
                        name: '',
                        city: '',
                        kwc: '',
                        phase: 'Triphasé',
                        client: ''
                    },
                    onSubmit: submit
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "m-0 text-[12px] text-muted",
                    children: t('create.note')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 69,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteModals.jsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
function optionLine(t, o, current, count) {
    if (o.kind === 'subcontractor') return t('assign.opt.subcontractor', {
        date: o.until
    });
    if (o.kind === 'technician') return `${t('assign.opt.technician', {
        count: o.week
    })}${current ? t('assign.opt.assigned') : ''}`;
    return `${t(o.fem ? 'assign.opt.exploitante' : 'assign.opt.exploitant', {
        count
    })}${current ? t(o.fem ? 'assign.opt.currentF' : 'assign.opt.current') : ''}`;
}
function AssignModal({ site, role, onClose }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [all] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('sites');
    const [ops] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('siteOps');
    const mode = role === 'exploitant' ? 'technician' : role === 'installateur' ? 'request' : 'exploitant';
    const options = mode === 'technician' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TECHNICIANS"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EXPLOITANTS"];
    const currentId = mode === 'technician' ? ops.technician[site.id] || 'tech-rami' : site.exploitantId;
    const [choice, setChoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(options.some((o)=>o.id === currentId) ? currentId : options[0].id);
    const [notifyPerson, setNotifyPerson] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const countOf = (o)=>(o.base || 0) + all.filter((s)=>s.exploitantId === o.id).length;
    const picked = options.find((o)=>o.id === choice);
    const submit = (e)=>{
        e.preventDefault();
        if (mode === 'technician') {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["assignTechnician"])(ctx, site.id, choice);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('assign.doneTechnician', {
                name: picked.name,
                site: site.name
            }));
        } else if (mode === 'request') {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["requestIntervention"])(ctx, site.id, choice, notifyPerson);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('assign.doneRequest', {
                name: picked.name,
                site: site.name
            }));
        } else {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["assignExploitant"])(ctx, site.id, choice);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('assign.doneExploitant', {
                name: picked.name,
                site: site.name
            }));
        }
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
        open: true,
        onClose: onClose,
        size: "md",
        title: t(`assign.title.${mode}`),
        subtitle: `${site.name} · ${site.city}`,
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: onClose,
                    children: tc('actions.cancel')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 117,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    write: true,
                    type: "submit",
                    form: "site-assign",
                    children: t('assign.submit')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 117,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 117,
            columnNumber: 15
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            id: "site-assign",
            onSubmit: submit,
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "radiogroup",
                    "aria-label": t(`assign.title.${mode}`),
                    className: "flex flex-col gap-2",
                    children: options.map((o)=>{
                        const on = o.id === choice;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('flex gap-3 items-center px-3.5 py-3 rounded-[14px] cursor-pointer border', on ? 'bg-brand-soft border-2 border-brand' : 'bg-white border-line'),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "radio",
                                    name: "assignee",
                                    value: o.id,
                                    checked: on,
                                    onChange: ()=>setChoice(o.id),
                                    className: "w-[18px] h-[18px] accent-[#3f65ae]"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                                    lineNumber: 124,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "block text-[14px]",
                                            children: o.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SiteModals.jsx",
                                            lineNumber: 126,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[12px] text-muted",
                                            children: optionLine(t, o, o.id === currentId, countOf(o))
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SiteModals.jsx",
                                            lineNumber: 127,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                                    lineNumber: 125,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, o.id, true, {
                            fileName: "[project]/src/screens/sites/SiteModals.jsx",
                            lineNumber: 123,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "flex gap-2 items-center text-[13px] min-h-touch",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "checkbox",
                            checked: notifyPerson,
                            onChange: (e)=>setNotifyPerson(e.target.checked),
                            className: "w-[18px] h-[18px] accent-[#3f65ae]"
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SiteModals.jsx",
                            lineNumber: 134,
                            columnNumber: 11
                        }, this),
                        t(`assign.notify.${mode}`)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 133,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "m-0 text-[12px] text-muted",
                    children: t(`assign.hint.${mode}`)
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 118,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteModals.jsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
function DisableModal({ site, onClose }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [reason, setReason] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('ended');
    const submit = (e)=>{
        e.preventDefault();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deactivateSite"])(ctx, site.id, t(`disable.reasons.${reason}`));
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('disable.done', {
            name: site.name
        }));
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
        open: true,
        onClose: onClose,
        size: "md",
        title: t('disable.title'),
        subtitle: `${site.name} · ${site.city}`,
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: onClose,
                    children: tc('actions.cancel')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 157,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    write: true,
                    variant: "danger",
                    type: "submit",
                    form: "site-disable",
                    children: t('disable.submit')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 157,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 157,
            columnNumber: 15
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            id: "site-disable",
            onSubmit: submit,
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
                    tone: "danger",
                    children: t('disable.warning')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectField"], {
                    label: t('disable.reason'),
                    value: reason,
                    onChange: (e)=>setReason(e.target.value),
                    options: [
                        'ended',
                        'dismantled',
                        'other'
                    ].map((k)=>({
                            value: k,
                            label: t(`disable.reasons.${k}`)
                        }))
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/SiteModals.jsx",
                    lineNumber: 160,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/SiteModals.jsx",
            lineNumber: 158,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SiteModals.jsx",
        lineNumber: 156,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/SitesMap.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SitesMap,
    "pinPos",
    ()=>pinPos
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/mapArt.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)");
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
const ZMIN = 1;
const ZMAX = 3;
const pinPos = (id, i = 0)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_PINS"][id] || [
        30 + i * 17 % 40,
        30 + i * 23 % 40
    ];
function SitesMap({ rows, role }) {
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const lng = i18n.language?.slice(0, 2) || 'fr';
    const [selId, setSelId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('maison-korba');
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const sel = rows.find((r)=>r.id === selId) || rows[0];
    const [cx0, cy0] = sel ? pinPos(sel.id, rows.indexOf(sel)) : [
        50,
        50
    ];
    const [ox, oy] = zoom > 1 ? [
        cx0,
        cy0
    ] : [
        50,
        50
    ];
    // a point at (x, y) % is drawn at 50 + zoom × (x − origin) %
    const at = (x, y)=>[
            50 + zoom * (x - ox),
            50 + zoom * (y - oy)
        ];
    const legend = [
        'ok',
        'fault',
        'offline',
        'commissioning',
        'disabled'
    ].map((k)=>({
            k,
            n: rows.filter((r)=>r.status === k).length
        })).filter((l)=>l.n > 0 || l.k !== 'disabled');
    if (!sel) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap gap-5 items-start",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "glass p-3 min-w-0 flex-[3_1_600px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative rounded-[14px] overflow-hidden bg-[#cfe6f5]",
                    style: {
                        aspectRatio: '900 / 716'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 900 716",
                            width: "100%",
                            height: "100%",
                            role: "img",
                            "aria-label": t('map.aria'),
                            style: {
                                transformOrigin: `${ox}% ${oy}%`,
                                transform: `translate(${50 - ox}%, ${50 - oy}%) scale(${zoom})`,
                                transition: 'transform .2s'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CapBonArt"], {}, void 0, false, {
                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                lineNumber: 35,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this),
                        rows.map((r, i)=>{
                            const on = r.id === sel.id;
                            const [px, py] = at(...pinPos(r.id, i));
                            if (px < -5 || px > 105 || py < -5 || py > 105) return null;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setSelId(r.id),
                                "aria-label": `${r.name}, ${t(`status.${r.status}`)}`,
                                "aria-pressed": on,
                                className: "absolute flex flex-col items-center p-0 border-0 bg-transparent cursor-pointer",
                                style: {
                                    left: `${px}%`,
                                    top: `${py}%`,
                                    transform: 'translate(-50%,-100%)',
                                    zIndex: on ? 5 : 2
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bg-white text-ink rounded-[10px] px-2 py-1 text-[12px] font-bold whitespace-nowrap shadow-[0_4px_12px_rgba(13,24,50,.2)]",
                                        style: {
                                            border: `2px solid ${on ? '#3f65ae' : 'transparent'}`
                                        },
                                        children: r.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 44,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        "aria-hidden": "true",
                                        width: on ? 38 : 30,
                                        height: on ? 50 : 40,
                                        viewBox: "0 0 30 40",
                                        className: "mt-[3px]",
                                        style: {
                                            filter: 'drop-shadow(0 5px 6px rgba(13,24,50,.35))'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M15 39C15 39 28 24 28 14A13 13 0 1 0 2 14C2 24 15 39 15 39Z",
                                                fill: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"][r.status],
                                                stroke: "#fff",
                                                strokeWidth: "2.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                                lineNumber: 46,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "15",
                                                cy: "14",
                                                r: "5",
                                                fill: "#fff"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                                lineNumber: 47,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 45,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, r.id, true, {
                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                lineNumber: 42,
                                columnNumber: 15
                            }, this);
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute end-3 bottom-3 flex flex-col rounded-chip overflow-hidden shadow-[0_4px_14px_rgba(13,24,50,.18)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": t('map.zoomIn'),
                                    disabled: zoom >= ZMAX,
                                    onClick: ()=>setZoom((z)=>Math.min(ZMAX, z + 0.5)),
                                    className: "w-9 h-9 min-w-[36px] border-0 bg-white text-[18px] font-bold cursor-pointer border-b border-line disabled:opacity-40",
                                    children: "+"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": t('map.zoomOut'),
                                    disabled: zoom <= ZMIN,
                                    onClick: ()=>setZoom((z)=>Math.max(ZMIN, z - 0.5)),
                                    className: "w-9 h-9 min-w-[36px] border-0 bg-white text-[18px] font-bold cursor-pointer disabled:opacity-40",
                                    children: "−"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                    lineNumber: 54,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute start-3 top-3 flex flex-wrap gap-2.5 bg-white/[.92] rounded-chip px-3 py-2 text-[12px] shadow-[0_4px_14px_rgba(13,24,50,.12)]",
                            children: legend.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-2.5 h-2.5 rounded-full",
                                            style: {
                                                background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"][l.k]
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                            lineNumber: 58,
                                            columnNumber: 76
                                        }, this),
                                        t(`status.${l.k}`),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: l.n
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                            lineNumber: 58,
                                            columnNumber: 184
                                        }, this)
                                    ]
                                }, l.k, true, {
                                    fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                    lineNumber: 58,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute start-3 bottom-2.5 text-[11px] text-ink-2 bg-white/80 px-2 py-0.5 rounded-lg",
                            children: t('map.caption')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/SitesMap.jsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "flex-[1_1_300px] min-w-0 flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "glass p-5 flex flex-col gap-3",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between gap-2 items-start",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "m-0 text-[19px] font-extrabold",
                                                children: sel.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                                lineNumber: 68,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[13px] text-muted",
                                                children: [
                                                    sel.city,
                                                    " · ",
                                                    sel.client
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                                lineNumber: 68,
                                                columnNumber: 80
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                        status: sel.status,
                                        className: "!font-bold",
                                        children: t(`status.${sel.status}`)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 69,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2 text-[13px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('map.power')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 72,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0 font-semibold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(sel.kwc, 0, lng),
                                                    " kWc"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                                lineNumber: 72,
                                                columnNumber: 95
                                            }, this),
                                            " · ",
                                            t(`phase.${sel.phase === 'Triphasé' ? 'three' : 'single'}`)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 72,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('map.prodToday')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 73,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0 font-semibold",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(sel) === null ? '—' : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(sel), 1, lng)} kWh`
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                            lineNumber: 73,
                                            columnNumber: 99
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 73,
                                        columnNumber: 65
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('list.cols.last')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 74,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0 font-semibold",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: sel.last
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                            lineNumber: 74,
                                            columnNumber: 100
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 74,
                                        columnNumber: 66
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: t('list.cols.quality')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 75,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "m-0 font-bold",
                                        style: {
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QUALITY_COLOR"][sel.quality]
                                        },
                                        children: t(`quality.${sel.quality}`)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 75,
                                        columnNumber: 69
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteHref"])(role, sel.id),
                                        className: "!h-[42px]",
                                        children: t('map.open')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 78,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])(role, 'energie', `?site=${sel.id}`),
                                        className: "h-[42px] px-4 rounded-field border border-[#d8dfeb] text-ink font-semibold no-underline inline-flex items-center hover:bg-[#f6f8fc]",
                                        children: t('map.energy')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 79,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "glass p-2",
                        "aria-label": t('map.listLabel'),
                        children: rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setSelId(r.id),
                                "aria-pressed": r.id === sel.id,
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cx"])('w-full flex items-center gap-2.5 px-3 py-2.5 border-0 rounded-chip text-[13px] text-start cursor-pointer text-ink min-h-[44px]', r.id === sel.id ? 'bg-brand-soft' : 'bg-transparent hover:bg-white/60'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2.5 h-2.5 rounded-full flex-none",
                                        style: {
                                            background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"][r.status]
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 86,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex-1 font-semibold",
                                        children: r.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-muted",
                                        children: r.city
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                        lineNumber: 88,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, r.id, true, {
                                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesMap.jsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/SitesMap.jsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SitesMap.jsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/SitesPage.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SitesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-ssr] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-ssr] (ecmascript) <export default as ExportMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__ = __turbopack_context__.i("[project]/src/components/ui/FilterSelect.jsx [app-ssr] (ecmascript) <export default as FilterSelect>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-ssr] (ecmascript) <export default as Notice>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.jsx [app-ssr] (ecmascript) <export default as PageHeader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchInput$3e$__ = __turbopack_context__.i("[project]/src/components/ui/SearchInput.jsx [app-ssr] (ecmascript) <export default as SearchInput>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Tabs.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-ssr] (ecmascript) <export default as Skeleton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/SiteModals.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SitesMap$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/SitesMap.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)");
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
function SitesPage({ role }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [vue, setVue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('vue', 'liste');
    const [etat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('etat');
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [f, setF] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        status: 'all',
        client: 'all',
        phase: 'all',
        exploitant: 'all'
    });
    const [modal, setModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null); // { kind, id }
    const [all] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('sites');
    const perimeter = ctx.perimeter;
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rowsOf"])(perimeter), [
        perimeter
    ]);
    const shown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["filterRows"])(rows, {
            q,
            ...f
        }), [
        rows,
        q,
        f
    ]);
    const isMap = vue === 'carte';
    const target = modal ? all.find((s)=>s.id === modal.id) : null;
    const set = (k)=>(v)=>setF((x)=>({
                    ...x,
                    [k]: v
                }));
    const opt = (v, label)=>({
            value: v,
            label
        });
    const statusOptions = [
        opt('all', t('filters.all')),
        ...[
            'ok',
            'fault',
            'offline',
            'commissioning',
            'disabled'
        ].map((k)=>opt(k, t(`status.${k}`)))
    ];
    const clientOptions = [
        opt('all', t('filters.all')),
        ...[
            ...new Set(rows.map((r)=>r.client))
        ].map((c)=>opt(c, c))
    ];
    const phaseOptions = [
        opt('all', t('filters.all')),
        ...[
            'Monophasé',
            'Triphasé'
        ].map((p)=>opt(p, t(`phase.${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseKey"])(p)}`)))
    ];
    const exploitantOptions = [
        opt('all', t('filters.all')),
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EXPLOITANTS"].filter((e)=>rows.some((r)=>r.exploitantId === e.id)).map((e)=>opt(e.id, e.name))
    ];
    const rowActions = (r)=>{
        const items = [
            {
                label: t('menu.open'),
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteHref"])(role, r.id)
            },
            {
                label: t('menu.energy'),
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])(role, 'energie', `?site=${r.id}`)
            },
            {
                label: t('menu.tickets'),
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])(role, 'tickets', `?site=${r.id}`)
            },
            {
                label: t('menu.sources'),
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteHref"])(role, r.id, '?verification=ouvert')
            },
            {
                separator: true
            },
            {
                label: t(role === 'exploitant' ? 'menu.editInfo' : 'menu.edit'),
                write: true,
                onClick: ()=>setModal({
                        kind: 'edit',
                        id: r.id
                    })
            }
        ];
        if (role === 'admin') {
            items.push({
                label: t('menu.assignExploitant'),
                write: true,
                onClick: ()=>setModal({
                        kind: 'assign',
                        id: r.id
                    })
            }, {
                separator: true
            });
            items.push(r.status === 'disabled' ? {
                label: t('menu.reactivate'),
                write: true,
                onClick: ()=>{
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reactivateSite"])(ctx, r.id);
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('menu.reactivated', {
                        name: r.name
                    }));
                }
            } : {
                label: t('menu.disable'),
                danger: true,
                write: true,
                onClick: ()=>setModal({
                        kind: 'off',
                        id: r.id
                    })
            });
        } else {
            items.push({
                label: t(role === 'exploitant' ? 'menu.assignTechnician' : 'menu.requestIntervention'),
                write: true,
                onClick: ()=>setModal({
                        kind: 'assign',
                        id: r.id
                    })
            });
        }
        return items;
    };
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                id: 'name',
                header: t('list.cols.site'),
                accessorFn: (r)=>r.name,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteHref"])(role, r.id),
                                className: "font-semibold text-ink no-underline hover:underline",
                                children: r.name
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                                lineNumber: 67,
                                columnNumber: 46
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[12px] text-muted",
                                children: r.city
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                                lineNumber: 67,
                                columnNumber: 159
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 67,
                        columnNumber: 44
                    }, this)
            },
            {
                id: 'client',
                header: t('list.cols.client'),
                accessorFn: (r)=>r.client
            },
            {
                id: 'kwc',
                header: t('list.cols.power'),
                accessorFn: (r)=>r.kwc,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(r.kwc, 0, lng),
                            " kWc"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 69,
                        columnNumber: 110
                    }, this)
            },
            {
                id: 'phase',
                header: t('list.cols.phase'),
                accessorFn: (r)=>r.phase,
                cell: ({ row: { original: r } })=>t(`phase.${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseKey"])(r.phase)}`)
            },
            {
                id: 'status',
                header: t('list.cols.status'),
                accessorFn: (r)=>t(`status.${r.status}`),
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                        status: r.status,
                        children: t(`status.${r.status}`)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 72,
                        columnNumber: 43
                    }, this)
            },
            {
                id: 'prod',
                header: t('list.cols.prod'),
                meta: {
                    num: true
                },
                accessorFn: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(r),
                cell: ({ row: { original: r } })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(r) === null ? '—' : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(r), 1, lng),
                            " kWh"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 74,
                        columnNumber: 71
                    }, this)
            },
            {
                id: 'last',
                header: t('list.cols.last'),
                accessorFn: (r)=>r.last,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: r.last
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 75,
                        columnNumber: 111
                    }, this)
            },
            {
                id: 'quality',
                header: t('list.cols.quality'),
                accessorFn: (r)=>t(`quality.${r.quality}`),
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[12px] font-semibold",
                        style: {
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QUALITY_COLOR"][r.quality]
                        },
                        children: t(`quality.${r.quality}`)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 77,
                        columnNumber: 43
                    }, this)
            }
        ], [
        t,
        role,
        lng
    ]);
    const getCsv = ()=>({
            columns: [
                {
                    label: t('list.cols.site'),
                    value: (r)=>r.name
                },
                {
                    label: t('csv.city'),
                    value: (r)=>r.city
                },
                {
                    label: t('list.cols.client'),
                    value: (r)=>r.client
                },
                {
                    label: t('csv.kwc'),
                    value: (r)=>r.kwc
                },
                {
                    label: t('list.cols.phase'),
                    value: (r)=>t(`phase.${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseKey"])(r.phase)}`)
                },
                {
                    label: t('list.cols.status'),
                    value: (r)=>t(`status.${r.status}`)
                },
                {
                    label: t('csv.prod'),
                    value: (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(r)
                },
                {
                    label: t('list.cols.last'),
                    value: (r)=>r.last
                },
                {
                    label: t('list.cols.quality'),
                    value: (r)=>t(`quality.${r.quality}`)
                }
            ],
            rows: shown
        });
    const add = role === 'admin' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
        write: true,
        onClick: ()=>setModal({
                kind: 'create'
            }),
        children: t('list.add')
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 90,
        columnNumber: 7
    }, this) : role === 'installateur' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])('installateur', 'sites/nouveau'),
        children: t('list.create')
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 91,
        columnNumber: 33
    }, this) : null;
    let body;
    if (etat === 'chargement') body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass p-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
            lines: 6,
            label: tc('states.loading')
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SitesPage.jsx",
            lineNumber: 94,
            columnNumber: 64
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 94,
        columnNumber: 37
    }, this);
    else if (etat === 'erreur') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Notice$3e$__["Notice"], {
            tone: "danger",
            action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                variant: "secondary",
                size: "sm",
                onClick: ()=>window.location.assign(window.location.pathname),
                children: tc('actions.retry')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 96,
                columnNumber: 42
            }, this),
            children: t('list.error')
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SitesPage.jsx",
            lineNumber: 96,
            columnNumber: 12
        }, this);
    } else if (etat === 'vide' || !rows.length) {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "glass",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                icon: "panel",
                title: t('list.emptyTitle'),
                action: add,
                children: t(role === 'installateur' ? 'list.emptyInstaller' : 'list.emptyHint')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 98,
                columnNumber: 35
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SitesPage.jsx",
            lineNumber: 98,
            columnNumber: 12
        }, this);
    } else if (isMap) body = shown.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SitesMap$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        rows: shown,
        role: role
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 99,
        columnNumber: 43
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
            icon: "search",
            title: tc('table.empty'),
            children: tc('table.emptyHint')
        }, void 0, false, {
            fileName: "[project]/src/screens/sites/SitesPage.jsx",
            lineNumber: 99,
            columnNumber: 106
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 99,
        columnNumber: 83
    }, this);
    else body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
        columns: columns,
        data: shown,
        getRowId: (r)=>r.id,
        pageSize: 10,
        rowActions: rowActions,
        rowName: (r)=>r.name,
        caption: t('list.title')
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 100,
        columnNumber: 15
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__["PageHeader"], {
                title: t('list.title'),
                count: rows.length,
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Segmented"], {
                            label: t('view.label'),
                            value: isMap ? 'carte' : 'liste',
                            onChange: (v)=>setVue(v === 'carte' ? 'carte' : ''),
                            options: [
                                {
                                    value: 'liste',
                                    label: t('view.list')
                                },
                                {
                                    value: 'carte',
                                    label: t('view.map')
                                }
                            ]
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SitesPage.jsx",
                            lineNumber: 107,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExportMenu$3e$__["ExportMenu"], {
                            filename: "sites",
                            formats: [
                                'xlsx',
                                'csv'
                            ],
                            entity: "Sites",
                            getCsv: getCsv,
                            excelHint: t('list.excelHint')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/SitesPage.jsx",
                            lineNumber: 108,
                            columnNumber: 13
                        }, this),
                        add
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/SitesPage.jsx",
                    lineNumber: 106,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchInput$3e$__["SearchInput"], {
                        value: q,
                        onChange: setQ,
                        label: t('list.searchLabel'),
                        placeholder: t('list.searchPlaceholder')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('filters.status'),
                        showValue: true,
                        value: f.status,
                        onChange: set('status'),
                        options: statusOptions
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('filters.client'),
                        value: f.client,
                        onChange: set('client'),
                        options: clientOptions
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('filters.phase'),
                        value: f.phase,
                        onChange: set('phase'),
                        options: phaseOptions
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilterSelect$3e$__["FilterSelect"], {
                        label: t('filters.exploitant'),
                        value: f.exploitant,
                        onChange: set('exploitant'),
                        options: exploitantOptions
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/SitesPage.jsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            body,
            modal?.kind === 'edit' && target ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EditSiteModal"], {
                site: target,
                onClose: ()=>setModal(null)
            }, modal.id, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 120,
                columnNumber: 43
            }, this) : null,
            modal?.kind === 'assign' && target ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AssignModal"], {
                site: target,
                role: role,
                onClose: ()=>setModal(null)
            }, modal.id, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 121,
                columnNumber: 45
            }, this) : null,
            modal?.kind === 'off' && target ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DisableModal"], {
                site: target,
                onClose: ()=>setModal(null)
            }, modal.id, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 122,
                columnNumber: 42
            }, this) : null,
            modal?.kind === 'create' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$SiteModals$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CreateSiteModal"], {
                onClose: ()=>setModal(null)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/SitesPage.jsx",
                lineNumber: 123,
                columnNumber: 35
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/SitesPage.jsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/TechSitesPage.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TechSitesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Modal.jsx [app-ssr] (ecmascript) <export default as Modal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$technicien$2f$TechHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/technicien/TechHeader.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/mapArt.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)");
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
const BADGE = {
    danger: [
        '#fff0f1',
        '#c3454e'
    ],
    warn: [
        '#fff5e6',
        '#a8661a'
    ],
    info: [
        '#edf3ff',
        '#3f65ae'
    ]
};
const px = (p)=>[
        p[0] / 100 * 900,
        p[1] / 100 * 716
    ];
function TechSitesPage() {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [all] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('sites');
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [sheet, setSheet] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const orgId = ctx.org?.id;
    const orgSites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>all.filter((s)=>s.orgId === orgId), [
        all,
        orgId
    ]);
    const mine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rowsOf"])(ctx.perimeter).sort((a, b)=>{
            const ia = a.ext.tech.intervention?.time || '99:99';
            const ib = b.ext.tech.intervention?.time || '99:99';
            return ia === ib ? (a.ext.tech.km ?? 1e9) - (b.ext.tech.km ?? 1e9) : ia.localeCompare(ib);
        }), [
        ctx.perimeter
    ]);
    const shown = mine.filter((r)=>!q.trim() || `${r.name} ${r.city}`.toLowerCase().includes(q.trim().toLowerCase()));
    const next = mine.find((r)=>r.ext.tech.intervention);
    const route = (r)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].info(t('tech.routeToast', {
            name: r.name
        }));
    const timeOf = (r)=>String(r.last).slice(-5);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$technicien$2f$TechHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                kicker: t('tech.kicker', {
                    org: ctx.org?.name,
                    count: orgSites.length
                }),
                title: t('tech.title')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-4 pt-4 pb-[14px] flex flex-col gap-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "glass !rounded-[18px] p-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-[14px] overflow-hidden bg-[#cfe6f5]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 900 716",
                                    width: "100%",
                                    role: "img",
                                    "aria-label": t('tech.mapAria'),
                                    className: "block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$mapArt$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CapBonArt"], {}, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this),
                                        orgSites.map((s)=>{
                                            const [x, y] = px(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_PINS"][s.id] || [
                                                50,
                                                50
                                            ]);
                                            const big = next?.id === s.id;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: x,
                                                cy: y,
                                                r: big ? 22 : 16,
                                                fill: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"][s.status],
                                                stroke: "#fff",
                                                strokeWidth: "6"
                                            }, s.id, false, {
                                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                                lineNumber: 54,
                                                columnNumber: 24
                                            }, this);
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: px(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_ME"])[0],
                                            cy: px(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_ME"])[1],
                                            r: "14",
                                            fill: "#3f65ae",
                                            stroke: "#fff",
                                            strokeWidth: "6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 56,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: px(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_ME"])[0],
                                            cy: px(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAP_ME"])[1],
                                            r: "34",
                                            fill: "#3f65ae",
                                            opacity: ".18"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "m-0 list-none flex flex-wrap gap-2.5 text-[11px] px-2 pt-2 pb-1",
                                style: {
                                    padding: '8px 8px 4px'
                                },
                                children: [
                                    [
                                        '#3f65ae',
                                        t('tech.you')
                                    ],
                                    [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"].fault,
                                        t('status.fault')
                                    ],
                                    [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"].offline,
                                        t('status.offline')
                                    ],
                                    [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"].ok,
                                        t('status.ok')
                                    ]
                                ].map(([c, l])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "inline-flex items-center gap-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-[9px] h-[9px] rounded-full",
                                                style: {
                                                    background: c
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                                lineNumber: 62,
                                                columnNumber: 72
                                            }, this),
                                            l
                                        ]
                                    }, l, true, {
                                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                        lineNumber: 62,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only-abs",
                                children: t('tech.searchLabel')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "search",
                                value: q,
                                onChange: (e)=>setQ(e.target.value),
                                placeholder: t('tech.searchPlaceholder'),
                                className: "w-full h-[46px] px-3.5 rounded-field border border-ink/10 bg-white/80 text-[14px] box-border"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    !mine.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                            icon: "pin",
                            title: t('tech.emptyTitle'),
                            children: t('tech.emptyHint', {
                                org: ctx.org?.name
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 73,
                            columnNumber: 48
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                        lineNumber: 73,
                        columnNumber: 25
                    }, this) : null,
                    mine.length && !shown.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                            icon: "search",
                            title: tc('table.empty'),
                            children: tc('table.emptyHint')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 74,
                            columnNumber: 64
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                        lineNumber: 74,
                        columnNumber: 41
                    }, this) : null,
                    shown.map((r)=>{
                        const iv = r.ext.tech.intervention;
                        const badge = iv ? [
                            BADGE[iv.tone],
                            t('tech.intervention', {
                                time: iv.time
                            })
                        ] : r.ext.tech.mes ? [
                            BADGE.info,
                            t('tech.mes', {
                                date: r.ext.tech.mes
                            })
                        ] : null;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "glass !rounded-[18px] !p-3.5 flex flex-col gap-2",
                            "aria-label": r.name,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-3 h-3 rounded-full flex-none",
                                            style: {
                                                background: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_COLOR"][r.status]
                                            },
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 81,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "m-0 text-[15px] font-bold",
                                                    children: r.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                                    lineNumber: 83,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[12px] text-muted",
                                                    children: [
                                                        r.city,
                                                        r.ext.tech.km != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                " · ",
                                                                t('tech.km', {
                                                                    km: r.ext.tech.km
                                                                })
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                                            lineNumber: 84,
                                                            columnNumber: 92
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                                    lineNumber: 84,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 82,
                                            columnNumber: 17
                                        }, this),
                                        badge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[11px] font-bold rounded-[10px] px-2 py-[3px] whitespace-nowrap",
                                            style: {
                                                background: badge[0][0],
                                                color: badge[0][1]
                                            },
                                            children: badge[1]
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 86,
                                            columnNumber: 26
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 80,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[13px] text-ink-2",
                                    children: t('tech.statusLine', {
                                        status: t(`status.${r.status}`),
                                        time: timeOf(r)
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 88,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                            onClick: ()=>route(r),
                                            className: "flex-1 !rounded-chip !font-bold",
                                            "aria-label": `${t('tech.route')} — ${r.name}`,
                                            children: t('tech.route')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 90,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                            variant: "secondary",
                                            onClick: ()=>setSheet(r),
                                            className: "flex-1 !rounded-chip !font-semibold !text-[14px]",
                                            "aria-label": `${t('tech.file')} — ${r.name}`,
                                            children: t('tech.file')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 91,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 89,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, r.id, true, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            sheet ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
                open: true,
                onClose: ()=>setSheet(null),
                size: "sm",
                title: sheet.name,
                subtitle: `${sheet.city} · ${sheet.client}`,
                footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            variant: "secondary",
                            onClick: ()=>setSheet(null),
                            children: t('file.close')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 100,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            onClick: ()=>route(sheet),
                            children: t('tech.route')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 100,
                            columnNumber: 106
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                    lineNumber: 100,
                    columnNumber: 19
                }, this),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                status: sheet.status,
                                children: t(`status.${sheet.status}`)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                lineNumber: 102,
                                columnNumber: 18
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 102,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                            className: "m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2 text-[13px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    className: "text-muted",
                                    children: t('map.power')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    className: "m-0 font-semibold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(sheet.kwc, 0, lng),
                                                " kWc"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                            lineNumber: 104,
                                            columnNumber: 97
                                        }, this),
                                        " · ",
                                        t(`phase.${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseKey"])(sheet.phase)}`)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 104,
                                    columnNumber: 63
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    className: "text-muted",
                                    children: t('map.prodToday')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 105,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    className: "m-0 font-semibold",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(sheet) === null ? '—' : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prodOf"])(sheet), 1, lng)} kWh`
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                        lineNumber: 105,
                                        columnNumber: 101
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 105,
                                    columnNumber: 67
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    className: "text-muted",
                                    children: t('list.cols.last')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 106,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    className: "m-0 font-semibold",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: sheet.last
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                        lineNumber: 106,
                                        columnNumber: 102
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 106,
                                    columnNumber: 68
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    className: "text-muted",
                                    children: t('list.cols.quality')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    className: "m-0 font-bold",
                                    style: {
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QUALITY_COLOR"][sheet.quality]
                                    },
                                    children: t(`quality.${sheet.quality}`)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 107,
                                    columnNumber: 71
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    className: "text-muted",
                                    children: t('file.access')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 108,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    className: "m-0 font-semibold",
                                    children: sheet.ext.access ? t(`data.access.${sheet.ext.access}`) : '—'
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                                    lineNumber: 108,
                                    columnNumber: 65
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                            lineNumber: 103,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                    lineNumber: 101,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
                lineNumber: 99,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/TechSitesPage.jsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/VerifyDrawer.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>VerifyDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Drawer$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Drawer.jsx [app-ssr] (ecmascript) <export default as Drawer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-ssr] (ecmascript) <export default as Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteChecks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteChecks.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const SUMMARY = {
    ok: [
        '#e9f8f2',
        '#11724f'
    ],
    ko: [
        '#fff0f1',
        '#9b2d35'
    ],
    warn: [
        '#fff5e6',
        '#8a5414'
    ]
};
function VerifyDrawer({ site, role, target, run, onRerun, onClose }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const { lng } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    if (!target) return null;
    const chk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteChecks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildCheck"])({
        t,
        lng,
        site,
        target,
        run
    });
    const [bg, fg] = SUMMARY[chk.tone];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Drawer$3e$__["Drawer"], {
        open: true,
        onClose: onClose,
        width: 460,
        header: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-3 px-[22px] pt-[22px] pb-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-[12px] font-bold text-muted",
                            children: t('check.eyebrow')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 24,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                            as: "h2",
                            className: "m-0 text-[20px] font-extrabold leading-7",
                            children: chk.title
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 25,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-[13px] text-th",
                            children: chk.sub
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 26,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                    lineNumber: 23,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: onClose,
                    "aria-label": tc('actions.close'),
                    className: "w-10 h-10 min-w-touch rounded-chip border border-line bg-white text-[18px] cursor-pointer",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__["Icon"], {
                        name: "close",
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                        lineNumber: 28,
                        columnNumber: 186
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                    lineNumber: 28,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
            lineNumber: 22,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3.5 px-[22px] pt-3 pb-[18px]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "status",
                    className: "flex items-center justify-between gap-2 rounded-field px-3.5 py-3 text-[15px] font-extrabold",
                    style: {
                        background: bg,
                        color: fg
                    },
                    children: [
                        chk.summary,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[12px] font-semibold",
                            children: t('check.at', {
                                time: chk.time
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 33,
                            columnNumber: 24
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "m-0 p-0 list-none flex flex-col",
                    children: chk.items.map((it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "flex gap-3 py-[11px] border-b border-line-2 last:border-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "w-[26px] h-[26px] rounded-full flex-none flex items-center justify-center text-[13px] font-extrabold",
                                    style: {
                                        background: it.bg,
                                        color: it.fg
                                    },
                                    children: it.icon
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                                    lineNumber: 38,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex flex-col gap-0.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "text-[14px]",
                                            children: it.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                                            lineNumber: 39,
                                            columnNumber: 55
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[13px] text-ink-2",
                                            children: it.detail
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                                            lineNumber: 39,
                                            columnNumber: 106
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                                    lineNumber: 39,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, it.key, true, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 37,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "m-0 text-[12px] text-muted",
                    children: t('check.readOnlyNote')
                }, void 0, false, {
                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            variant: "secondary",
                            onClick: onRerun,
                            children: t('check.rerun')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this),
                        chk.hasIssue ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$siteModel$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roleHref"])(role, 'tickets', `?site=${site.id}`),
                            children: t('check.createTicket')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                            lineNumber: 46,
                            columnNumber: 27
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
            lineNumber: 31,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/sites/VerifyDrawer.jsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/mapArt.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CapBonArt",
    ()=>CapBonArt,
    "PlanArt",
    ()=>PlanArt,
    "SatArt",
    ()=>SatArt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Illustrative map drawings copied from the design (no tiles, no external provider, no real URL).
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function CapBonArt() {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    const sea = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])().replace(/:/g, '');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                    id: sea,
                    width: "14",
                    height: "14",
                    patternUnits: "userSpaceOnUse",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            width: "14",
                            height: "14",
                            fill: "#cfe6f5"
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/mapArt.jsx",
                            lineNumber: 12,
                            columnNumber: 82
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M0 10 q3.5 -3 7 0 t7 0",
                            fill: "none",
                            stroke: "#bfdcef",
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/src/screens/sites/mapArt.jsx",
                            lineNumber: 12,
                            columnNumber: 128
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/sites/mapArt.jsx",
                    lineNumber: 12,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 12,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "900",
                height: "716",
                fill: `url(#${sea})`
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 13,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 205 L106 245 L180 266 L245 245 L311 184 L393 92 L491 0 L573 -41 L655 -82 L695 -102 L736 -41 L753 31 L736 113 L712 164 L655 225 L605 307 L556 389 L507 471 L450 532 L393 573 L335 598 L286 624 L229 665 L164 696 L82 716 L0 716 Z",
                fill: "#eef1e6",
                stroke: "#f4e3b5",
                strokeWidth: "5",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 14,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 205 L106 245 L180 266 L245 245 L311 184 L393 92 L491 0 L573 -41 L655 -82 L695 -102 L736 -41 L753 31 L736 113 L712 164 L655 225 L605 307 L556 389 L507 471 L450 532 L393 573 L335 598 L286 624 L229 665 L164 696 L82 716 L0 716 Z",
                fill: "none",
                stroke: "#d9dfcf",
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 15,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 368 L245 389 L344 542 L434 532 L540 409 L646 215 L728 133",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "7",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 16,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 368 L245 389 L344 542 L434 532 L540 409 L646 215 L728 133",
                fill: "none",
                stroke: "#f3d27a",
                strokeWidth: "3.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 16,
                columnNumber: 165
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M245 389 L237 286 L180 266",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "7",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 16,
                columnNumber: 330
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M245 389 L237 286 L180 266",
                fill: "none",
                stroke: "#f3d27a",
                strokeWidth: "3.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 16,
                columnNumber: 456
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 573 L335 593 L434 532",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "7",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 16,
                columnNumber: 587
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 573 L335 593 L434 532",
                fill: "none",
                stroke: "#f3d27a",
                strokeWidth: "3.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 16,
                columnNumber: 711
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "33",
                y: "184",
                fontSize: "14",
                fill: "#6b7a5a",
                fontStyle: "normal",
                fontWeight: "600",
                textAnchor: "middle",
                children: t('map.tunis')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 17,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "229",
                y: "82",
                fontSize: "16",
                fill: "#4b84ad",
                fontStyle: "italic",
                fontWeight: "600",
                textAnchor: "middle",
                children: t('map.gulfTunis')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 17,
                columnNumber: 134
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "540",
                y: "593",
                fontSize: "16",
                fill: "#4b84ad",
                fontStyle: "italic",
                fontWeight: "600",
                textAnchor: "middle",
                children: t('map.gulfHammamet')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 17,
                columnNumber: 267
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "614",
                y: "31",
                fontSize: "14",
                fill: "#6b7a5a",
                fontStyle: "normal",
                fontWeight: "600",
                textAnchor: "middle",
                children: t('map.capBon')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 17,
                columnNumber: 404
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/mapArt.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
function PlanArt({ street, city, sea }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('sites');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "900",
                height: "340",
                fill: "#eef1ea"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330 L900 340 L0 340 Z",
                fill: "#aad3ea"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330",
                fill: "none",
                stroke: "#f4e9c9",
                strokeWidth: "10"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "60",
                y: "40",
                width: "150",
                height: "80",
                rx: "10",
                fill: "#d9ecd2"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "600",
                y: "30",
                width: "190",
                height: "96",
                rx: "12",
                fill: "#d9ecd2"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 30,
                columnNumber: 76
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "250",
                y: "150",
                width: "70",
                height: "50",
                rx: "6",
                fill: "#e4e1db"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "520",
                y: "170",
                width: "90",
                height: "50",
                rx: "6",
                fill: "#e4e1db"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 31,
                columnNumber: 76
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "120",
                y: "160",
                width: "80",
                height: "44",
                rx: "6",
                fill: "#e4e1db"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 31,
                columnNumber: 145
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "700",
                y: "170",
                width: "110",
                height: "60",
                rx: "6",
                fill: "#e4e1db"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 31,
                columnNumber: 214
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "452",
                y: "148",
                width: "64",
                height: "56",
                rx: "6",
                fill: "#c9d6ee",
                stroke: "#3f65ae",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 31,
                columnNumber: 284
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 222 C200 214 400 232 600 246 S800 266 900 270",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "16"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 222 C200 214 400 232 600 246 S800 266 900 270",
                fill: "none",
                stroke: "#f7d774",
                strokeWidth: "10"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 120 C220 128 420 120 900 104",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "12"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M430 0 C440 80 450 160 470 238",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "9"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M230 0 C240 70 236 150 250 226",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "7"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M690 0 C680 80 690 170 700 256",
                fill: "none",
                stroke: "#fff",
                strokeWidth: "7"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 36,
                columnNumber: 92
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "70",
                y: "214",
                fontSize: "13",
                fill: "#7a6a2e",
                fontWeight: "600",
                children: street
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "560",
                y: "96",
                fontSize: "12",
                fill: "#5c7a52",
                children: t('map.park')
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "40",
                y: "112",
                fontSize: "15",
                fill: "#4a5670",
                fontWeight: "700",
                children: city
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "560",
                y: "314",
                fontSize: "14",
                fill: "#3f7fa6",
                fontStyle: "italic",
                children: sea
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/mapArt.jsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function SatArt() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "900",
                height: "340",
                fill: "#6f7a55"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "20",
                width: "200",
                height: "110",
                fill: "#4f6a3a"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "590",
                y: "20",
                width: "220",
                height: "110",
                fill: "#526d3c"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 50,
                columnNumber: 69
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "300",
                y: "30",
                width: "110",
                height: "70",
                fill: "#8c8a6c"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 50,
                columnNumber: 132
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330 L900 340 L0 340 Z",
                fill: "#1f5a7a"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 250 C140 236 260 262 380 270 C520 280 640 300 760 318 L900 330",
                fill: "none",
                stroke: "#d8c99a",
                strokeWidth: "12"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 222 C200 214 400 232 600 246 S800 266 900 270",
                fill: "none",
                stroke: "#9a9888",
                strokeWidth: "12"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M0 120 C220 128 420 120 900 104",
                fill: "none",
                stroke: "#9a9888",
                strokeWidth: "9"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M430 0 C440 80 450 160 470 238",
                fill: "none",
                stroke: "#9a9888",
                strokeWidth: "7"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                fill: "#e9e2d0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "120",
                        y: "158",
                        width: "70",
                        height: "42"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 56,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "250",
                        y: "150",
                        width: "62",
                        height: "46"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 56,
                        columnNumber: 72
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "520",
                        y: "168",
                        width: "84",
                        height: "48"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 56,
                        columnNumber: 119
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "700",
                        y: "172",
                        width: "104",
                        height: "54"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 56,
                        columnNumber: 166
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "330",
                        y: "160",
                        width: "40",
                        height: "34"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 56,
                        columnNumber: 214
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "452",
                y: "148",
                width: "64",
                height: "56",
                fill: "#efe7d4"
            }, void 0, false, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                fill: "#23365e",
                stroke: "#7d93c4",
                strokeWidth: ".8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "458",
                        y: "154",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 59
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "472",
                        y: "154",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 106
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "486",
                        y: "154",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 153
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "500",
                        y: "154",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 200
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "458",
                        y: "177",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 247
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "472",
                        y: "177",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 294
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "486",
                        y: "177",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 341
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "500",
                        y: "177",
                        width: "12",
                        height: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 58,
                        columnNumber: 388
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                fill: "#3f5c2e",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "420",
                        cy: "150",
                        r: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 59,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "540",
                        cy: "140",
                        r: "9"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 59,
                        columnNumber: 60
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "210",
                        cy: "190",
                        r: "8"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 59,
                        columnNumber: 94
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "640",
                        cy: "200",
                        r: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/sites/mapArt.jsx",
                        lineNumber: 59,
                        columnNumber: 128
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/sites/mapArt.jsx",
                lineNumber: 59,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/sites/mapArt.jsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/sites/siteChecks.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildCheck",
    ()=>buildCheck,
    "whatLabel",
    ()=>whatLabel
]);
// « Vérifier les sources »: pure builder of the check result (the check only READS the measurements received —
// it never changes a datum and never acts on the equipment). Mirrors the design's rules: a gap is reported, never counted as zero.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
;
const ICON = {
    ok: [
        '✓',
        '#e9f8f2',
        '#168760'
    ],
    warn: [
        '!',
        '#fff5e6',
        '#a8661a'
    ],
    ko: [
        '✕',
        '#fff0f1',
        '#c3454e'
    ]
};
const whatLabel = (t, d)=>d.role === 'inverter' ? t('file.what.production') : d.phase ? t('file.what.consumptionPhase', {
        n: d.phase
    }) : t('file.what.consumption');
/** a list of typed gaps → « depuis 11:35 aujourd’hui, et la phase 3 le 03/12 » */ function gapsText(t, gaps) {
    const parts = gaps.map((g)=>t(`check.gap.${g.k}`, g));
    return parts.length > 1 ? t('check.gapJoin', {
        a: parts.slice(0, -1).join(', '),
        b: parts[parts.length - 1]
    }) : parts[0] || '';
}
function buildCheck({ t, lng, site, target, run }) {
    const ext = site.ext;
    const states = ext.srcState;
    const isAll = target.kind === 'all';
    const dev = isAll ? null : ext.devices[target.i];
    const st = isAll ? null : states[target.i];
    // reception
    let rx;
    const offline = states.find((s)=>s[0] === 'offline');
    const late = states.find((s)=>s[0] === 'late');
    const pending = states.length > 0 && states.every((s)=>s[0] === 'pending');
    if (isAll) {
        if (offline) rx = [
            'ko',
            t('check.rx.off', {
                since: offline[2]
            })
        ];
        else if (late) rx = [
            'warn',
            t('check.rx.late', {
                since: late[2].slice(-5)
            })
        ];
        else if (pending || !states.length) rx = [
            'warn',
            t('check.rx.none')
        ];
        else rx = [
            'ok',
            t('check.rx.ok')
        ];
    } else if (st[0] === 'offline') rx = [
        'ko',
        t('check.rx.off', {
            since: st[2]
        })
    ];
    else if (st[0] === 'late') rx = [
        'warn',
        t('check.rx.late', {
            since: st[2].slice(-5)
        })
    ];
    else if (st[0] === 'pending') rx = [
        'warn',
        t('check.rx.none')
    ];
    else rx = [
        'ok',
        t('check.rx.ok')
    ];
    // completeness
    let cp;
    if (isAll) {
        if (ext.gaps.some((g)=>g.k === 'none')) cp = [
            'warn',
            t('check.cp.none')
        ];
        else if (ext.gaps.length) cp = [
            'warn',
            `${t('check.cp.count', {
                count: ext.gaps.length,
                list: gapsText(t, ext.gaps)
            })} ${t(ext.gapsEstimated ? 'check.cp.estimated' : 'check.cp.missing')}`
        ];
        else cp = [
            'ok',
            t('check.cp.ok')
        ];
    } else if (st[1] === null) cp = [
        'warn',
        t('check.cp.none')
    ];
    else if (st[1] < 100) cp = [
        'warn',
        `${t('check.cp.source', {
            pct: `${st[1]}%`
        })} ${t('check.cp.missing')}`
    ];
    else cp = [
        'ok',
        t('check.cp.ok')
    ];
    const max = isAll || dev.role === 'inverter' ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(site.kwc * 1.04, 1, lng)} kW` : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(3.6, 1, lng)} kW`;
    const list = [
        [
            'rx',
            ...rx
        ],
        [
            'ts',
            'ok',
            t('check.ts')
        ],
        [
            'counter',
            'ok',
            t('check.counter')
        ],
        [
            'plausible',
            'ok',
            t('check.plausible', {
                max
            })
        ],
        [
            'cp',
            ...cp
        ]
    ];
    if (isAll && site.phase === 'Triphasé') list.push([
        'phases',
        'ok',
        t('check.phases')
    ]);
    if (site.status === 'fault' && (isAll || dev.role === 'inverter')) list.push([
        'inverter',
        'ko',
        t('check.inverterFault')
    ]);
    const items = list.map(([k, tone, detail])=>({
            key: k,
            icon: ICON[tone][0],
            bg: ICON[tone][1],
            fg: ICON[tone][2],
            label: t(`check.labels.${k}`),
            detail
        }));
    const n = list.filter((x)=>x[1] !== 'ok').length;
    const ko = list.some((x)=>x[1] === 'ko');
    return {
        title: isAll ? site.name : `${dev.name} · ${dev.sn}`,
        sub: isAll ? t('check.subAll', {
            count: ext.devices.length,
            kwc: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(site.kwc, 0, lng),
            phase: t(`phase.${site.phase === 'Triphasé' ? 'three' : 'single'}`)
        }) : `${site.name} · ${whatLabel(t, dev)}`,
        items,
        hasIssue: n > 0,
        summary: n === 0 ? t('check.none') : t('check.points', {
            count: n
        }),
        tone: n === 0 ? 'ok' : ko ? 'ko' : 'warn',
        time: run === 0 ? '14:47' : `14:5${Math.min(9, run)}`
    };
}
}),"[project]/src/screens/sites/siteModel.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PHASES",
    ()=>PHASES,
    "STATUSES",
    ()=>STATUSES,
    "filterRows",
    ()=>filterRows,
    "phaseKey",
    ()=>phaseKey,
    "prodOf",
    ()=>prodOf,
    "roleHref",
    ()=>roleHref,
    "rowOf",
    ()=>rowOf,
    "rowsOf",
    ()=>rowsOf,
    "siteHref",
    ()=>siteHref
]);
// Shared helpers of the « sites » family: list rows, links, labels. No React here.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-data.js [app-ssr] (ecmascript)");
;
const STATUSES = [
    'ok',
    'fault',
    'offline',
    'commissioning'
];
const PHASES = [
    'Monophasé',
    'Triphasé'
]; // values of the data; shown through i18n (phase.*)
const phaseKey = (p)=>p === 'Triphasé' ? 'three' : 'single';
const siteHref = (role, id, query = '')=>`/v2/${role}/sites/${id}${query}`;
const roleHref = (role, path, query = '')=>`/v2/${role}/${path}${query}`;
function rowOf(site) {
    const e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extOf"])(site);
    return {
        ...site,
        quality: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EXT"][site.id]?.quality || site.quality || 'missing',
        exploitant: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exploitantName"])(site.exploitantId),
        ext: e
    };
}
const rowsOf = (sites)=>sites.map(rowOf);
const prodOf = (r)=>typeof r.prod === 'number' ? r.prod : null;
function filterRows(rows, { q = '', status = 'all', client = 'all', phase = 'all', exploitant = 'all' }) {
    const s = q.trim().toLowerCase();
    return rows.filter((r)=>(status === 'all' || r.status === status) && (client === 'all' || r.client === client) && (phase === 'all' || r.phase === phase) && (exploitant === 'all' || r.exploitantId === exploitant) && (!s || [
            r.name,
            r.city,
            r.client
        ].some((x)=>String(x).toLowerCase().includes(s))));
}
})];})()

//# sourceMappingURL=src_screens_sites_1bdpm-igp_ijf._.js.map