(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/components/ui/AiAnswer.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AiBadge",
    ()=>AiBadge,
    "HumanButton",
    ()=>HumanButton,
    "default",
    ()=>AiAnswer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
;
;
function AiBadge({ className = '' }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-brand-soft text-brand-dark text-[11px] font-bold', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                name: "sparkSm",
                size: 11,
                stroke: 2.4
            }, void 0, false, {
                fileName: "[project]/src/components/ui/AiAnswer.jsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            t('ai.generated')
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/AiAnswer.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(AiBadge, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = AiBadge;
function AiAnswer({ children, tone = 'light', className = '' }) {
    _s1();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('rounded-2xl p-3.5 flex flex-col gap-2', tone === 'dark' ? 'bg-white/10 border border-white/20 text-white' : 'bg-white border border-line', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AiBadge, {
                className: tone === 'dark' ? '!bg-white/[.15] !text-white' : ''
            }, void 0, false, {
                fileName: "[project]/src/components/ui/AiAnswer.jsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[14px] leading-[1.45]",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/AiAnswer.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('text-[12px] font-semibold', tone === 'dark' ? 'text-sun' : 'text-warn-ink'),
                children: t('ai.verify')
            }, void 0, false, {
                fileName: "[project]/src/components/ui/AiAnswer.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/AiAnswer.jsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s1(AiAnswer, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c1 = AiAnswer;
function HumanButton({ onClick, tone = 'light', className = '' }) {
    _s2();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('w-full min-h-[44px] rounded-field font-bold text-[14px] border', tone === 'dark' ? 'bg-white/10 text-white border-white/25' : 'bg-white text-ink border-line', className),
        children: t('ai.human')
    }, void 0, false, {
        fileName: "[project]/src/components/ui/AiAnswer.jsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s2(HumanButton, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c2 = HumanButton;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "AiBadge");
__turbopack_context__.k.register(_c1, "AiAnswer");
__turbopack_context__.k.register(_c2, "HumanButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/AiAnswer.jsx [app-client] (ecmascript) <export default as AiAnswer>",((__turbopack_context__) => {


__turbopack_context__.s([
    "AiAnswer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/AiAnswer.jsx [app-client] (ecmascript)");
}),"[project]/src/components/ui/Button.jsx [app-client] (ecmascript) <export default as Button>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Button",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-client] (ecmascript)");
}),"[project]/src/components/ui/Card.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CardHeader",
    ()=>CardHeader,
    "default",
    ()=>Card
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
;
function Card({ as: Tag = 'section', tone = 'glass', padded = true, className = '', children, ...rest }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])(tone === 'dark' ? 'glass-dark' : tone === 'plain' ? 'bg-white border border-line rounded-card' : 'glass', padded && (tone === 'dark' ? 'p-[18px]' : 'px-6 py-[22px]'), className),
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Card.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = Card;
function CardHeader({ title, sub, action, level = 2, className = '' }) {
    const H = `h${level}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex items-start justify-between gap-3 flex-wrap', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(H, {
                        className: "m-0 text-[16px] leading-6 font-bold text-ink",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Card.jsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] text-muted mt-0.5",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Card.jsx",
                        lineNumber: 18,
                        columnNumber: 16
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Card.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            action
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Card.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c1 = CardHeader;
var _c, _c1;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "CardHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Chips.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Chips
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
'use client';
;
;
function Chips({ value, onChange, options, label, tone = 'light', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": label,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex flex-wrap gap-2', className),
        children: options.map((o)=>{
            const on = o.value === value;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-pressed": on,
                onClick: ()=>onChange?.(o.value),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('min-h-[36px] px-3.5 rounded-pill text-[13px] font-semibold border transition-colors', tone === 'dark' ? on ? 'bg-white text-navy-2 border-white' : 'bg-white/10 text-white border-white/20' : on ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:bg-[#f6f8fc]'),
                children: [
                    o.label,
                    o.count != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ms-1.5 opacity-70",
                        children: o.count
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Chips.jsx",
                        lineNumber: 16,
                        columnNumber: 41
                    }, this) : null
                ]
            }, String(o.value), true, {
                fileName: "[project]/src/components/ui/Chips.jsx",
                lineNumber: 11,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Chips.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Chips;
var _c;
__turbopack_context__.k.register(_c, "Chips");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DataTable.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DataTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-table/build/lib/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/table-core/build/lib/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DropMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DropMenu.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function DataTable({ columns, data, pageSize = 10, globalFilter = '', initialSort, rowActions, rowName, caption, empty, onRowClick, getRowId, footerExtra, className = '', dense = false, rowClassName }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const [sorting, setSorting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialSort ? [
        initialSort
    ] : []);
    const [pageIndex, setPageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const cols = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DataTable.useMemo[cols]": ()=>{
            if (!rowActions) return columns;
            return [
                ...columns,
                {
                    id: '__actions',
                    header: {
                        "DataTable.useMemo[cols]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only-abs",
                                children: t('actions.open')
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/DataTable.jsx",
                                lineNumber: 26,
                                columnNumber: 58
                            }, this)
                    }["DataTable.useMemo[cols]"],
                    enableSorting: false,
                    cell: {
                        "DataTable.useMemo[cols]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-end",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DropMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RowMenu"], {
                                    name: rowName ? rowName(row.original) : '',
                                    items: rowActions(row.original)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/DataTable.jsx",
                                    lineNumber: 26,
                                    columnNumber: 183
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/DataTable.jsx",
                                lineNumber: 26,
                                columnNumber: 157
                            }, this)
                    }["DataTable.useMemo[cols]"]
                }
            ];
        }
    }["DataTable.useMemo[cols]"], [
        columns,
        rowActions,
        rowName,
        t
    ]);
    const table = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useReactTable"])({
        data,
        columns: cols,
        getRowId,
        state: {
            sorting,
            globalFilter,
            pagination: {
                pageIndex,
                pageSize
            }
        },
        onSortingChange: setSorting,
        onPaginationChange: {
            "DataTable.useReactTable[table]": (u)=>setPageIndex({
                    "DataTable.useReactTable[table]": (p)=>typeof u === 'function' ? u({
                            pageIndex: p,
                            pageSize
                        }).pageIndex : u.pageIndex
                }["DataTable.useReactTable[table]"])
        }["DataTable.useReactTable[table]"],
        globalFilterFn: {
            "DataTable.useReactTable[table]": (row, _id, v)=>JSON.stringify(row.original).toLowerCase().includes(String(v).toLowerCase())
        }["DataTable.useReactTable[table]"],
        getCoreRowModel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCoreRowModel"])(),
        getSortedRowModel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSortedRowModel"])(),
        getFilteredRowModel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFilteredRowModel"])(),
        getPaginationRowModel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPaginationRowModel"])(),
        autoResetPageIndex: true
    });
    const total = table.getFilteredRowModel().rows.length;
    const pages = table.getPageCount();
    const from = total ? pageIndex * pageSize + 1 : 0;
    const to = Math.min(total, (pageIndex + 1) * pageSize);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('glass overflow-visible', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overflow-x-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "tbl",
                    children: [
                        caption ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
                            className: "sr-only-abs",
                            children: caption
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DataTable.jsx",
                            lineNumber: 47,
                            columnNumber: 22
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: table.getHeaderGroups().map((hg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: hg.headers.map((h)=>{
                                        const sortable = h.column.getCanSort();
                                        const dir = h.column.getIsSorted();
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "col",
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])(h.column.columnDef.meta?.num && 'num'),
                                            "aria-sort": dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : sortable ? 'none' : undefined,
                                            children: h.isPlaceholder ? null : sortable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: h.column.getToggleSortingHandler(),
                                                title: t('table.sortBy', {
                                                    col: typeof h.column.columnDef.header === 'string' ? h.column.columnDef.header : h.column.id
                                                }),
                                                className: "inline-flex items-center gap-1 bg-transparent border-0 p-0 font-semibold text-th cursor-pointer min-h-[24px]",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(h.column.columnDef.header, h.getContext()),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        className: "text-[10px]",
                                                        children: dir === 'asc' ? '▲' : dir === 'desc' ? '▼' : '↕'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/DataTable.jsx",
                                                        lineNumber: 59,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/DataTable.jsx",
                                                lineNumber: 57,
                                                columnNumber: 25
                                            }, this) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(h.column.columnDef.header, h.getContext())
                                        }, h.id, false, {
                                            fileName: "[project]/src/components/ui/DataTable.jsx",
                                            lineNumber: 55,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, hg.id, false, {
                                    fileName: "[project]/src/components/ui/DataTable.jsx",
                                    lineNumber: 50,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DataTable.jsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: table.getRowModel().rows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    onClick: onRowClick ? ()=>onRowClick(row.original) : undefined,
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])(onRowClick && 'cursor-pointer', rowClassName?.(row.original)) || undefined,
                                    children: row.getVisibleCells().map((cell)=>{
                                        const v = cell.getValue();
                                        const custom = cell.column.columnDef.cell;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])(cell.column.columnDef.meta?.num && 'num', dense && '!py-2'),
                                            children: custom && typeof custom !== 'string' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(custom, cell.getContext()) : v === null || v === undefined || v === '' ? '—' : String(v)
                                        }, cell.id, false, {
                                            fileName: "[project]/src/components/ui/DataTable.jsx",
                                            lineNumber: 75,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, row.id, false, {
                                    fileName: "[project]/src/components/ui/DataTable.jsx",
                                    lineNumber: 70,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DataTable.jsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/DataTable.jsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DataTable.jsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            !total ? empty || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                icon: "search",
                title: t('table.empty'),
                children: t('table.emptyHint')
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DataTable.jsx",
                lineNumber: 85,
                columnNumber: 27
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-4 py-3.5 text-[13px] text-muted flex flex-wrap items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: t('table.rows', {
                                from,
                                to,
                                total
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DataTable.jsx",
                            lineNumber: 87,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DataTable.jsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    footerExtra,
                    pages > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Pagination",
                        className: "flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-secondary btn-sm",
                                disabled: !table.getCanPreviousPage(),
                                onClick: ()=>table.previousPage(),
                                "aria-label": t('table.prevPage'),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "rtl-flip",
                                    children: "‹"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/DataTable.jsx",
                                    lineNumber: 91,
                                    columnNumber: 181
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/DataTable.jsx",
                                lineNumber: 91,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-live": "polite",
                                children: [
                                    t('table.page', {
                                        n: pageIndex + 1
                                    }),
                                    " / ",
                                    pages
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/DataTable.jsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-secondary btn-sm",
                                disabled: !table.getCanNextPage(),
                                onClick: ()=>table.nextPage(),
                                "aria-label": t('table.nextPage'),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "rtl-flip",
                                    children: "›"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/DataTable.jsx",
                                    lineNumber: 93,
                                    columnNumber: 173
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/DataTable.jsx",
                                lineNumber: 93,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/DataTable.jsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/DataTable.jsx",
                lineNumber: 86,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DataTable.jsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(DataTable, "heFRoxMOo1FUAUY/Axsa5T5LgbA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useReactTable"]
    ];
});
_c = DataTable;
var _c;
__turbopack_context__.k.register(_c, "DataTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Drawer.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Drawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function Drawer({ open, onClose, title, subtitle, header, footer, width = 460, tone = 'light', children }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onClose: onClose,
        className: "relative z-[70]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogBackdrop"], {
                className: "fixed inset-0 bg-[rgba(13,24,50,.45)] backdrop-blur-[3px]"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Drawer.jsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-y-0 end-0 flex max-w-full p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogPanel"], {
                    style: {
                        width
                    },
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('max-w-full h-full flex flex-col rounded-[24px] shadow-pop border overflow-hidden', tone === 'dark' ? 'bg-navy-3 text-white border-white/20' : 'bg-white border-line'),
                    children: [
                        header || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3 border-b border-line",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            as: "h2",
                                            className: "m-0 text-[20px] font-bold leading-7",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Drawer.jsx",
                                            lineNumber: 18,
                                            columnNumber: 17
                                        }, this),
                                        subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[13px] text-muted mt-0.5",
                                            children: subtitle
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Drawer.jsx",
                                            lineNumber: 19,
                                            columnNumber: 29
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/Drawer.jsx",
                                    lineNumber: 17,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    "aria-label": t('actions.close'),
                                    className: "min-w-touch min-h-touch -mt-2 -me-2 rounded-full flex items-center justify-center hover:bg-slate-soft",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "close",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/Drawer.jsx",
                                        lineNumber: 21,
                                        columnNumber: 201
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/Drawer.jsx",
                                    lineNumber: 21,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/Drawer.jsx",
                            lineNumber: 16,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto",
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Drawer.jsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        footer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-5 py-4 border-t border-line",
                            children: footer
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Drawer.jsx",
                            lineNumber: 25,
                            columnNumber: 21
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/Drawer.jsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Drawer.jsx",
                lineNumber: 13,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Drawer.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_s(Drawer, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = Drawer;
var _c;
__turbopack_context__.k.register(_c, "Drawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Drawer.jsx [app-client] (ecmascript) <export default as Drawer>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Drawer",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Drawer.jsx [app-client] (ecmascript)");
}),"[project]/src/components/ui/DropMenu.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "RowMenu",
    ()=>RowMenu,
    "default",
    ()=>DropMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/menu/menu.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function DropMenu({ label, trigger, items, className = '', triggerClassName = '', panelClassName = '', anchor = 'bottom end', width }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const ro = !!ctx?.readOnly;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Menu"], {
        as: "div",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('relative inline-block', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuButton"], {
                "aria-label": label,
                className: triggerClassName,
                children: trigger
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DropMenu.jsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuItems"], {
                anchor: {
                    to: anchor,
                    gap: 6,
                    padding: 8
                },
                style: width ? {
                    width
                } : undefined,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('menu-panel z-[60] min-w-[220px] text-start focus:outline-none', panelClassName),
                children: items.map((it, i)=>{
                    if (it.separator) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "menu-sep",
                        role: "separator"
                    }, i, false, {
                        fileName: "[project]/src/components/ui/DropMenu.jsx",
                        lineNumber: 22,
                        columnNumber: 36
                    }, this);
                    if (it.heading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted",
                        children: it.heading
                    }, i, false, {
                        fileName: "[project]/src/components/ui/DropMenu.jsx",
                        lineNumber: 23,
                        columnNumber: 34
                    }, this);
                    const blocked = it.disabled || it.write && ro;
                    const cls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('menu-item', it.danger && 'is-danger');
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuItem"], {
                        disabled: blocked,
                        children: it.href && !blocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: it.href,
                            className: cls,
                            onClick: it.onClick,
                            children: [
                                it.icon,
                                it.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/DropMenu.jsx",
                            lineNumber: 29,
                            columnNumber: 19
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: cls,
                            title: it.write && ro ? t('readOnly') : undefined,
                            onClick: it.onClick,
                            children: [
                                it.icon,
                                it.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/DropMenu.jsx",
                            lineNumber: 30,
                            columnNumber: 19
                        }, this)
                    }, i, false, {
                        fileName: "[project]/src/components/ui/DropMenu.jsx",
                        lineNumber: 27,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DropMenu.jsx",
                lineNumber: 20,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DropMenu.jsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(DropMenu, "m8aK7epbEk3a3X7dWOt0cWW+nXI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"]
    ];
});
_c = DropMenu;
function RowMenu({ name, items }) {
    _s1();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DropMenu, {
        label: t('actions.moreActions', {
            name
        }),
        items: items,
        trigger: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            "aria-hidden": "true",
            children: "⋯"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DropMenu.jsx",
            lineNumber: 44,
            columnNumber: 16
        }, this),
        triggerClassName: "w-9 h-9 min-w-[36px] rounded-chip border border-line bg-white font-bold cursor-pointer hover:bg-brand-soft aria-expanded:bg-brand-soft aria-expanded:border-brand"
    }, void 0, false, {
        fileName: "[project]/src/components/ui/DropMenu.jsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s1(RowMenu, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c1 = RowMenu;
var _c, _c1;
__turbopack_context__.k.register(_c, "DropMenu");
__turbopack_context__.k.register(_c1, "RowMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/EmptyState.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>EmptyState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
;
;
function EmptyState({ icon = 'data', title, children, action, tone = 'light', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex flex-col items-center text-center gap-2 py-10 px-6', tone === 'dark' ? 'text-white' : 'text-ink', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('w-14 h-14 rounded-full flex items-center justify-center', tone === 'dark' ? 'bg-white/10' : 'bg-brand-soft text-brand'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    name: icon,
                    size: 26
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/EmptyState.jsx",
                    lineNumber: 8,
                    columnNumber: 149
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/EmptyState.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                className: "text-[16px]",
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/ui/EmptyState.jsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            children ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('text-[13px] max-w-[46ch]', tone === 'dark' ? 'text-white/75' : 'text-muted'),
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/EmptyState.jsx",
                lineNumber: 10,
                columnNumber: 19
            }, this) : null,
            action
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/EmptyState.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = EmptyState;
var _c;
__turbopack_context__.k.register(_c, "EmptyState");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/ExportMenu.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ExportMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/menu/menu.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$csv$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/csv.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
const FORMATS = {
    xlsx: {
        badge: 'XLSX',
        bg: '#168760',
        title: 'export.excel',
        hint: 'export.excelHint'
    },
    csv: {
        badge: 'CSV',
        bg: '#3f65ae',
        title: 'export.csv',
        hint: 'export.csvHint'
    },
    pdf: {
        badge: 'PDF',
        bg: '#c3454e',
        title: 'export.pdf',
        hint: 'export.pdfHint'
    }
};
function ExportMenu({ filename = 'export', formats = [
    'xlsx',
    'csv'
], getCsv, entity = '', excelHint, pdfHint, hideNote = false, className = '', label, size }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const run = (fmt)=>{
        const who = ctx?.user?.name || '—';
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
            actor: who,
            role: ctx?.role,
            action: `export ${fmt.toUpperCase()}`,
            target: entity || filename
        });
        if (fmt === 'csv') {
            const { columns, rows } = getCsv ? getCsv() : {
                columns: [],
                rows: []
            };
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$csv$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downloadCsv"])(filename, columns, rows);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success(t('export.csvDone', {
                file: `${filename}.csv`
            }));
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].info(t('export.serverPrepared', {
                format: fmt === 'xlsx' ? 'Excel' : 'PDF'
            }));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Menu"], {
        as: "div",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('relative inline-block', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuButton"], {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('btn btn-secondary', size === 'sm' && 'btn-sm'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        name: "download",
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ExportMenu.jsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    label || t('actions.export'),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "text-muted",
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ExportMenu.jsx",
                        lineNumber: 40,
                        columnNumber: 74
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ExportMenu.jsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuItems"], {
                anchor: {
                    to: 'bottom end',
                    gap: 6,
                    padding: 8
                },
                className: "menu-panel z-[60] w-[300px] !p-1.5 !rounded-[16px] focus:outline-none",
                children: [
                    formats.map((f)=>{
                        const F = FORMATS[f];
                        const hint = f === 'xlsx' && excelHint ? excelHint : f === 'pdf' && pdfHint ? pdfHint : t(F.hint);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuItem"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>run(f),
                                className: "flex gap-3 items-center w-full px-3 py-2.5 rounded-chip bg-transparent text-start cursor-pointer data-[focus]:bg-brand-soft min-h-[44px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-9 h-9 rounded-[10px] text-white text-[11px] font-extrabold flex items-center justify-center flex-none",
                                        style: {
                                            background: F.bg
                                        },
                                        children: F.badge
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/ExportMenu.jsx",
                                        lineNumber: 49,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "block text-[14px]",
                                                children: t(F.title)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/ExportMenu.jsx",
                                                lineNumber: 50,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[12px] text-muted",
                                                children: hint
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/ExportMenu.jsx",
                                                lineNumber: 50,
                                                columnNumber: 82
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/ExportMenu.jsx",
                                        lineNumber: 50,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/ExportMenu.jsx",
                                lineNumber: 48,
                                columnNumber: 15
                            }, this)
                        }, f, false, {
                            fileName: "[project]/src/components/ui/ExportMenu.jsx",
                            lineNumber: 47,
                            columnNumber: 13
                        }, this);
                    }),
                    hideNote ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-line-2 mt-1 px-3 pt-2 pb-1 text-[11px] leading-4 text-muted",
                        children: t('export.note')
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ExportMenu.jsx",
                        lineNumber: 55,
                        columnNumber: 28
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ExportMenu.jsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/ExportMenu.jsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(ExportMenu, "m8aK7epbEk3a3X7dWOt0cWW+nXI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"]
    ];
});
_c = ExportMenu;
var _c;
__turbopack_context__.k.register(_c, "ExportMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Field.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SelectField",
    ()=>SelectField,
    "TextField",
    ()=>TextField,
    "TextareaField",
    ()=>TextareaField,
    "default",
    ()=>Field
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
'use client';
;
;
;
function Field({ label, hint, error, required, children, className = '', labelClassName = '' }) {
    _s();
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const describedBy = [
        error ? `${id}-err` : null,
        hint && !error ? `${id}-hint` : null
    ].filter(Boolean).join(' ') || undefined;
    const aria = {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        'aria-required': required || undefined
    };
    const control = typeof children === 'function' ? children(aria) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"])(children) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneElement"])(children, aria) : children;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex flex-col gap-1.5', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: id,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('text-[13px] font-semibold text-ink', labelClassName),
                children: [
                    label,
                    required ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-danger ms-0.5",
                        "aria-hidden": "true",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Field.jsx",
                        lineNumber: 21,
                        columnNumber: 28
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Field.jsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            control,
            hint && !error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: `${id}-hint`,
                className: "text-[12px] text-muted",
                children: hint
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Field.jsx",
                lineNumber: 24,
                columnNumber: 25
            }, this) : null,
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: `${id}-err`,
                role: "alert",
                className: "text-[12px] font-semibold text-danger",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Field.jsx",
                lineNumber: 25,
                columnNumber: 16
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Field.jsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(Field, "WhsuKpSQZEWeFcB7gWlfDRQktoQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = Field;
const TextField = /*#__PURE__*/ _s1((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c1 = _s1(function TextField({ label, error, hint, required, write = true, className = '', type = 'text', ...rest }, ref) {
    _s1();
    const guard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"])(write);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        error: error,
        hint: hint,
        required: required,
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            ref: ref,
            type: type,
            className: "field",
            ...guard,
            ...rest
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Field.jsx",
            lineNumber: 34,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Field.jsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}, "q/b0Ay8Xjhm4wJ/qQqTQ273Bc0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"]
    ];
})), "q/b0Ay8Xjhm4wJ/qQqTQ273Bc0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"]
    ];
});
_c2 = TextField;
const TextareaField = /*#__PURE__*/ _s2((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c3 = _s2(function TextareaField({ label, error, hint, required, write = true, className = '', rows = 4, ...rest }, ref) {
    _s2();
    const guard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"])(write);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        error: error,
        hint: hint,
        required: required,
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
            ref: ref,
            rows: rows,
            className: "field",
            ...guard,
            ...rest
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Field.jsx",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Field.jsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}, "q/b0Ay8Xjhm4wJ/qQqTQ273Bc0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"]
    ];
})), "q/b0Ay8Xjhm4wJ/qQqTQ273Bc0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"]
    ];
});
_c4 = TextareaField;
const SelectField = /*#__PURE__*/ _s3((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c5 = _s3(function SelectField({ label, error, hint, required, write = true, options = [], placeholder, className = '', ...rest }, ref) {
    _s3();
    const guard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"])(write);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        error: error,
        hint: hint,
        required: required,
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
            ref: ref,
            className: "field",
            ...guard,
            ...rest,
            children: [
                placeholder ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                    value: "",
                    children: placeholder
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Field.jsx",
                    lineNumber: 51,
                    columnNumber: 24
                }, this) : null,
                options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: o.value ?? o,
                        children: o.label ?? o
                    }, o.value ?? o, false, {
                        fileName: "[project]/src/components/ui/Field.jsx",
                        lineNumber: 52,
                        columnNumber: 29
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Field.jsx",
            lineNumber: 50,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Field.jsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}, "q/b0Ay8Xjhm4wJ/qQqTQ273Bc0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"]
    ];
})), "q/b0Ay8Xjhm4wJ/qQqTQ273Bc0I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWriteProps"]
    ];
});
_c6 = SelectField;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Field");
__turbopack_context__.k.register(_c1, "TextField$forwardRef");
__turbopack_context__.k.register(_c2, "TextField");
__turbopack_context__.k.register(_c3, "TextareaField$forwardRef");
__turbopack_context__.k.register(_c4, "TextareaField");
__turbopack_context__.k.register(_c5, "SelectField$forwardRef");
__turbopack_context__.k.register(_c6, "SelectField");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/FilterSelect.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FilterSelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/menu/menu.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
'use client';
;
;
;
function FilterSelect({ label, value, onChange, options, allValue = 'all', showValue = false, className = '' }) {
    const cur = options.find((o)=>o.value === value);
    const isAll = value === allValue;
    const text = showValue || !isAll ? `${label} : ${cur?.label ?? ''}` : label;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Menu"], {
        as: "div",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('relative', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuButton"], {
                className: "h-11 px-3.5 border border-line rounded-field bg-white text-[14px] cursor-pointer hover:bg-[#f6f8fc] aria-expanded:border-brand",
                children: [
                    text,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/FilterSelect.jsx",
                        lineNumber: 16,
                        columnNumber: 16
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/FilterSelect.jsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuItems"], {
                anchor: {
                    to: 'bottom start',
                    gap: 6,
                    padding: 8
                },
                className: "menu-panel z-[60] min-w-[200px] focus:outline-none",
                children: options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$menu$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuItem"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onChange(o.value),
                            "aria-current": o.value === value ? 'true' : undefined,
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('menu-item justify-between', o.value === value && 'bg-brand-soft'),
                            children: [
                                o.label,
                                o.value === value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    children: "✓"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/FilterSelect.jsx",
                                    lineNumber: 23,
                                    columnNumber: 45
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/FilterSelect.jsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this)
                    }, String(o.value), false, {
                        fileName: "[project]/src/components/ui/FilterSelect.jsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/FilterSelect.jsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/FilterSelect.jsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_c = FilterSelect;
var _c;
__turbopack_context__.k.register(_c, "FilterSelect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Icon.jsx [app-client] (ecmascript) <export default as Icon>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Icon",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
}),"[project]/src/components/ui/KPI.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>KPI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
;
;
;
function KPI({ icon, d, color = '#3f65ae', soft = '#edf3ff', label, tag, value, sub, href, tone = 'glass', className = '' }) {
    const body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-[46px] h-[46px] rounded-full flex items-center justify-center flex-none",
                style: {
                    background: soft,
                    color
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    name: icon,
                    d: d,
                    size: 22
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/KPI.jsx",
                    lineNumber: 10,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/KPI.jsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "leading-[1.3] min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('block text-[12px] font-semibold', tone === 'dark' ? 'text-white/80' : 'text-ink-2'),
                        children: [
                            label,
                            " ",
                            tag ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "opacity-60",
                                children: tag
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/KPI.jsx",
                                lineNumber: 14,
                                columnNumber: 26
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/KPI.jsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block text-[24px] font-extrabold",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: value
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/KPI.jsx",
                            lineNumber: 16,
                            columnNumber: 60
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/KPI.jsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('text-[12px]', tone === 'dark' ? 'text-white/70' : 'text-muted'),
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/KPI.jsx",
                        lineNumber: 17,
                        columnNumber: 16
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/KPI.jsx",
                lineNumber: 12,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/KPI.jsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
    const cls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])(tone === 'dark' ? 'glass-dark' : 'glass', 'p-[18px] flex gap-3 items-center no-underline text-ink', tone === 'dark' && 'text-white', className);
    return href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        className: cls,
        children: body
    }, void 0, false, {
        fileName: "[project]/src/components/ui/KPI.jsx",
        lineNumber: 22,
        columnNumber: 17
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: cls,
        children: body
    }, void 0, false, {
        fileName: "[project]/src/components/ui/KPI.jsx",
        lineNumber: 22,
        columnNumber: 67
    }, this);
}
_c = KPI;
var _c;
__turbopack_context__.k.register(_c, "KPI");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Modal.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Modal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$description$2f$description$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/description/description.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function Modal({ open, onClose, title, subtitle, description, footer, size = 'md', tone = 'light', children, initialFocus }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const w = {
        sm: 'max-w-[420px]',
        md: 'max-w-[520px]',
        lg: 'max-w-[720px]',
        xl: 'max-w-[920px]'
    }[size];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onClose: onClose,
        initialFocus: initialFocus,
        className: "relative z-[70]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogBackdrop"], {
                className: "fixed inset-0 bg-[rgba(13,24,50,.45)] backdrop-blur-[2px]"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Modal.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 flex items-end sm:items-center justify-center p-3 sm:p-6 overflow-y-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogPanel"], {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('w-full bg-white rounded-[22px] shadow-pop border border-line max-h-[92vh] flex flex-col', tone === 'dark' && 'app-dark bg-navy-3 text-white border-white/20', w),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            as: "h2",
                                            className: "m-0 text-[20px] leading-7 font-bold",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Modal.jsx",
                                            lineNumber: 21,
                                            columnNumber: 15
                                        }, this),
                                        subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[13px] text-muted mt-0.5",
                                            children: subtitle
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Modal.jsx",
                                            lineNumber: 22,
                                            columnNumber: 27
                                        }, this) : null,
                                        description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$description$2f$description$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
                                            className: "text-[13px] text-ink-2 mt-2",
                                            children: description
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Modal.jsx",
                                            lineNumber: 23,
                                            columnNumber: 30
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/Modal.jsx",
                                    lineNumber: 20,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    "aria-label": t('actions.close'),
                                    className: "min-w-touch min-h-touch -mt-2 -me-2 rounded-full flex items-center justify-center hover:bg-slate-soft",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        name: "close",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/Modal.jsx",
                                        lineNumber: 26,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/Modal.jsx",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/Modal.jsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-6 pb-4 overflow-y-auto",
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Modal.jsx",
                            lineNumber: 29,
                            columnNumber: 11
                        }, this),
                        footer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-6 py-4 border-t border-line flex flex-wrap justify-end gap-2.5",
                            children: footer
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Modal.jsx",
                            lineNumber: 30,
                            columnNumber: 21
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/Modal.jsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Modal.jsx",
                lineNumber: 17,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Modal.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(Modal, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = Modal;
var _c;
__turbopack_context__.k.register(_c, "Modal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Num.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


/** Number + unit isolated for bidi text (Arabic UI): <Num value="211,0" unit="kWh" /> */ __turbopack_context__.s([
    "default",
    ()=>Num
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Num({ value, unit, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
        className: className,
        children: [
            value,
            unit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    ' ',
                    unit
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Num.jsx",
                lineNumber: 3,
                columnNumber: 52
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Num.jsx",
        lineNumber: 3,
        columnNumber: 10
    }, this);
}
_c = Num;
var _c;
__turbopack_context__.k.register(_c, "Num");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/PageHeader.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>PageHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
;
function PageHeader({ title, count, tag, sub, actions, className = '', tone = 'light' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex flex-wrap justify-between items-center gap-4', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('m-0 text-[28px] leading-9 font-semibold', tone === 'dark' && 'text-white'),
                        children: [
                            title,
                            count != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[16px] text-muted font-medium",
                                        children: count
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/PageHeader.jsx",
                                        lineNumber: 8,
                                        columnNumber: 38
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/PageHeader.jsx",
                                lineNumber: 8,
                                columnNumber: 35
                            }, this) : null,
                            tag ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[12px] text-muted font-semibold align-middle",
                                        children: tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/PageHeader.jsx",
                                        lineNumber: 9,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/PageHeader.jsx",
                                lineNumber: 9,
                                columnNumber: 18
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/PageHeader.jsx",
                        lineNumber: 7,
                        columnNumber: 9
                    }, this),
                    sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 mb-0 text-[16px] text-ink-2",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageHeader.jsx",
                        lineNumber: 11,
                        columnNumber: 16
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/PageHeader.jsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            actions ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2.5 items-center",
                children: actions
            }, void 0, false, {
                fileName: "[project]/src/components/ui/PageHeader.jsx",
                lineNumber: 13,
                columnNumber: 18
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/PageHeader.jsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = PageHeader;
var _c;
__turbopack_context__.k.register(_c, "PageHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/SearchInput.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SearchInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
'use client';
;
;
function SearchInput({ value, onChange, label, placeholder, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: "search",
        "aria-label": label || placeholder,
        placeholder: placeholder,
        value: value,
        onChange: (e)=>onChange(e.target.value),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('field flex-[1_1_280px]', className)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/SearchInput.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = SearchInput;
var _c;
__turbopack_context__.k.register(_c, "SearchInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Skeleton.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Skeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
;
function Skeleton({ className = '', lines = 0, tone = 'light', label }) {
    const bg = tone === 'dark' ? 'bg-white/[.15]' : 'bg-[#dfe6f3]';
    if (lines) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-busy": "true",
        "aria-label": label,
        className: "flex flex-col gap-2",
        children: Array.from({
            length: lines
        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('h-3.5 rounded-md animate-shimmer', bg, i === lines - 1 && 'w-2/3', className)
            }, i, false, {
                fileName: "[project]/src/components/ui/Skeleton.jsx",
                lineNumber: 7,
                columnNumber: 48
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Skeleton.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-busy": "true",
        "aria-label": label,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('rounded-xl animate-shimmer', bg, className)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Skeleton.jsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
_c = Skeleton;
var _c;
__turbopack_context__.k.register(_c, "Skeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Tabs.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Segmented",
    ()=>Segmented,
    "Tabs",
    ()=>Tabs,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Tabs({ value, onChange, tabs, label, className = '', children }) {
    _s();
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const refs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const onKey = (e, i)=>{
        const n = tabs.length;
        const rtl = document.documentElement.dir === 'rtl';
        let j = null;
        if (e.key === 'ArrowRight') j = (i + (rtl ? -1 : 1) + n) % n;
        if (e.key === 'ArrowLeft') j = (i + (rtl ? 1 : -1) + n) % n;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = n - 1;
        if (j !== null) {
            e.preventDefault();
            onChange(tabs[j].value);
            refs.current[j]?.focus();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "tablist",
                "aria-label": label,
                className: "flex gap-1 border-b border-line overflow-x-auto",
                children: tabs.map((t, i)=>{
                    const on = t.value === value;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: (el)=>refs.current[i] = el,
                        role: "tab",
                        type: "button",
                        id: `${id}-t-${t.value}`,
                        "aria-selected": on,
                        "aria-controls": `${id}-p-${t.value}`,
                        tabIndex: on ? 0 : -1,
                        onClick: ()=>onChange(t.value),
                        onKeyDown: (e)=>onKey(e, i),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('min-h-[44px] px-4 text-[14px] font-semibold whitespace-nowrap border-b-[3px] -mb-px', on ? 'border-brand text-brand' : 'border-transparent text-ink-2 hover:text-ink'),
                        children: [
                            t.label,
                            t.count != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ms-1.5 text-[12px] opacity-70",
                                children: t.count
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Tabs.jsx",
                                lineNumber: 28,
                                columnNumber: 43
                            }, this) : null
                        ]
                    }, t.value, true, {
                        fileName: "[project]/src/components/ui/Tabs.jsx",
                        lineNumber: 25,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Tabs.jsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "tabpanel",
                id: `${id}-p-${value}`,
                "aria-labelledby": `${id}-t-${value}`,
                className: "pt-4",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Tabs.jsx",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Tabs.jsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(Tabs, "5paLADkhmYgfXa6JCx7O/YIp+Ys=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = Tabs;
function Segmented({ value, onChange, options, label, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": label,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('flex bg-white border border-line rounded-field p-1 text-[13px]', className),
        children: options.map((o)=>{
            const on = o.value === value;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-pressed": on,
                onClick: ()=>onChange(o.value),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('min-h-[36px] px-3.5 rounded-[10px] font-semibold', on ? 'bg-brand-soft text-brand' : 'text-muted bg-transparent'),
                children: o.label
            }, o.value, false, {
                fileName: "[project]/src/components/ui/Tabs.jsx",
                lineNumber: 45,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Tabs.jsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_c1 = Segmented;
const __TURBOPACK__default__export__ = Tabs;
var _c, _c1;
__turbopack_context__.k.register(_c, "Tabs");
__turbopack_context__.k.register(_c1, "Segmented");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/TimeChart.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TimeChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Area.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Bar.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/ComposedChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Legend.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Line.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$ReferenceArea$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/ReferenceArea.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function TimeChart({ data, xKey = 'x', series, height = 260, unit = '', ariaLabel, legend = true, bands = [], className = '' }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const fmt = (v)=>v === null || v === undefined ? t('table.missing') : `${v}${unit ? ' ' + unit : ''}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "img",
        "aria-label": ariaLabel,
        className: className,
        style: {
            width: '100%',
            height,
            minWidth: 0
        },
        dir: "ltr",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
            width: "100%",
            height: "100%",
            initialDimension: {
                width: 640,
                height
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComposedChart"], {
                data: data,
                margin: {
                    top: 8,
                    right: 8,
                    bottom: 0,
                    left: 0
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                        stroke: "rgba(24,35,59,.08)",
                        vertical: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TimeChart.jsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                        dataKey: xKey,
                        tick: {
                            fontSize: 11,
                            fill: '#5f6d88'
                        },
                        tickLine: false,
                        axisLine: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TimeChart.jsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
                        tick: {
                            fontSize: 11,
                            fill: '#5f6d88'
                        },
                        tickLine: false,
                        axisLine: false,
                        width: 40,
                        unit: unit ? '' : undefined
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TimeChart.jsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                        formatter: (v, n)=>[
                                fmt(v),
                                n
                            ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TimeChart.jsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    bands.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$ReferenceArea$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ReferenceArea"], {
                            x1: b.x1,
                            x2: b.x2,
                            fill: "#8a96ac",
                            fillOpacity: 0.14,
                            stroke: "none",
                            ifOverflow: "extendDomain",
                            label: b.label ? {
                                value: b.label,
                                position: 'insideTop',
                                fontSize: 11,
                                fill: '#5f6d88'
                            } : undefined
                        }, i, false, {
                            fileName: "[project]/src/components/ui/TimeChart.jsx",
                            lineNumber: 24,
                            columnNumber: 32
                        }, this)),
                    legend ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Legend"], {
                        iconType: "circle",
                        wrapperStyle: {
                            fontSize: 12
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TimeChart.jsx",
                        lineNumber: 25,
                        columnNumber: 21
                    }, this) : null,
                    series.map((s)=>s.type === 'bar' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                            dataKey: s.key,
                            name: s.name,
                            fill: s.color,
                            stackId: s.stackId,
                            radius: [
                                4,
                                4,
                                0,
                                0
                            ],
                            isAnimationActive: false
                        }, s.key, false, {
                            fileName: "[project]/src/components/ui/TimeChart.jsx",
                            lineNumber: 27,
                            columnNumber: 15
                        }, this) : s.type === 'area' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Area"], {
                            dataKey: s.key,
                            name: s.name,
                            stroke: s.color,
                            fill: s.color,
                            fillOpacity: 0.18,
                            strokeWidth: 2.5,
                            connectNulls: false,
                            dot: false,
                            isAnimationActive: false
                        }, s.key, false, {
                            fileName: "[project]/src/components/ui/TimeChart.jsx",
                            lineNumber: 29,
                            columnNumber: 17
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                            dataKey: s.key,
                            name: s.name,
                            stroke: s.color,
                            strokeWidth: 2.5,
                            connectNulls: false,
                            dot: false,
                            isAnimationActive: false
                        }, s.key, false, {
                            fileName: "[project]/src/components/ui/TimeChart.jsx",
                            lineNumber: 30,
                            columnNumber: 17
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/TimeChart.jsx",
                lineNumber: 19,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TimeChart.jsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/TimeChart.jsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(TimeChart, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = TimeChart;
var _c;
__turbopack_context__.k.register(_c, "TimeChart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/index.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
// UI kit barrel — import { Card, Button, … } from '@/components/ui'
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Card.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$KPI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/KPI.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badge.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Chips$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Chips.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Tabs$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Tabs.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Modal.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Drawer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Field.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Toggle$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Toggle.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Notice$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Notice.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Num$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Num.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DropMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DropMenu.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ExportMenu$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ExportMenu.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FilterSelect$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/FilterSelect.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchInput$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/SearchInput.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TimeChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TimeChart.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/AiAnswer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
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
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/notify.js [app-client] (ecmascript) <export default as notify>",((__turbopack_context__) => {


__turbopack_context__.s([
    "notify",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-client] (ecmascript)");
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
}),"[project]/src/mocks/sites-ai.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Canned answers of the « Assistant STARK » drawer (admin). Pure module: no network, no model.
// An answer is identified by a KIND; its text lives in the `assistant` i18n namespace.
// The assistant never executes a technical action: requests to act are answered with `noAction`.
/** the conversation shown by the design when the drawer opens */ __turbopack_context__.s([
    "SEED_MESSAGES",
    ()=>SEED_MESSAGES,
    "SUGGESTIONS",
    ()=>SUGGESTIONS,
    "intentOf",
    ()=>intentOf
]);
const SEED_MESSAGES = [
    {
        id: 'm1',
        from: 'user',
        text: 'seed.q1'
    },
    {
        id: 'm2',
        from: 'ai',
        kind: 'underproduction'
    },
    {
        id: 'm3',
        from: 'user',
        text: 'seed.q2'
    },
    {
        id: 'm4',
        from: 'ai',
        kind: 'ticketRefusal'
    }
];
const SUGGESTIONS = [
    {
        id: 'bills',
        kind: 'bills'
    },
    {
        id: 'tomorrow',
        kind: 'tomorrow'
    }
];
// words that must never be echoed or answered: database / query vocabulary
const TECH = /\b(flux|influx|bucket|select\s|from\s*\(|pzem_total|energy_cumul|power_w|sql|requ[eê]te)\b/i;
// verbs asking the assistant to DO something on the platform
const ACTION = /\b(cr[ée]e[rz]?|ajoute[rz]?|supprime[rz]?|modifie[rz]?|valide[rz]?|d[ée]sactive[rz]?|affecte[rz]?|envoie[rz]?|lance[rz]?|red[ée]marre[rz]?|corrige[rz]?|r[ée]initialise[rz]?)\b/i;
function intentOf(text) {
    const s = String(text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (TECH.test(text)) return 'technical';
    if (/(parler|humain|support|conseiller|personne)/.test(s)) return 'human';
    if (ACTION.test(text) || /(cree|creer|ticket pour)/.test(s)) return 'noAction';
    if (/facture|steg|report/.test(s)) return 'bills';
    if (/demain|intervention|planning|maintenance|mise en service/.test(s)) return 'tomorrow';
    if (/(moins|production|prevu|sous-prod|rendement)/.test(s)) return 'underproduction';
    if (/(hors ligne|defaut|alarme|panne|statut|etat|site)/.test(s)) return 'status';
    return 'fallback';
}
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
}),"[project]/src/screens/admin/AssistantDrawer.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AssistantDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// « Assistant STARK » — chat drawer of the Admin client, opened from the header button or by ?assistant=ouvert.
// Mounted by <Header/> (props: open, onClose). Works on canned mock answers only (no model, no network).
//   • every answer is wrapped in <AiAnswer> (« Généré par IA » + « À vérifier avant toute décision »)
//   • « Parler à un humain » is always visible (in the drawer header, never scrolls away)
//   • the assistant takes NO technical action (it says so when asked) and never shows database / query names
//   • the user can refuse the assistant (footer) — it then stays silent until re-enabled
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AiAnswer$3e$__ = __turbopack_context__.i("[project]/src/components/ui/AiAnswer.jsx [app-client] (ecmascript) <export default as AiAnswer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Drawer$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Drawer.jsx [app-client] (ecmascript) <export default as Drawer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/AiAnswer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.jsx [app-client] (ecmascript) <export default as Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-client] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/cx.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/audit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$ai$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites-ai.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/sites.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
const BASE = '/v2/admin';
function Mascot({ size = 30 }) {
    // eslint-disable-next-line @next/next/no-img-element
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: "/img/assistant-mascot.svg",
        alt: "",
        width: size,
        height: size,
        style: {
            width: size
        }
    }, void 0, false, {
        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
        lineNumber: 25,
        columnNumber: 10
    }, this);
}
_c = Mascot;
function Lnk({ href, children, className, onClose }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        onClick: onClose,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
        lineNumber: 29,
        columnNumber: 10
    }, this);
}
_c1 = Lnk;
/** one canned answer, by kind. Links close the drawer (it lives in the header and survives navigation). */ function AnswerBody({ kind, onClose, sites, onWarnExploitant }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])('assistant');
    const count = (s)=>sites.filter((x)=>x.status === s).length;
    switch(kind){
        case 'underproduction':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    t('answers.underproduction.intro'),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-1 rounded-chip bg-[#f6f8fd] px-2.5 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex justify-between gap-2 text-[13px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Maison Korba"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                        lineNumber: 42,
                                        columnNumber: 70
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-danger",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: "−18 %"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                            lineNumber: 42,
                                            columnNumber: 139
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                        lineNumber: 42,
                                        columnNumber: 99
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 42,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-1.5 rounded-[3px] bg-line",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-[3px] bg-danger",
                                    style: {
                                        width: '82%'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 43,
                                    columnNumber: 83
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[12px] text-th",
                                children: t('answers.underproduction.korba')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-1 rounded-chip bg-[#f6f8fd] px-2.5 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex justify-between gap-2 text-[13px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Villa Hammamet"
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                        lineNumber: 47,
                                        columnNumber: 70
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-warn",
                                        children: t('answers.underproduction.missing')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                        lineNumber: 47,
                                        columnNumber: 101
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 47,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-1.5 rounded-[3px] bg-line",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-[3px] bg-warn",
                                    style: {
                                        width: '48%'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 48,
                                    columnNumber: 83
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 48,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[12px] text-th",
                                children: t('answers.underproduction.villa')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Lnk, {
                        onClose: onClose,
                        href: `${BASE}/sites/villa-hammamet`,
                        className: "text-[13px] font-bold",
                        children: t('answers.underproduction.open')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 39,
                columnNumber: 9
            }, this);
        case 'ticketRefusal':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            t('answers.ticket.text1'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "TK-2026-1042"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 57,
                                columnNumber: 45
                            }, this),
                            t('answers.ticket.text2')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-1.5 flex-wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Lnk, {
                                onClose: onClose,
                                href: `${BASE}/tickets`,
                                className: "inline-flex items-center h-9 px-3 rounded-chip bg-brand !text-white text-[13px] font-bold no-underline",
                                children: t('answers.ticket.see')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onWarnExploitant,
                                className: "inline-flex items-center h-9 min-w-[44px] px-3 rounded-chip border border-line bg-white text-[13px] font-semibold cursor-pointer",
                                children: t('answers.ticket.warn')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 56,
                columnNumber: 9
            }, this);
        case 'bills':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: t('answers.bills.text')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 65,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Lnk, {
                        onClose: onClose,
                        href: `${BASE}/factures`,
                        className: "text-[13px] font-bold",
                        children: t('answers.bills.open')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 65,
                        columnNumber: 55
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 65,
                columnNumber: 15
            }, this);
        case 'tomorrow':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: t('answers.tomorrow.text')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 67,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Lnk, {
                        onClose: onClose,
                        href: `${BASE}/planning`,
                        className: "text-[13px] font-bold",
                        children: t('answers.tomorrow.open')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 67,
                        columnNumber: 58
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 67,
                columnNumber: 15
            }, this);
        case 'status':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: t('answers.status.text', {
                            ok: count('ok'),
                            fault: count('fault'),
                            offline: count('offline'),
                            commissioning: count('commissioning')
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 69,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Lnk, {
                        onClose: onClose,
                        href: `${BASE}/sites`,
                        className: "text-[13px] font-bold",
                        children: t('answers.status.open')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 69,
                        columnNumber: 166
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 69,
                columnNumber: 15
            }, this);
        case 'noAction':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: t('answers.noAction')
            }, void 0, false, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 70,
                columnNumber: 29
            }, this);
        case 'technical':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: t('answers.technical')
            }, void 0, false, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 71,
                columnNumber: 30
            }, this);
        case 'human':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: t('answers.human')
            }, void 0, false, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 72,
                columnNumber: 26
            }, this);
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: t('answers.fallback')
            }, void 0, false, {
                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                lineNumber: 73,
                columnNumber: 21
            }, this);
    }
}
_s(AnswerBody, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c2 = AnswerBody;
function AssistantDrawer({ open = true, onClose }) {
    _s1();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])('assistant');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])('common');
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [st, setSt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"])('assistant');
    const [sites] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"])('sites');
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [typing, setTyping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const end = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const messages = st.messages || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$ai$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SEED_MESSAGES"];
    const orgSites = sites.filter((s)=>s.orgId === ctx.org?.id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AssistantDrawer.useEffect": ()=>({
                "AssistantDrawer.useEffect": ()=>clearTimeout(timer.current)
            })["AssistantDrawer.useEffect"]
    }["AssistantDrawer.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AssistantDrawer.useEffect": ()=>{
            end.current?.scrollIntoView?.({
                block: 'end'
            });
        }
    }["AssistantDrawer.useEffect"], [
        messages.length,
        typing
    ]);
    const push = (m)=>setSt((s)=>({
                ...s,
                messages: [
                    ...s.messages || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$ai$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SEED_MESSAGES"],
                    {
                        id: `m${(s.messages || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$ai$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SEED_MESSAGES"]).length + 1}`,
                        ...m
                    }
                ]
            }));
    const ask = (text, kind)=>{
        const q = text.trim();
        if (!q || typing) return;
        const k = kind || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$ai$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intentOf"])(q);
        push({
            from: 'user',
            text: k === 'technical' ? 'seed.redacted' : q
        });
        setDraft('');
        setTyping(true);
        timer.current = setTimeout(()=>{
            push({
                from: 'ai',
                kind: k
            });
            setTyping(false);
        }, 500);
    };
    const human = ()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(tc('ai.humanDone'));
        onClose?.();
        router.push(`${BASE}/support`);
    };
    const refuse = (v)=>{
        setSt((s)=>({
                ...s,
                refused: v
            }));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
            actor: ctx.user?.name,
            role: ctx.role,
            action: v ? 'assistant refused' : 'assistant re-enabled',
            target: ctx.org?.name || ''
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].info(t(v ? 'refusedToast' : 'enabledToast'));
    };
    const warn = ()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('answers.ticket.warned'));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$audit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logAudit"])({
            actor: ctx.user?.name,
            role: ctx.role,
            action: 'notify exploitant',
            target: 'TK-2026-1042'
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Drawer$3e$__["Drawer"], {
        open: open,
        onClose: onClose,
        width: 460,
        header: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 px-[18px] pt-[18px] pb-4 text-white",
                    style: {
                        background: 'linear-gradient(135deg,#15264a,#3f65ae)'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex-none",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mascot, {
                                size: 64
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 117,
                                columnNumber: 41
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 117,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                    as: "h2",
                                    className: "m-0 text-[18px] font-extrabold leading-6",
                                    children: [
                                        t('title'),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[10px] opacity-80 align-middle",
                                            children: "P2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                            lineNumber: 119,
                                            columnNumber: 102
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 119,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[12px] text-[#dbe3f3]",
                                    children: t('sub', {
                                        org: ctx.org?.name,
                                        count: orgSites.length
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 120,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] text-[#9fe3c4] flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-[7px] h-[7px] rounded-full bg-[#2fb985]",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                            lineNumber: 121,
                                            columnNumber: 85
                                        }, this),
                                        t('status')
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 121,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 118,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            "aria-label": t('close'),
                            className: "w-10 h-10 min-w-touch rounded-chip flex items-center justify-center text-white hover:bg-white/10 cursor-pointer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Icon$3e$__["Icon"], {
                                name: "close",
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 123,
                                columnNumber: 201
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 123,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 116,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-4 pt-3",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HumanButton"], {
                        onClick: human,
                        className: "!h-[42px] !rounded-field"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 125,
                        columnNumber: 38
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 125,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
            lineNumber: 115,
            columnNumber: 9
        }, this),
        footer: st.refused ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-2.5 -my-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-1.5",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$sites$2d$ai$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SUGGESTIONS"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            disabled: typing,
                            onClick: ()=>ask(t(`suggest.${s.id}`), s.kind),
                            className: "min-h-[36px] px-2.5 rounded-chip border border-line bg-white text-[12px] cursor-pointer hover:bg-brand-soft disabled:opacity-50",
                            children: t(`suggest.${s.id}`)
                        }, s.id, false, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 132,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 130,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: (e)=>{
                        e.preventDefault();
                        ask(draft);
                    },
                    className: "flex gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "flex-1 min-w-0 flex",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "sr-only-abs",
                                    children: t('inputLabel')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 137,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: draft,
                                    onChange: (e)=>setDraft(e.target.value),
                                    placeholder: t('inputPlaceholder'),
                                    autoComplete: "off",
                                    maxLength: 300,
                                    className: "flex-1 min-w-0 h-[46px] px-3.5 rounded-field border border-line bg-white text-[14px]"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 138,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 136,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            disabled: !draft.trim() || typing,
                            "aria-label": t('send'),
                            className: "w-[46px] h-[46px] min-w-[46px] rounded-field border-0 bg-brand text-white text-[16px] cursor-pointer disabled:opacity-50 hover:bg-brand-dark",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-block rtl-flip",
                                "aria-hidden": "true",
                                children: "➤"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 141,
                                columnNumber: 246
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 141,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 135,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "m-0 text-[11px] text-muted text-center",
                    children: t('disclaimer')
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 143,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>refuse(true),
                    className: "self-center min-h-[36px] text-[12px] font-semibold text-th underline bg-transparent border-0 cursor-pointer",
                    children: t('refuse')
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 144,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
            lineNumber: 129,
            columnNumber: 9
        }, this),
        children: st.refused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "status",
                    className: "rounded-field bg-slate-soft text-th px-4 py-3 text-[13px]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            className: "block text-ink",
                            children: t('refusedTitle')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 149,
                            columnNumber: 100
                        }, this),
                        t('refusedBody')
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 149,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: ()=>refuse(false),
                    children: t('reenable')
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 150,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
            lineNumber: 148,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3 px-4 py-3.5",
            "aria-live": "polite",
            "aria-label": t('conversation'),
            role: "log",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center text-[11px] text-muted",
                    children: t('day')
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 154,
                    columnNumber: 11
                }, this),
                messages.map((m)=>m.from === 'user' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "self-end max-w-[80%] rounded-[18px_18px_6px_18px] bg-brand text-white text-[14px] px-3.5 py-2.5 rtl:rounded-[18px_18px_18px_6px]",
                        children: m.text.startsWith('seed.') ? t(m.text) : m.text
                    }, m.id, false, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 156,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 max-w-[94%]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-8 h-8 rounded-full bg-brand-soft flex-none flex items-center justify-center overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mascot, {
                                    size: 30
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 159,
                                    columnNumber: 127
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 159,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AiAnswer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AiAnswer$3e$__["AiAnswer"], {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$cx$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])('!rounded-[18px_18px_18px_6px] rtl:!rounded-[18px_18px_6px_18px]'),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnswerBody, {
                                        kind: m.kind,
                                        onClose: onClose,
                                        sites: orgSites,
                                        onWarnExploitant: warn
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                        lineNumber: 161,
                                        columnNumber: 54
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                    lineNumber: 161,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 160,
                                columnNumber: 15
                            }, this)
                        ]
                    }, m.id, true, {
                        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                        lineNumber: 158,
                        columnNumber: 13
                    }, this)),
                typing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2 items-center text-[13px] text-muted",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mascot, {
                                size: 30
                            }, void 0, false, {
                                fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                                lineNumber: 166,
                                columnNumber: 163
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                            lineNumber: 166,
                            columnNumber: 77
                        }, this),
                        t('typing')
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 166,
                    columnNumber: 13
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: end
                }, void 0, false, {
                    fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
                    lineNumber: 168,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
            lineNumber: 153,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/admin/AssistantDrawer.jsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
_s1(AssistantDrawer, "gl3NuZfxsec1k/dyMI2hQgwXhZs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoleCtx"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSlice"]
    ];
});
_c3 = AssistantDrawer;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Mascot");
__turbopack_context__.k.register(_c1, "Lnk");
__turbopack_context__.k.register(_c2, "AnswerBody");
__turbopack_context__.k.register(_c3, "AssistantDrawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/screens/admin/AssistantDrawer.jsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/screens/admin/AssistantDrawer.jsx [app-client] (ecmascript)"));
})]);

//# sourceMappingURL=src_1s8r-sf7urv17._.js.map