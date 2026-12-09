(()=>{"use strict";module.exports=["[project]/src/screens/bills/AddReportModal.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AddReportModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Modal.jsx [app-ssr] (ecmascript) <export default as Modal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Field.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/bills.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/calc.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function AddReportModal({ open, onClose, row, who }) {
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('bills');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])();
    const lng = i18n.language;
    const { register, handleSubmit, reset, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: {
            kwh: '',
            start: '',
            end: '',
            note: ''
        }
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        const p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prevPeriod"])(row);
        reset({
            kwh: '',
            start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(p.start, lng),
            end: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(p.end, lng),
            note: ''
        });
    }, [
        open,
        row,
        lng,
        reset
    ]);
    const dateRule = {
        required: t('form.required'),
        validate: (v)=>!!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v) || t('form.date')
    };
    const submit = (v)=>{
        const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v.start);
        const end = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v.end);
        const rec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addReport"])({
            siteId: row.siteId,
            billStart: start,
            billEnd: end,
            kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseNum"])(v.kwh),
            kind: 'exploitant',
            name: who.name,
            note: v.note.trim(),
            role: who.role
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('toast.reportAdded', {
            client: row.client,
            kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(rec.kwh, lng)
        }));
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Modal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Modal$3e$__["Modal"], {
        open: open,
        onClose: onClose,
        title: t('addModal.title'),
        subtitle: `${row.client} · ${row.site}`,
        description: t('addModal.hint'),
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "secondary",
                    onClick: onClose,
                    children: tc('actions.cancel')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    write: true,
                    type: "submit",
                    form: "add-report-form",
                    children: tc('actions.save')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/bills/AddReportModal.jsx",
            lineNumber: 30,
            columnNumber: 15
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            id: "add-report-form",
            noValidate: true,
            onSubmit: handleSubmit(submit),
            className: "flex flex-col gap-3.5 pt-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                    label: t('addModal.kwh'),
                    required: true,
                    inputMode: "decimal",
                    error: errors.kwh?.message,
                    ...register('kwh', {
                        required: t('form.required'),
                        validate: (v)=>{
                            const n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseNum"])(v);
                            return Number.isNaN(n) ? t('form.number') : n > 0 ? true : t('form.positive');
                        }
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                            label: t('addModal.start'),
                            required: true,
                            placeholder: t('form.datePlaceholder'),
                            inputMode: "numeric",
                            error: errors.start?.message,
                            ...register('start', dateRule)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextField"], {
                            label: t('addModal.end'),
                            required: true,
                            placeholder: t('form.datePlaceholder'),
                            inputMode: "numeric",
                            error: errors.end?.message,
                            ...register('end', {
                                ...dateRule,
                                validate: (v, all)=>{
                                    const e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v);
                                    if (!e) return t('form.date');
                                    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(all.start);
                                    return !s || e >= s || t('form.order');
                                }
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Field$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextareaField"], {
                    label: t('addModal.note'),
                    required: true,
                    rows: 3,
                    hint: t('addModal.noteHint'),
                    error: errors.note?.message,
                    ...register('note', {
                        validate: (v)=>!!v.trim() || t('form.required')
                    })
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/AddReportModal.jsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/bills/AddReportModal.jsx",
            lineNumber: 34,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/bills/AddReportModal.jsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/bills/ClientBill.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ClientBill
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.jsx [app-ssr] (ecmascript) <export default as Skeleton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/roles.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/bills.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/billGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/calc.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/icons.jsx [app-ssr] (ecmascript)");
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
const glass = 'glass-dark';
const FACTURE = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'facture');
const REPORT_URL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'facture/report');
/** Assistant bubble (design: floating, bottom-right above the tab bar) */ function AssistantFab({ label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sticky bottom-[98px] h-0 z-30 flex justify-end pointer-events-none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'assistant'),
            "aria-label": label,
            className: "pointer-events-auto -translate-y-full w-14 h-14 rounded-full bg-white overflow-hidden border-[3px] border-sun flex items-center justify-center shadow-[0_12px_30px_rgba(246,195,68,.45)] no-underline",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/img/assistant-mascot.svg",
                alt: "",
                className: "w-[46px] mt-2.5"
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 29,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/screens/bills/ClientBill.jsx",
            lineNumber: 26,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
/** write control as a link/button of the phone app: locked (tooltip « Compte en lecture seule ») in a read-only account */ function WriteLink({ href, className, lockedClassName, children, label }) {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])();
    if (ctx?.readOnly) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "relative inline-flex group",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    role: "button",
                    "aria-disabled": "true",
                    title: t('readOnly'),
                    tabIndex: 0,
                    "aria-label": `${label} — ${t('readOnly')}`,
                    className: lockedClassName,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lock"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 42,
                            columnNumber: 156
                        }, this),
                        children
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    role: "tooltip",
                    className: "hidden group-hover:block group-focus-within:block absolute top-12 end-0 w-[190px] bg-white text-ink text-[12px] font-bold px-2.5 py-2 rounded-[10px] shadow-[0_8px_20px_rgba(0,0,0,.3)] z-10",
                    children: t('readOnly')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/bills/ClientBill.jsx",
            lineNumber: 41,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 47,
        columnNumber: 10
    }, this);
}
function Header({ t, site, lead = true }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "px-1 pt-2 pb-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[13px] text-white/[.78]",
                children: t('client.siteTag', {
                    site
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "m-0 mt-0.5 text-[28px] font-extrabold [text-shadow:0_2px_12px_rgba(0,0,0,.35)]",
                children: t('client.title')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            lead ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[13px] text-white/[.78]",
                children: t('client.lead')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 55,
                columnNumber: 15
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
/* ───────────── states: loading / error / first time ───────────── */ function Loading({ t, site }) {
    const bar = (cls)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Skeleton$3e$__["Skeleton"], {
            tone: "dark",
            className: cls
        }, void 0, false, {
            fileName: "[project]/src/screens/bills/ClientBill.jsx",
            lineNumber: 62,
            columnNumber: 24
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-busy": "true",
        "aria-label": t('client.loadingLabel'),
        className: "contents",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                t: t,
                site: site,
                lead: false
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${glass} !p-[18px] flex flex-col gap-3`,
                children: [
                    bar('w-[90px] h-[22px] !rounded-[11px]'),
                    bar('w-[70%] h-3.5 !rounded-[10px]'),
                    bar('w-[60%] h-11 !rounded-[12px]'),
                    bar('w-[45%] h-3 !rounded-[10px]'),
                    bar('w-full h-[34px] !rounded-[10px]')
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${glass} !p-2`,
                children: bar('w-full h-11 !rounded-[14px]')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-2.5",
                children: [
                    0,
                    1,
                    2,
                    3
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${glass} !p-3.5 !rounded-[20px] flex flex-col gap-2`,
                        children: [
                            bar('w-[30px] h-[30px] !rounded-[10px]'),
                            bar('w-4/5 h-3 !rounded-[10px]'),
                            bar('w-3/5 h-5 !rounded-[10px]')
                        ]
                    }, i, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "m-0 text-center text-[13px] text-white/[.78]",
                children: t('client.loadingText')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
function ErrorView({ t, site, onRetry }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                t: t,
                site: site,
                lead: false
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                role: "alert",
                className: "bg-white/95 text-ink rounded-[24px] px-[18px] py-[22px] flex flex-col gap-2.5 items-center text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-14 h-14 rounded-[18px] bg-danger-soft text-danger flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Warning"], {}, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 82,
                            columnNumber: 111
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "m-0 text-[19px] font-extrabold",
                        children: t('client.errorTitle')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[14px] leading-[21px] text-ink-2",
                        children: t('client.errorBody')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onRetry,
                        className: "w-full h-12 rounded-field border-0 bg-brand text-white font-extrabold cursor-pointer",
                        children: t('client.retry')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'demandes'),
                        className: "w-full h-12 rounded-field border border-[#d8dfeb] !text-ink font-bold no-underline flex items-center justify-center",
                        children: t('client.human')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[11px] text-muted",
                        children: t('client.errorCode', {
                            code: 'EST-503'
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
function FirstTime({ t, lng }) {
    const f = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FIRST_TIME"];
    const pct = Math.ceil(f.measuredDays / f.totalDays * 100);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                t: t,
                site: f.site
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "e-t",
                className: "rounded-[26px] border border-white/[.22] px-[18px] py-5 flex flex-col gap-2.5 items-start",
                style: {
                    background: 'linear-gradient(140deg,rgba(63,101,174,.92),rgba(21,38,74,.92))'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] font-extrabold tracking-[.06em] px-2.5 py-1 rounded-[12px] bg-sun text-navy-2",
                        children: t('client.estimation')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-14 h-14 rounded-[18px] bg-white/[.14] flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Clock"], {}, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 100,
                            columnNumber: 99
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "e-t",
                        className: "m-0 text-[22px] font-extrabold",
                        children: t('client.first.title')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[14px] leading-[21px] text-white/[.78]",
                        children: t('client.first.body', {
                            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(f.inService, lng)
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-white/10 rounded-[14px] px-3 py-2.5 text-[13px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[12px] text-white/75",
                                children: t('client.first.period')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(f.periodStart, lng),
                                        " – ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(f.periodEnd, lng)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 105,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 h-2 rounded bg-white/[.15]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-2 rounded bg-sun",
                                    style: {
                                        width: `${pct}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 106,
                                    columnNumber: 60
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-[12px] text-white/75",
                                children: t('client.first.measured', {
                                    measured: f.measuredDays,
                                    total: f.totalDays
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 pt-2.5 border-t border-white/20 text-[13px] leading-[19px]",
                        children: t('client.first.simulation')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "er-t",
                className: `${glass} !p-[18px] flex flex-col gap-2.5`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "er-t",
                        className: "m-0 text-[19px] font-extrabold",
                        children: t('client.myReport')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[14px] leading-[21px]",
                        children: t('client.first.noReport')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white/95 text-ink rounded-2xl p-3 text-[12px] leading-[18px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                className: "text-[13px]",
                                children: t('client.first.whereTitle')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 115,
                                columnNumber: 82
                            }, this),
                            t('client.first.whereBody1'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: t('client.first.whereReport')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 116,
                                columnNumber: 42
                            }, this),
                            t('client.first.whereBody2'),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 border border-dashed border-[#b9c4d9] rounded-[10px] p-2 flex justify-between font-mono text-[11px] text-ink-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: t('client.first.example')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 118,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "REPORT ……… ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "bg-sun text-navy-2 px-1 py-px rounded",
                                                children: "64 kWh"
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 119,
                                                columnNumber: 30
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WriteLink, {
                        href: REPORT_URL,
                        label: t('client.first.addFirst'),
                        className: "h-12 rounded-field bg-sun !text-navy-2 font-extrabold no-underline flex items-center justify-center",
                        lockedClassName: "h-12 rounded-field bg-white/[.18] text-white/55 font-extrabold flex items-center justify-center gap-1.5 cursor-not-allowed w-full",
                        children: t('client.first.addFirst')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] text-white/[.78] text-center",
                        children: t('client.first.later')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "eq-t",
                className: `${glass} flex flex-col gap-1.5 !p-4`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "eq-t",
                        className: "m-0 text-[17px] font-extrabold",
                        children: t('client.real.title')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[13px] leading-[19px] text-white/[.78]",
                        children: t('client.first.realLater', {
                            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(f.periodEnd, lng)
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 126,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
/* ───────────── real invoice: comparison or entry form ───────────── */ function RealForm({ t, row, who, lng }) {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const guard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useWriteProps"])(true);
    const readOnly = !!ctx?.readOnly;
    const { register, handleSubmit, formState: { errors }, reset } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: {
            amount: ''
        }
    });
    const [file, setFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [fileErr, setFileErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        reset({
            amount: ''
        });
        setFile(null);
        setFileErr('');
    }, [
        row.id,
        reset
    ]);
    const onFile = (e)=>{
        const f = e.target.files?.[0];
        if (!f) return;
        if (f.size > 50 * 1024 * 1024) {
            setFile(null);
            setFileErr(t('form.fileSize'));
            return;
        }
        if (!/^(image|video)\//.test(f.type) && f.type !== 'application/pdf') {
            setFile(null);
            setFileErr(t('form.fileType'));
            return;
        }
        setFileErr('');
        setFile(f.name);
    };
    const submit = ({ amount })=>{
        if (!row.complete) {
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].error(t('client.real.cannotCompare'));
            return;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveRealInvoice"])(row.id, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseNum"])(amount), file, who)) __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('client.real.saved'));
    };
    const box = 'h-[42px] rounded-chip bg-white/95 text-ink flex items-center px-2.5 text-[13px]';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        noValidate: true,
        onSubmit: handleSubmit(submit),
        className: `${glass} !p-4 flex flex-col gap-2.5`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "flex flex-col gap-1 text-[13px] font-semibold",
                children: [
                    t('client.real.amount'),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `flex items-center h-[46px] rounded-field bg-white/95 text-ink px-3 justify-between ${errors.amount ? 'ring-2 ring-danger' : ''}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                inputMode: "decimal",
                                "aria-label": t('client.real.amount'),
                                "aria-invalid": errors.amount ? true : undefined,
                                "aria-describedby": errors.amount ? 'real-err' : undefined,
                                className: "border-0 outline-none w-[70%] bg-transparent",
                                ...guard,
                                ...register('amount', {
                                    required: t('form.required'),
                                    validate: (v)=>{
                                        const n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseNum"])(v);
                                        return Number.isNaN(n) ? t('form.number') : n > 0 ? true : t('form.positive');
                                    }
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 161,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-muted",
                                children: "DT"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this),
                    errors.amount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        id: "real-err",
                        role: "alert",
                        className: "text-[12px] font-semibold text-[#ffb3b8]",
                        children: errors.amount.message
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 166,
                        columnNumber: 26
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col gap-1 text-[12px] font-semibold",
                        children: [
                            t('client.real.start'),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: box,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.start, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 169,
                                    columnNumber: 125
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 169,
                                columnNumber: 103
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col gap-1 text-[12px] font-semibold",
                        children: [
                            t('client.real.end'),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: box,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.end, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 170,
                                    columnNumber: 123
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 170,
                                columnNumber: 101
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-2 border-dashed border-white/35 rounded-[14px] p-3.5 text-center text-[12px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: inputRef,
                        type: "file",
                        accept: "image/*,application/pdf,video/*",
                        className: "sr-only",
                        onChange: onFile,
                        "aria-label": t('client.real.file'),
                        tabIndex: -1
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>inputRef.current?.click(),
                        ...guard,
                        className: "inline-flex min-h-[44px] px-3.5 items-center rounded-chip bg-white/[.14] text-white font-bold text-[13px] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
                        children: file || t('client.real.file')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1.5 text-white/65",
                        children: t('client.real.fileMax')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this),
                    fileErr ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "alert",
                        className: "mt-1 text-[12px] font-semibold text-[#ffb3b8]",
                        children: fileErr
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 177,
                        columnNumber: 20
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            readOnly ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: true,
                        title: t('readOnly', {
                            ns: 'common'
                        }),
                        className: "h-12 rounded-field border-0 bg-white/[.18] text-white/55 font-extrabold flex items-center justify-center gap-1.5 cursor-not-allowed",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lock"], {}, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 181,
                                columnNumber: 226
                            }, this),
                            t('client.real.save')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 181,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] text-white/70 text-center",
                        children: t('client.readOnlyInput')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 182,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 180,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                className: "h-12 rounded-field border-0 bg-sun text-navy-2 font-extrabold cursor-pointer",
                children: t('client.real.save')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 184,
                columnNumber: 11
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
}
function RealCompare({ t, row, est, lng }) {
    const diff = row.real - est.total;
    const pct = diff / row.real * 100;
    const hi = Math.max(row.real, est.total);
    const sign = (n)=>n > 0 ? '+' : n < 0 ? '−' : '';
    const abs = (n)=>Math.abs(n);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${glass} !p-4`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-extrabold text-[14px]",
                        children: t('client.real.compareTitle')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 198,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2.5 flex flex-col gap-2 text-[12px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-[84px]",
                                        children: t('client.real.estimation')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 200,
                                        columnNumber: 52
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex-1 flex items-center gap-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-[22px] bg-brand rounded-e-lg border border-white/40",
                                                style: {
                                                    width: `${est.total / hi * 92}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 200,
                                                columnNumber: 166
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "whitespace-nowrap",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.total, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                    lineNumber: 200,
                                                    columnNumber: 325
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 200,
                                                columnNumber: 287
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 200,
                                        columnNumber: 115
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-[84px]",
                                        children: t('client.real.invoice')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 201,
                                        columnNumber: 52
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex-1 flex items-center gap-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-[22px] bg-navy rounded-e-lg border border-white/55",
                                                style: {
                                                    width: `${row.real / hi * 92}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 201,
                                                columnNumber: 163
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "whitespace-nowrap",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(row.real, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                    lineNumber: 201,
                                                    columnNumber: 320
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 201,
                                                columnNumber: 282
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 201,
                                        columnNumber: 112
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2.5 text-[13px]",
                        children: [
                            t('client.real.gap'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: [
                                        sign(diff),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(abs(diff), lng)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 203,
                                    columnNumber: 76
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 203,
                                columnNumber: 68
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                children: [
                                    "(",
                                    sign(pct),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(abs(pct), 1, lng),
                                    " %)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 203,
                                columnNumber: 132
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 203,
                        columnNumber: 9
                    }, this),
                    row.proof ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[11px] text-white/60",
                        children: t('client.real.proof', {
                            file: row.proof
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 204,
                        columnNumber: 22
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 197,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${glass} !p-4`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] font-bold text-white/[.78]",
                        children: t('client.real.balance')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between gap-3 text-[13px] mt-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: t('client.real.reference')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 208,
                                columnNumber: 72
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(row.real, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 208,
                                    columnNumber: 121
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 208,
                                columnNumber: 113
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between gap-3 text-[13px] mt-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: t('client.real.estimation')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 209,
                                columnNumber: 70
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.total, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 209,
                                    columnNumber: 120
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 209,
                                columnNumber: 112
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `mt-2.5 rounded-chip px-2.5 py-2 text-[13px] font-bold ${diff > 0 ? 'bg-danger-soft text-[#9b2d35]' : 'bg-ok-soft text-[#11724f]'}`,
                        children: diff > 0 ? t('client.real.loss', {
                            amount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(diff, lng)
                        }) : diff < 0 ? t('client.real.gain', {
                            amount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(-diff, lng)
                        }) : t('client.real.even')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 210,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-[20px] px-4 py-3.5 bg-ok/25 border border-[#9fe3c4]/45 text-[#c9f3df]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] font-extrabold",
                        children: t('client.real.remaining')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 215,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[22px] font-extrabold",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.transfer, lng)
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 216,
                            columnNumber: 53
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[11px]",
                        children: t('client.real.remainingHint')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 214,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 196,
        columnNumber: 5
    }, this);
}
/* ───────────── REPORT timeline ───────────── */ function ReportCards({ t, groups, etat, lng }) {
    const sub = 'text-[11px] text-white/65';
    const card = `${glass} !p-3 !rounded-2xl mt-1.5`;
    const fmtSent = (iso)=>iso.slice(0, 10) === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BILL_DAY"] ? t('client.rv.sentToday', {
            time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtHour"])(iso, lng)
        }) : t('client.rv.sentOn', {
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(iso.slice(0, 10), lng),
            time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtHour"])(iso, lng)
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        className: "list-none m-0 p-0 ps-4 border-s-2 border-white/20 flex flex-col gap-3.5",
        children: groups.map((g, gi)=>{
            const items = g.items.filter((r)=>r.status !== 'todo' && (r.status !== 'pending' || etat === 'report-en-attente' || r.sessionNew)).sort((a, b)=>b.version - a.version);
            if (!items.length) return null;
            const hasPending = items.some((r)=>r.status === 'pending');
            const current = items.find((r)=>r.status === 'validated');
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-bold text-[14px]",
                        children: t('rep.bill', {
                            from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(g.billStart, lng),
                            to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(g.billEnd, lng)
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 237,
                        columnNumber: 13
                    }, this),
                    items.map((r, ri)=>{
                        const main = ri === 0 || r.status === 'pending';
                        const head = (st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] font-extrabold",
                                children: [
                                    t('client.rv.version', {
                                        n: r.version
                                    }).toUpperCase(),
                                    " · ",
                                    st
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 240,
                                columnNumber: 36
                            }, this);
                        if (r.status === 'pending') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${card} !border-2 !border-sun`,
                            children: [
                                head(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#ffd979]",
                                    children: t('client.rv.pending')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 243,
                                    columnNumber: 25
                                }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[20px] font-extrabold",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(r.kwh, lng)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 244,
                                        columnNumber: 63
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 244,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] text-white/75",
                                    children: [
                                        fmtSent(r.at),
                                        r.proof ? ` · ${t('client.rv.proof', {
                                            file: r.proof
                                        })}` : ''
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 245,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-1.5 text-[12px] bg-sun/[.18] rounded-lg px-2 py-1.5",
                                    children: current ? t('client.rv.notCounted', {
                                        v: current.version,
                                        kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(current.kwh, lng)
                                    }) : t('client.rv.notCountedFirst')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 246,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, r.id, true, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 242,
                            columnNumber: 17
                        }, this);
                        if (r.status === 'rejected') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${card} !border-2 !border-[#f2c5c9]`,
                            children: [
                                head(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#ffb3b8]",
                                    children: t('client.rv.rejected')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 251,
                                    columnNumber: 25
                                }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[20px] font-extrabold",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(r.kwh, lng)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 252,
                                        columnNumber: 63
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 252,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-1 text-[12px] bg-danger/25 rounded-lg px-2 py-1.5",
                                    children: t('client.rv.reason', {
                                        reason: r.rejection?.reason
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 253,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `${sub} mt-1`,
                                    children: t('client.rv.rejectedBy', {
                                        by: r.rejection?.by,
                                        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.rejection?.at.slice(0, 10), lng)
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 254,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, r.id, true, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 250,
                            columnNumber: 17
                        }, this);
                        if (!main) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border border-dashed border-white/30 rounded-2xl px-3 py-2.5 mt-1.5 text-white/75",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] font-extrabold",
                                    children: [
                                        t('client.rv.version', {
                                            n: r.version
                                        }).toUpperCase(),
                                        " · ",
                                        r.status === 'replaced' ? t('client.rv.replaced', {
                                            n: r.replacedByVersion
                                        }) : t('client.rv.usedForCalc')
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 259,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `text-[18px] font-extrabold ${r.status === 'replaced' ? 'line-through' : ''}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(r.kwh, lng)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 260,
                                        columnNumber: 114
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 260,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px]",
                                    children: r.status === 'replaced' ? t('client.rv.keptHistory', {
                                        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng)
                                    }) : t('client.rv.willBeReplaced', {
                                        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng),
                                        n: items[0].version
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 261,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, r.id, true, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 258,
                            columnNumber: 17
                        }, this);
                        const exp = r.enteredBy.kind === 'exploitant';
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: card,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] font-extrabold",
                                        children: [
                                            t('client.rv.version', {
                                                n: r.version
                                            }).toUpperCase(),
                                            " · ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#9fe3c4]",
                                                children: t('client.rv.validated')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 268,
                                                columnNumber: 124
                                            }, this),
                                            exp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    " · ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[#d9cdf7]",
                                                        children: t('client.rv.byExploitant')
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                        lineNumber: 268,
                                                        columnNumber: 202
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 268,
                                                columnNumber: 197
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 268,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[20px] font-extrabold",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(r.kwh, lng)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                            lineNumber: 269,
                                            columnNumber: 65
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 269,
                                        columnNumber: 21
                                    }, this),
                                    r.invoiceNo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: sub,
                                        children: [
                                            t('client.rv.invoice', {
                                                no: r.invoiceNo,
                                                date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.issuedAt, lng)
                                            }),
                                            " · ",
                                            t('client.rv.proof', {
                                                file: r.proof
                                            })
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 270,
                                        columnNumber: 36
                                    }, this) : null,
                                    exp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] bg-violet/25 rounded-lg px-2 py-1.5 mt-1",
                                        children: [
                                            "« ",
                                            r.note,
                                            " »"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 271,
                                        columnNumber: 28
                                    }, this) : null,
                                    exp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `${sub} mt-1`,
                                        children: t('client.rv.enteredBy', {
                                            name: r.enteredBy.name,
                                            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 272,
                                        columnNumber: 28
                                    }, this) : null,
                                    r.reason ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: sub,
                                        children: [
                                            r.reason,
                                            " · ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 273,
                                        columnNumber: 33
                                    }, this) : null,
                                    !r.invoiceNo && !exp && !r.reason ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: sub,
                                        children: t('client.rv.enteredOn', {
                                            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 274,
                                        columnNumber: 58
                                    }, this) : null,
                                    gi === 0 && !hasPending && !exp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WriteLink, {
                                        href: `${REPORT_URL}?corriger=${r.id}`,
                                        label: t('client.rv.correct'),
                                        className: "text-[12px] font-bold inline-flex items-center min-h-[44px]",
                                        lockedClassName: "text-[12px] font-bold text-white/45 inline-flex gap-1 items-center min-h-[44px] cursor-not-allowed",
                                        children: t('client.rv.correct')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 276,
                                        columnNumber: 23
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 267,
                                columnNumber: 19
                            }, this)
                        }, r.id, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 266,
                            columnNumber: 17
                        }, this);
                    })
                ]
            }, g.billStart, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 236,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 229,
        columnNumber: 5
    }, this);
}
/* ───────────── main screen ───────────── */ function Loaded({ lng, etat }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('bills');
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [bills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('bills');
    const [toastOpen, setToastOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(etat === 'report-en-attente');
    const [idx, setIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setToastOpen(etat === 'report-en-attente');
        setIdx(null);
    }, [
        etat
    ]);
    const perimeter = ctx?.perimeter;
    const site = perimeter?.[0];
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const ids = (perimeter || []).map((s)=>s.id);
        return bills.estimates.filter((e)=>ids.includes(e.siteId)).sort((a, b)=>a.start.localeCompare(b.start)).map((e)=>{
            const rep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reportUsed"])(e, bills.reports);
            return {
                ...e,
                rep,
                est: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["computeEstimate"])(e, rep)
            };
        });
    }, [
        bills,
        perimeter
    ]);
    if (!rows.length || !site) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FirstTime, {
        t: t,
        lng: lng
    }, void 0, false, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 305,
        columnNumber: 37
    }, this);
    const def = etat === 'comparee' ? Math.max(0, rows.findIndex((r)=>r.status === 'compared')) : rows.length - 1;
    const i = idx ?? def;
    const row = rows[i];
    const est = row.est;
    const groups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["groupReports"])(bills.reports, row.siteId);
    const who = {
        name: ctx.user.name,
        role: 'client'
    };
    const current = row.start <= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BILL_DAY"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BILL_DAY"] <= row.end;
    const part = row.complete ? null : t('drawer.kpi.partial', {
        cov: t('drawer.cov', {
            measured: row.measured,
            total: row.total
        })
    });
    const kpis = [
        {
            icon: '↓',
            tone: '#f6c344',
            label: t('drawer.kpi.import'),
            value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.imp, lng),
            sub: part || t('drawer.kpi.importSub'),
            warn: !row.complete
        },
        {
            icon: '↑',
            tone: '#cbbcf2',
            label: t('drawer.kpi.inject'),
            value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.inj, lng),
            sub: part || t('drawer.kpi.injectSub'),
            warn: !row.complete
        },
        {
            icon: '◎',
            tone: '#9fe3c4',
            label: t('drawer.kpi.credit'),
            value: est ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.credit, lng) : t('drawer.kpi.notComputed'),
            sub: est ? t('drawer.kpi.creditSub', {
                rep: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.rep, lng)
            }) : t('drawer.kpi.missingSub'),
            warn: !est
        },
        {
            icon: '≡',
            tone: '#c9d8f5',
            label: t('client.kpi.net'),
            value: est ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.net, lng) : t('drawer.kpi.notComputed'),
            sub: est ? t('client.kpi.netSub') : t('drawer.kpi.missingSub'),
            warn: !est
        }
    ];
    const line = (label, value, { sub, w = 400 } = {})=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex justify-between gap-2.5 py-[7px] border-b border-white/[.08]",
            style: {
                fontWeight: w
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        label,
                        sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "block text-[11px] font-normal text-white/60",
                            children: sub
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 322,
                            columnNumber: 27
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                    lineNumber: 322,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "whitespace-nowrap",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 322,
                        columnNumber: 152
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                    lineNumber: 322,
                    columnNumber: 116
                }, this)
            ]
        }, label + value, true, {
            fileName: "[project]/src/screens/bills/ClientBill.jsx",
            lineNumber: 321,
            columnNumber: 5
        }, this);
    const navBtn = 'w-11 h-11 rounded-[14px] border-0 bg-white/[.12] text-white text-[20px] cursor-pointer disabled:cursor-default';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            toastOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "status",
                "aria-live": "polite",
                className: "sticky top-3 z-20 flex gap-2.5 items-center bg-white text-ink rounded-2xl px-3.5 py-3 shadow-[0_16px_40px_rgba(0,0,0,.35)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-7 h-7 rounded-full bg-ok-soft text-ok flex items-center justify-center font-extrabold flex-none",
                        "aria-hidden": "true",
                        children: "✓"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 330,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex-1 text-[13px] leading-[18px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                className: "block",
                                children: t('client.toast.title')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 331,
                                columnNumber: 63
                            }, this),
                            t('client.toast.body')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 331,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setToastOpen(false),
                        "aria-label": t('actions.close', {
                            ns: 'common'
                        }),
                        className: "w-11 h-11 -me-2 text-[18px] text-muted cursor-pointer bg-transparent border-0",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 332,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 329,
                columnNumber: 9
            }, this) : null,
            ctx?.readOnly ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "status",
                className: "flex gap-2.5 items-start bg-white/95 text-ink rounded-[18px] px-3.5 py-3 shadow-[0_10px_28px_rgba(0,0,0,.25)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-8 h-8 rounded-[10px] bg-[#fff2e0] text-[#8a5414] flex items-center justify-center flex-none",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lock"], {}, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 337,
                            columnNumber: 123
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 337,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[13px] leading-[19px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                className: "block text-[14px]",
                                children: t('readOnly', {
                                    ns: 'common'
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 338,
                                columnNumber: 56
                            }, this),
                            t('client.readOnlyBody'),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'demandes'),
                                className: "!text-brand font-bold",
                                children: t('client.readOnlyLink')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 338,
                                columnNumber: 163
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 338,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 336,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                t: t,
                site: site.name
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 341,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "hero-t",
                className: "rounded-[26px] border border-white/[.22] p-[18px] shadow-[0_20px_50px_rgba(0,0,0,.35)] flex flex-col gap-2",
                style: {
                    background: 'linear-gradient(140deg,rgba(63,101,174,.92),rgba(21,38,74,.92))'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1.5 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-extrabold tracking-[.06em] px-2.5 py-1 rounded-[12px] bg-sun text-navy-2",
                                children: t('client.estimation')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 345,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-bold px-2.5 py-1 rounded-[12px] bg-white/[.16]",
                                children: t(`status.${row.status}`)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 346,
                                columnNumber: 11
                            }, this),
                            !row.complete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-bold px-2.5 py-1 rounded-[12px] bg-[#fff2e0] text-[#8a5414]",
                                children: t('drawer.missingBadge')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 347,
                                columnNumber: 28
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 344,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "hero-t",
                        className: "m-0 mt-1.5 text-[13px] font-semibold text-white/[.78]",
                        children: t('client.amountLabel', {
                            period: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodLabel"])(row, lng)
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 349,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-extrabold tracking-[-.02em] leading-[1.1]",
                        style: {
                            fontSize: est ? 42 : 30
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                            children: est ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.total, lng) : t('incomplete')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 350,
                            columnNumber: 109
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 350,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] text-white/[.78]",
                        children: est ? t('drawer.taxIncl') : t('client.amountMissingSub')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 351,
                        columnNumber: 9
                    }, this),
                    !row.complete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] bg-white/10 rounded-chip px-2.5 py-2",
                        children: [
                            t('drawer.gap', {
                                from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.gapFrom, lng),
                                to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.gapTo, lng)
                            }),
                            " · ",
                            t('drawer.cov', {
                                measured: row.measured,
                                total: row.total
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 352,
                        columnNumber: 26
                    }, this) : null,
                    current ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[11px] text-white/[.78]",
                        children: t('client.current', {
                            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.at.slice(0, 10), lng)
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 353,
                        columnNumber: 20
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 mt-1.5 pt-2.5 border-t border-white/20 text-[13px] leading-[19px]",
                        children: t('client.simulation')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 354,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 343,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": t('client.periodNav'),
                className: `${glass} !p-1.5 flex items-center justify-between`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setIdx(Math.max(0, i - 1)),
                        disabled: i === 0,
                        "aria-label": t('client.prev'),
                        className: `${navBtn} disabled:opacity-35`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            className: "rtl-flip",
                            children: "‹"
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 358,
                            columnNumber: 167
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 358,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[12px] text-white/75",
                                children: t('client.periodNav')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 359,
                                columnNumber: 57
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-extrabold",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodLabel"])(row, lng)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 359,
                                    columnNumber: 161
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 359,
                                columnNumber: 129
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 359,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setIdx(Math.min(rows.length - 1, i + 1)),
                        disabled: i === rows.length - 1,
                        "aria-label": t('client.next'),
                        className: `${navBtn} disabled:opacity-35`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            className: "rtl-flip",
                            children: "›"
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                            lineNumber: 360,
                            columnNumber: 195
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 360,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 357,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-2.5",
                children: kpis.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${glass} !py-3 !px-3.5 !rounded-[20px]`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-[30px] h-[30px] rounded-[10px] text-navy-2 flex items-center justify-center font-extrabold",
                                style: {
                                    background: k.tone
                                },
                                "aria-hidden": "true",
                                children: k.icon
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 366,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1.5 text-[12px] text-white/75 font-semibold",
                                children: k.label
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 367,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[18px] font-extrabold",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                    children: k.value
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                    lineNumber: 368,
                                    columnNumber: 57
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 368,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px]",
                                style: {
                                    color: k.warn ? '#ffd79a' : 'rgba(255,255,255,.6)'
                                },
                                children: k.sub
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 369,
                                columnNumber: 13
                            }, this)
                        ]
                    }, k.label, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 365,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 363,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                className: `${glass} !p-4`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                        className: "cursor-pointer font-extrabold text-[16px] list-none flex justify-between items-center min-h-[44px] [&::-webkit-details-marker]:hidden",
                        children: [
                            t('client.detail'),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                children: "▾"
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 375,
                                columnNumber: 184
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 375,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12px] text-white/75 mt-0.5",
                        children: t('client.detailGrid', {
                            grid: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].id,
                            since: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].since, lng)
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 376,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2.5 text-[12px] bg-white/[.08] rounded-chip px-2.5 py-2",
                        children: t('client.detailDisclaimer')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 377,
                        columnNumber: 9
                    }, this),
                    est ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[13px] mt-2",
                        children: [
                            line(t('drawer.line.import'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.imp, lng)),
                            line(t('drawer.line.report'), `− ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.rep, lng)}`),
                            line(t('drawer.line.inject'), `− ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.inj, lng)}`),
                            line(t('drawer.line.net'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.net, lng), {
                                sub: t('drawer.line.netRule'),
                                w: 800
                            }),
                            est.tranches.map((x)=>line(x.to === null ? t('drawer.line.trancheLast', {
                                    n: x.n,
                                    from: x.from
                                }) : t('drawer.line.tranche', {
                                    n: x.n,
                                    from: x.from,
                                    to: x.to
                                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(x.amount, lng), {
                                    sub: t('client.trancheCalc', {
                                        kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(x.kwh, lng),
                                        price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(x.price, lng)
                                    })
                                })),
                            line(t('drawer.line.fixed'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.fixedFee, lng)),
                            line(t('drawer.line.meter'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.meterRental, lng)),
                            line(t('client.taxLabel'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.tax, lng), {
                                sub: t('client.taxSub', {
                                    rate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].localTaxPerKwh, lng)
                                })
                            }),
                            line(t('drawer.line.subtotal'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.subtotal, lng), {
                                w: 700
                            }),
                            line(t('drawer.line.vat', {
                                rate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].vatRate * 100, 0, lng)
                            }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.vat, lng)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between mt-2.5 px-3 py-2.5 rounded-chip bg-white/95 text-navy-2 font-extrabold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: t('drawer.line.total')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 390,
                                        columnNumber: 122
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.total, lng)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                            lineNumber: 390,
                                            columnNumber: 165
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 390,
                                        columnNumber: 159
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 390,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center mt-2 px-3 py-2.5 rounded-chip bg-ok/25 border border-[#9fe3c4]/45 text-[#c9f3df]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: t('drawer.line.transfer')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 392,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-[11px]",
                                                children: t('client.transferRule')
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                                lineNumber: 392,
                                                columnNumber: 65
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 392,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.transfer, lng)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                            lineNumber: 392,
                                            columnNumber: 149
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 392,
                                        columnNumber: 141
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 391,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 379,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2.5 text-[13px] bg-[#fff2e0] text-[#5b3a0c] rounded-chip px-3 py-2.5",
                        children: t('drawer.notComputedTitle')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 395,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 374,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "rep-t",
                className: "flex flex-col gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "rep-t",
                                className: "m-0 text-[19px] font-extrabold",
                                children: t('client.myReport')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 400,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WriteLink, {
                                href: REPORT_URL,
                                label: t('client.add'),
                                className: "h-[44px] px-3.5 rounded-field bg-sun !text-navy-2 font-extrabold no-underline inline-flex items-center",
                                lockedClassName: "h-[44px] px-3.5 rounded-field bg-white/[.18] text-white/55 font-extrabold inline-flex items-center gap-1.5 cursor-not-allowed",
                                children: t('client.add')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 401,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[13px] leading-[19px] text-white/[.78]",
                        children: t('client.reportHelp')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 404,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ReportCards, {
                        t: t,
                        groups: groups,
                        etat: etat,
                        lng: lng
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 405,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 398,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-label": t('client.helpAria'),
                className: "glass-dark !p-0 !py-3.5 !px-4 flex gap-3 items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/img/assistant-mascot.svg",
                        alt: "",
                        className: "w-[52px] flex-none"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 410,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                className: "text-[14px]",
                                children: t('client.help.title')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 412,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'assistant'),
                                        className: "min-h-[44px] px-3 rounded-chip bg-white/95 !text-navy-2 text-[13px] font-bold no-underline inline-flex items-center",
                                        children: t('client.help.assistant')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 414,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'demandes'),
                                        className: "min-h-[44px] px-3 rounded-chip border border-white/40 !text-white text-[13px] font-bold no-underline inline-flex items-center",
                                        children: t('client.human')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                        lineNumber: 415,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 413,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] text-white/65",
                                children: t('client.help.ai')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                                lineNumber: 417,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 411,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 408,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "real-t",
                className: "flex flex-col gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "real-t",
                        className: "m-0 text-[19px] font-extrabold",
                        children: t('client.real.title')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 422,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[13px] leading-[19px] text-white/[.78]",
                        children: t('client.real.lead')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 423,
                        columnNumber: 9
                    }, this),
                    row.real && est ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RealCompare, {
                        t: t,
                        row: row,
                        est: est,
                        lng: lng
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 424,
                        columnNumber: 28
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RealForm, {
                        t: t,
                        row: row,
                        who: who,
                        lng: lng
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientBill.jsx",
                        lineNumber: 424,
                        columnNumber: 82
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 421,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 327,
        columnNumber: 5
    }, this);
}
function ClientBill() {
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('bills');
    const lng = i18n.language;
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [etat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('etat');
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(etat === 'chargement' ? 'loading' : etat === 'erreur' ? 'error' : 'ready');
    const [attempt, setAttempt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const site = ctx?.perimeter?.[0]?.name || '';
    // demo: « chargement » → after a moment the service fails; « Réessayer » reloads, then the data shows.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setPhase(etat === 'chargement' ? 'loading' : etat === 'erreur' ? 'error' : 'ready');
        setAttempt(0);
    }, [
        etat
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (phase !== 'loading') return undefined;
        const id = setTimeout(()=>setPhase(etat === 'chargement' && attempt === 0 ? 'error' : 'ready'), attempt === 0 ? 1600 : 900);
        return ()=>clearTimeout(id);
    }, [
        phase,
        attempt,
        etat
    ]);
    const retry = ()=>{
        setAttempt((a)=>a + 1);
        setPhase('loading');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            phase === 'loading' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Loading, {
                t: t,
                site: site
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 457,
                columnNumber: 30
            }, this) : phase === 'error' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ErrorView, {
                t: t,
                site: site,
                onRetry: retry
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 457,
                columnNumber: 82
            }, this) : etat === 'vide' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FirstTime, {
                t: t,
                lng: lng
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 457,
                columnNumber: 150
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Loaded, {
                lng: lng,
                etat: etat
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 457,
                columnNumber: 182
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AssistantFab, {
                label: t('client.assistant')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/ClientBill.jsx",
                lineNumber: 458,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientBill.jsx",
        lineNumber: 456,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/bills/ClientReport.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ClientReport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$description$2f$description$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/description/description.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/roles.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/bills.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/calc.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/icons.jsx [app-ssr] (ecmascript)");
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
const FACTURE = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$roles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hrefFor"])('client', 'facture');
const inputCls = 'h-[46px] rounded-field border border-[#d8dfeb] bg-white px-3 text-[14px] text-ink w-full box-border aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger disabled:bg-[#f3f5f9] disabled:text-muted disabled:cursor-not-allowed';
const labelCls = 'flex flex-col gap-1 text-[13px] font-bold text-ink';
function ClientReport() {
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('bills');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])();
    const lng = i18n.language;
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const readOnly = !!ctx?.readOnly;
    const [bills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('bills');
    const [fix] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('corriger');
    const target = bills.reports.find((r)=>r.id === fix);
    const siteId = ctx?.perimeter?.[0]?.id;
    const [file, setFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: 'facture-nov-dec.pdf',
        kind: 'PDF',
        size: '412 Ko'
    });
    const [fileErr, setFileErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const fileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { register, handleSubmit, reset, trigger, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: {
            kwh: '77',
            start: '01/11/2026',
            end: '',
            invoiceNo: '',
            issuedAt: ''
        },
        mode: 'onSubmit'
    });
    // correction: start from the period / value of the REPORT being corrected
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (target) {
            reset({
                kwh: String(target.kwh),
                start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(target.billStart, lng),
                end: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(target.billEnd, lng),
                invoiceNo: target.invoiceNo || '',
                issuedAt: target.issuedAt ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(target.issuedAt, lng) : ''
            });
            setFile(target.proof ? {
                name: target.proof,
                kind: 'PDF',
                size: ''
            } : null);
        }
    }, [
        target?.id
    ]); // eslint-disable-line react-hooks/exhaustive-deps
    // the design shows the form with its validation error already displayed
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!fix) trigger(undefined, {
            shouldFocus: false
        });
    }, [
        fix,
        trigger
    ]);
    const close = ()=>router.push(FACTURE);
    const dateRule = {
        required: t('form.requiredDot'),
        validate: (v)=>!!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v) || t('form.date')
    };
    const submit = (v)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addReport"])({
            siteId,
            billStart: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v.start),
            billEnd: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v.end),
            kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseNum"])(v.kwh),
            invoiceNo: v.invoiceNo.trim() || null,
            issuedAt: v.issuedAt.trim() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v.issuedAt) : null,
            proof: file?.name || null,
            kind: 'client',
            name: ctx.user.name,
            role: 'client'
        });
        router.push(`${FACTURE}?etat=report-en-attente`);
    };
    const onFile = (e)=>{
        const f = e.target.files?.[0];
        if (!f) return;
        if (f.size > 50 * 1024 * 1024) {
            setFileErr(t('form.fileSize'));
            return;
        }
        if (!/^image\//.test(f.type) && f.type !== 'application/pdf') {
            setFileErr(t('form.fileTypeReport'));
            return;
        }
        setFileErr('');
        setFile({
            name: f.name,
            kind: f.type === 'application/pdf' ? 'PDF' : 'IMG',
            size: `${Math.max(1, Math.round(f.size / 1024))} Ko`
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "blur-[2px] opacity-55",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-[30px] mx-1 text-[28px] font-extrabold",
                        children: t('client.title')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientReport.jsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass-dark mt-4 h-[200px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientReport.jsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass-dark mt-3.5 h-[120px]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientReport.jsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientReport.jsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                open: true,
                onClose: close,
                className: "relative z-[70]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogBackdrop"], {
                        className: "fixed inset-0 bg-[rgba(13,24,50,.55)]"
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientReport.jsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-0 flex items-end justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogPanel"], {
                            className: "w-full max-w-phone max-h-[92%] overflow-y-auto bg-[#f6f8fd] text-ink rounded-t-[28px] px-[18px] pt-5 pb-7 flex flex-col gap-3 shadow-[0_-20px_50px_rgba(0,0,0,.35)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "aria-hidden": "true",
                                    className: "w-11 h-[5px] rounded-[3px] bg-[#c9d2e3] self-center"
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-start gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                                    as: "h1",
                                                    className: "m-0 text-[20px] font-extrabold",
                                                    children: t('report.title')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 85,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$description$2f$description$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Description"], {
                                                    className: "text-[13px] text-th",
                                                    children: t('report.lead')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 86,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 84,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: FACTURE,
                                            "aria-label": tc('actions.close'),
                                            className: "w-11 h-11 rounded-chip border border-line bg-white !text-ink flex items-center justify-center no-underline text-[18px] flex-none",
                                            children: "×"
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 88,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                    lineNumber: 83,
                                    columnNumber: 13
                                }, this),
                                readOnly ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    role: "status",
                                    className: "flex gap-2 items-center bg-[#fff2e0] text-[#8a5414] rounded-chip px-3 py-2 text-[13px] font-semibold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lock"], {}, void 0, false, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 90,
                                            columnNumber: 157
                                        }, this),
                                        t('client.readOnlyInput')
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                    lineNumber: 90,
                                    columnNumber: 25
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    noValidate: true,
                                    onSubmit: handleSubmit(submit),
                                    className: "flex flex-col gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: labelCls,
                                            children: [
                                                t('report.kwh'),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    inputMode: "decimal",
                                                    disabled: readOnly,
                                                    "aria-invalid": errors.kwh ? true : undefined,
                                                    "aria-describedby": errors.kwh ? 'rm-kwh' : undefined,
                                                    className: inputCls,
                                                    ...register('kwh', {
                                                        required: t('form.requiredDot'),
                                                        validate: (v)=>{
                                                            const n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseNum"])(v);
                                                            return Number.isNaN(n) ? t('form.number') : n > 0 ? true : t('form.positive');
                                                        }
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 93,
                                                    columnNumber: 17
                                                }, this),
                                                errors.kwh ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    id: "rm-kwh",
                                                    role: "alert",
                                                    className: "text-[12px] font-semibold text-danger",
                                                    children: errors.kwh.message
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 95,
                                                    columnNumber: 31
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: `${labelCls} flex-1`,
                                                    children: [
                                                        t('report.start'),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            inputMode: "numeric",
                                                            disabled: readOnly,
                                                            placeholder: t('form.datePlaceholder'),
                                                            "aria-invalid": errors.start ? true : undefined,
                                                            "aria-describedby": errors.start ? 'rm-s' : undefined,
                                                            className: inputCls,
                                                            ...register('start', dateRule)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 99,
                                                            columnNumber: 19
                                                        }, this),
                                                        errors.start ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            id: "rm-s",
                                                            role: "alert",
                                                            className: "text-[12px] font-semibold text-danger",
                                                            children: errors.start.message
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 100,
                                                            columnNumber: 35
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 98,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: `${labelCls} flex-1`,
                                                    children: [
                                                        t('report.end'),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            inputMode: "numeric",
                                                            disabled: readOnly,
                                                            placeholder: t('form.datePlaceholder'),
                                                            "aria-invalid": errors.end ? true : undefined,
                                                            "aria-describedby": errors.end ? 'rm-e' : undefined,
                                                            className: inputCls,
                                                            ...register('end', {
                                                                ...dateRule,
                                                                validate: (v, all)=>{
                                                                    const e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v);
                                                                    if (!e) return t('form.date');
                                                                    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(all.start);
                                                                    return !s || e >= s || t('form.order');
                                                                }
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 103,
                                                            columnNumber: 19
                                                        }, this),
                                                        errors.end ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            id: "rm-e",
                                                            role: "alert",
                                                            className: "text-[12px] font-semibold text-danger",
                                                            children: errors.end.message
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 105,
                                                            columnNumber: 33
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 102,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                            className: "border border-line rounded-2xl px-3 py-2.5 m-0 flex flex-col gap-2.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                    className: "text-[11px] font-extrabold tracking-[.06em] text-muted px-1",
                                                    children: t('report.recommended')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 109,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: `${labelCls} flex-1`,
                                                            children: [
                                                                t('report.invoiceNo'),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    disabled: readOnly,
                                                                    placeholder: "EX-…",
                                                                    className: inputCls,
                                                                    ...register('invoiceNo')
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 112,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 111,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: `${labelCls} flex-1`,
                                                            children: [
                                                                t('report.issuedAt'),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    inputMode: "numeric",
                                                                    disabled: readOnly,
                                                                    placeholder: t('form.datePlaceholder'),
                                                                    "aria-invalid": errors.issuedAt ? true : undefined,
                                                                    "aria-describedby": errors.issuedAt ? 'rm-i' : undefined,
                                                                    className: inputCls,
                                                                    ...register('issuedAt', {
                                                                        validate: (v)=>!v.trim() || !!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseFrDate"])(v) || t('form.date')
                                                                    })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 115,
                                                                    columnNumber: 21
                                                                }, this),
                                                                errors.issuedAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    id: "rm-i",
                                                                    role: "alert",
                                                                    className: "text-[12px] font-semibold text-danger",
                                                                    children: errors.issuedAt.message
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 117,
                                                                    columnNumber: 40
                                                                }, this) : null
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 114,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 110,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: labelCls,
                                                    children: [
                                                        t('report.proof'),
                                                        file ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2.5 rounded-field bg-brand-soft border border-[#d8dfeb] px-2.5 py-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-[10px] font-extrabold bg-brand text-white rounded-lg px-1.5 py-1.5",
                                                                    children: file.kind
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 123,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "flex-1 text-[13px] min-w-0 break-words",
                                                                    children: [
                                                                        file.name,
                                                                        file.size ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "block text-[11px] font-medium text-muted",
                                                                            children: [
                                                                                file.kind,
                                                                                " · ",
                                                                                file.size
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                            lineNumber: 124,
                                                                            columnNumber: 104
                                                                        }, this) : null
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 124,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    disabled: readOnly,
                                                                    "aria-label": t('report.remove'),
                                                                    onClick: ()=>setFile(null),
                                                                    className: "w-11 h-11 rounded-chip bg-white flex items-center justify-center cursor-pointer border-0 disabled:cursor-not-allowed",
                                                                    children: "×"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 125,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 122,
                                                            columnNumber: 21
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    ref: fileRef,
                                                                    type: "file",
                                                                    accept: "image/*,application/pdf",
                                                                    className: "sr-only",
                                                                    tabIndex: -1,
                                                                    onChange: onFile,
                                                                    "aria-label": t('report.proof')
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 129,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    disabled: readOnly,
                                                                    onClick: ()=>fileRef.current?.click(),
                                                                    className: "min-h-[44px] rounded-field border border-dashed border-[#b9c4d9] bg-white text-ink-2 text-[13px] font-semibold cursor-pointer disabled:cursor-not-allowed",
                                                                    children: t('report.addProof')
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                                    lineNumber: 130,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 128,
                                                            columnNumber: 21
                                                        }, this),
                                                        fileErr ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            role: "alert",
                                                            className: "text-[12px] font-semibold text-danger",
                                                            children: fileErr
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 133,
                                                            columnNumber: 30
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 120,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[12px] text-muted",
                                            children: t('report.hint')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 136,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: FACTURE,
                                                    className: "flex-1 h-12 rounded-field border border-[#d8dfeb] bg-white !text-ink font-bold no-underline flex items-center justify-center",
                                                    children: tc('actions.cancel')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 138,
                                                    columnNumber: 17
                                                }, this),
                                                readOnly ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    disabled: true,
                                                    title: tc('readOnly'),
                                                    className: "flex-1 h-12 rounded-field border-0 bg-brand/50 text-white font-extrabold flex items-center justify-center gap-1.5 cursor-not-allowed",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$icons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lock"], {}, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                            lineNumber: 140,
                                                            columnNumber: 220
                                                        }, this),
                                                        tc('actions.save')
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 140,
                                                    columnNumber: 21
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "submit",
                                                    className: "flex-1 h-12 rounded-field border-0 bg-brand text-white font-extrabold cursor-pointer",
                                                    children: tc('actions.save')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                                    lineNumber: 141,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                            lineNumber: 137,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/ClientReport.jsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/bills/ClientReport.jsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/ClientReport.jsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/ClientReport.jsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/ClientReport.jsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/bills/EstimateDrawer.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>EstimateDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Button.jsx [app-ssr] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Drawer$3e$__ = __turbopack_context__.i("[project]/src/components/ui/Drawer.jsx [app-ssr] (ecmascript) <export default as Drawer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__ = __turbopack_context__.i("[project]/src/components/ui/notify.js [app-ssr] (ecmascript) <export default as notify>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/billGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/bills.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/calc.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$AddReportModal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/AddReportModal.jsx [app-ssr] (ecmascript)");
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
const ST = {
    provisional: [
        '#fff4d6',
        '#5b4a12'
    ],
    validated: [
        '#e9f8f2',
        '#11724f'
    ],
    compared: [
        '#edf3ff',
        '#315493'
    ]
};
const REP_COLOR = {
    pending: '#a8661a',
    todo: '#a8661a',
    validated: '#11724f',
    rejected: '#c3454e'
};
const card = 'bg-white rounded-[18px] shadow-[0_6px_20px_rgba(22,42,82,.06)]';
/** Line of the calculation detail: label (+ small sub-line) on the start side, amount on the end side. */ function Line({ label, sub, value, strong = false, border = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex justify-between gap-3 py-1.5 ${strong ? 'font-extrabold' : ''} ${border ? 'border-b border-line' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    label,
                    sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block text-[11px] font-medium text-muted",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 23,
                        columnNumber: 27
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "whitespace-nowrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: value
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                    lineNumber: 24,
                    columnNumber: 43
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
function EstimateDrawer({ row, role, onClose }) {
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('bills');
    const { t: tc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])();
    const lng = i18n.language;
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [bills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('bills');
    const [rejecting, setRejecting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [refusing, setRefusing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null); // id of the pending REPORT being refused
    const [adding, setAdding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const who = {
        name: ctx?.user?.name || '—',
        role
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setRejecting(false);
        setRefusing(null);
    }, [
        row?.id
    ]);
    const rep = row ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reportUsed"])(row, bills.reports) : 0;
    const est = row ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["computeEstimate"])(row, rep) : null;
    const reports = row ? bills.reports.filter((r)=>r.siteId === row.siteId) : [];
    const cov = row && !row.complete ? t('drawer.cov', {
        measured: row.measured,
        total: row.total
    }) : '';
    const gap = row && !row.complete ? t('drawer.gap', {
        from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.gapFrom, lng),
        to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(row.gapTo, lng)
    }) : '';
    const partial = t('drawer.kpi.partial', {
        cov
    });
    const label = row ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodLabel"])(row, lng) : '';
    /* ───────── REPORT history (non-replaced versions; see mocks/bills.js) ───────── */ const history = reports.filter((r)=>r.status !== 'replaced');
    const byLine = (r)=>{
        const group = reports.filter((x)=>x.billStart === r.billStart);
        if (r.status === 'todo') return t('rep.by.todoHint');
        if (r.status === 'rejected') return t('rep.by.rejected', {
            by: r.rejection?.by,
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.rejection?.at.slice(0, 10), lng),
            reason: r.rejection?.reason
        });
        if (r.status === 'pending') {
            const cur = group.find((x)=>x.status === 'validated');
            return cur ? t('rep.by.pending', {
                name: r.enteredBy.name,
                date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDayTime"])(r.at, lng),
                v: cur.version,
                kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(cur.kwh, lng)
            }) : t('rep.by.pendingFirst', {
                name: r.enteredBy.name,
                date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDayTime"])(r.at, lng)
            });
        }
        if (r.justNow) {
            const old = group.find((x)=>x.replacedByVersion === r.version);
            return old ? t('rep.by.justNow', {
                v: old.version,
                kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(old.kwh, lng)
            }) : t('rep.by.justNowFirst');
        }
        const old = group.find((x)=>x.status === 'replaced' && x.version === r.version - 1);
        if (old) return t('rep.by.replaces', {
            v: old.version,
            kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(old.kwh, lng),
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(old.replacedAt.slice(0, 10), lng)
        });
        if (r.enteredBy.kind === 'exploitant') return t('rep.by.exploitant', {
            name: r.enteredBy.name,
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng),
            note: r.noteShort || r.note
        });
        return t(r.proof ? 'rep.by.clientProof' : 'rep.by.client', {
            name: r.enteredBy.name,
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(r.at.slice(0, 10), lng)
        });
    };
    const doValidate = ()=>{
        if (!row.complete) return;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateEstimate"])(row.id, who)) {
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('toast.validated', {
                client: row.client,
                period: label
            }));
            onClose();
        }
    };
    const doValidateReport = (r)=>{
        const rec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateReport"])(r.id, who);
        if (rec) __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('toast.reportValidated', {
            client: rec.enteredBy.name,
            kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(rec.kwh, lng)
        }));
    };
    const byDisplay = row ? row.self ? t('drawer.byYou') : t('drawer.by', {
        name: row.by,
        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDayTime"])(row.byAt, lng)
    }) : '';
    const rej = row?.rejection;
    const rejText = rej ? t(rej.self ? 'drawer.rejectionYou' : 'drawer.rejection', {
        by: rej.by,
        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(rej.at.slice(0, 10), lng),
        reason: rej.reason
    }) : '';
    const stBg = row ? ST[row.status] : ST.provisional;
    const header = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white border-b border-line px-[22px] py-[18px] flex gap-3 items-start",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        as: "h2",
                        className: "m-0 text-[19px] font-extrabold",
                        children: row ? `${row.client} · ${row.site}` : ''
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    row ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1.5 flex flex-wrap gap-2 items-center text-[13px] text-th",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-[9px] py-[3px] rounded-[12px] text-[12px] font-bold",
                                style: {
                                    background: stBg[0],
                                    color: stBg[1]
                                },
                                children: t(`status.${row.status}`)
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this),
                            !row.complete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-[9px] py-[3px] rounded-[12px] text-[12px] font-bold bg-[#fff2e0] text-[#8a5414]",
                                children: t('drawer.missingBadge')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                lineNumber: 91,
                                columnNumber: 30
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[12px]",
                                children: t('drawer.readOnly')
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: onClose,
                "aria-label": tc('actions.close'),
                className: "w-11 h-11 rounded-chip border border-line bg-white text-[18px] cursor-pointer flex items-center justify-center",
                children: "×"
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 96,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
    let footer = null;
    if (row) {
        if (row.status !== 'provisional') footer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-ok-soft text-[#11724f] rounded-chip px-3 py-2.5 text-[14px] font-semibold",
            children: t('drawer.validatedBy', {
                by: byDisplay
            })
        }, void 0, false, {
            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
            lineNumber: 102,
            columnNumber: 48
        }, this);
        else if (rejecting) footer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RejectForm, {
            t: t,
            onCancel: ()=>setRejecting(false),
            onConfirm: (reason)=>{
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rejectEstimate"])(row.id, reason, who)) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('toast.rejected', {
                        client: row.client,
                        period: label
                    }));
                    setRejecting(false);
                    onClose();
                }
            }
        }, row.id, false, {
            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
            lineNumber: 103,
            columnNumber: 34
        }, this);
        else footer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-end gap-2 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                            variant: "secondary",
                            write: true,
                            onClick: ()=>setRejecting(true),
                            className: "!h-11 !rounded-field !px-4 !border-[#e4a8ad] !text-danger !font-bold !text-[14px]",
                            children: t('drawer.reject')
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "relative inline-flex group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                    write: true,
                                    ...row.complete ? {} : {
                                        'aria-disabled': true,
                                        'aria-describedby': 'validate-tip'
                                    },
                                    onClick: row.complete ? doValidate : ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].error(t('drawer.cannotValidate')),
                                    className: `!px-[18px] !rounded-field !font-bold ${row.complete ? '' : 'opacity-[.45] !cursor-not-allowed'}`,
                                    children: t('drawer.validate')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this),
                                !row.complete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    id: "validate-tip",
                                    role: "tooltip",
                                    className: "hidden group-hover:block group-focus-within:block absolute bottom-[52px] end-0 w-[260px] bg-ink text-white text-[12px] font-semibold leading-[17px] px-3 py-2 rounded-[10px] shadow-[0_8px_20px_rgba(0,0,0,.25)] z-10",
                                    children: t('drawer.cannotValidate')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 112,
                                    columnNumber: 30
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this),
                !row.complete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-1.5 text-end text-[12px] text-[#8a5414]",
                    children: t('drawer.cannotValidate')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                    lineNumber: 115,
                    columnNumber: 26
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
            lineNumber: 105,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Drawer$3e$__["Drawer"], {
                open: !!row,
                onClose: onClose,
                width: 640,
                header: header,
                footer: footer,
                children: row ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#f3f6fc] min-h-full px-[22px] py-[18px] flex flex-col gap-3.5",
                    "aria-label": t('drawer.aria'),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${card} px-[18px] py-4`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] font-extrabold tracking-[.06em] text-th",
                                    children: t('drawer.estimation')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 126,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[30px] font-extrabold",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                        children: est ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.total, lng) : t('incomplete')
                                    }, void 0, false, {
                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                        lineNumber: 127,
                                        columnNumber: 59
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 127,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[12px] text-th",
                                    children: est ? t('drawer.taxIncl') : t('drawer.missingSub')
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this),
                                rej ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 bg-danger-soft rounded-chip px-3 py-2 text-[13px]",
                                    children: rejText
                                }, void 0, false, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 129,
                                    columnNumber: 22
                                }, this) : null,
                                row.real ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 text-[13px]",
                                    children: [
                                        t('drawer.real'),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(row.real, lng)
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                lineNumber: 130,
                                                columnNumber: 88
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 130,
                                            columnNumber: 80
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 130,
                                    columnNumber: 27
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                            lineNumber: 125,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
                            children: [
                                {
                                    icon: '↓',
                                    tone: '#fff4d6',
                                    label: t('drawer.kpi.import'),
                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.imp, lng),
                                    sub: row.complete ? t('drawer.kpi.importSub') : partial,
                                    warn: !row.complete
                                },
                                {
                                    icon: '↑',
                                    tone: '#efeafb',
                                    label: t('drawer.kpi.inject'),
                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.inj, lng),
                                    sub: row.complete ? t('drawer.kpi.injectSub') : partial,
                                    warn: !row.complete
                                },
                                {
                                    icon: '◎',
                                    tone: '#e9f8f2',
                                    label: t('drawer.kpi.credit'),
                                    value: est ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.credit, lng) : t('drawer.kpi.notComputed'),
                                    sub: est ? t('drawer.kpi.creditSub', {
                                        rep: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(rep, lng)
                                    }) : t('drawer.kpi.missingSub'),
                                    warn: !est
                                },
                                {
                                    icon: '€',
                                    tone: '#edf3ff',
                                    label: t('drawer.kpi.net'),
                                    value: est ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.net, lng) : t('drawer.kpi.notComputed'),
                                    sub: est ? t('drawer.kpi.netSub') : t('drawer.kpi.missingSub'),
                                    warn: !est
                                }
                            ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-2xl p-3 shadow-[0_6px_20px_rgba(22,42,82,.06)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-[30px] h-[30px] rounded-[10px] flex items-center justify-center font-extrabold text-[13px]",
                                            style: {
                                                background: k.tone
                                            },
                                            "aria-hidden": "true",
                                            children: k.icon
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 141,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-1.5 text-[12px] font-bold text-th",
                                            children: k.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 142,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[17px] font-extrabold",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                children: k.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                lineNumber: 143,
                                                columnNumber: 63
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 143,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `text-[11px] ${k.warn ? 'text-[#a8661a]' : 'text-muted'}`,
                                            children: k.sub
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 144,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, k.label, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 140,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                            lineNumber: 133,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                            open: true,
                            className: `${card} px-[18px] py-3.5`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                    className: "cursor-pointer font-extrabold text-[15px] list-none [&::-webkit-details-marker]:hidden min-h-[24px]",
                                    children: [
                                        t('drawer.detail'),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium text-[12px] text-muted",
                                            children: t('drawer.detailSub', {
                                                grid: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].id,
                                                since: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].since, lng)
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 150,
                                            columnNumber: 157
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 150,
                                    columnNumber: 15
                                }, this),
                                est ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[13px] mt-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                            label: t('drawer.line.import'),
                                            value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.imp, lng)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 153,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                            label: t('drawer.line.report'),
                                            value: `− ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(rep, lng)}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 154,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                            label: t('drawer.line.inject'),
                                            value: `− ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(row.inj, lng)}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 155,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                            strong: true,
                                            border: true,
                                            label: t('drawer.line.net'),
                                            sub: t('drawer.line.netRule'),
                                            value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.net, lng)
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 156,
                                            columnNumber: 19
                                        }, this),
                                        est.tranches.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                                label: x.to === null ? t('drawer.line.trancheLast', {
                                                    n: x.n,
                                                    from: x.from
                                                }) : t('drawer.line.tranche', {
                                                    n: x.n,
                                                    from: x.from,
                                                    to: x.to
                                                }),
                                                sub: t('drawer.line.trancheCalc', {
                                                    kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(x.kwh, lng),
                                                    price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(x.price, lng)
                                                }),
                                                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(x.amount, lng)
                                            }, x.n, false, {
                                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                lineNumber: 158,
                                                columnNumber: 21
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border-t border-line",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                                    label: t('drawer.line.fixed'),
                                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.fixedFee, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 162,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                                    label: t('drawer.line.meter'),
                                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.meterRental, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 163,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                                    label: t('drawer.line.tax', {
                                                        rate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].localTaxPerKwh, lng)
                                                    }),
                                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.tax, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 164,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                                    label: t('drawer.line.subtotal'),
                                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.subtotal, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 165,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Line, {
                                                    label: t('drawer.line.vat', {
                                                        rate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].vatRate * 100, 0, lng)
                                                    }),
                                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.vat, lng)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 166,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 161,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between gap-3 px-3 py-2.5 mt-1.5 rounded-chip bg-brand-soft text-brand-dark font-extrabold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: t('drawer.line.total')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 168,
                                                    columnNumber: 140
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(est.total, lng)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 168,
                                                        columnNumber: 183
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 168,
                                                    columnNumber: 177
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 168,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center gap-3 px-3 py-2.5 mt-2 rounded-chip bg-ok-soft text-[#11724f] border border-[#bfe6d4]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: t('drawer.line.transfer')
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                            lineNumber: 170,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "block text-[11px]",
                                                            children: t('drawer.line.transferRule')
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                            lineNumber: 170,
                                                            columnNumber: 71
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 170,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(est.transfer, lng)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 171,
                                                        columnNumber: 29
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                    lineNumber: 171,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 169,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2.5 bg-[#fff2e0] rounded-chip px-3 py-2.5 text-[13px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: t('drawer.notComputedTitle')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 176,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[#8a5414]",
                                            children: [
                                                gap,
                                                " · ",
                                                cov
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 177,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 175,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                            lineNumber: 149,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${card} px-[18px] py-3.5`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center gap-2 flex-wrap",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "m-0 text-[15px] font-extrabold",
                                            children: t('rep.title')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 184,
                                            columnNumber: 17
                                        }, this),
                                        role === 'exploitant' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                            variant: "secondary",
                                            write: true,
                                            onClick: ()=>setAdding(true),
                                            className: "!h-[38px] !rounded-chip !text-[13px]",
                                            children: t('rep.addForClient')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 185,
                                            columnNumber: 42
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 183,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 border-s-2 border-line ps-3.5 text-[13px] flex flex-col gap-2",
                                    children: [
                                        history.map((h)=>{
                                            const pend = h.status === 'pending';
                                            const bill = t('rep.bill', {
                                                from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(h.billStart, lng),
                                                to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDay"])(h.billEnd, lng)
                                            });
                                            const color = h.justNow ? '#11724f' : REP_COLOR[h.status];
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `rounded-chip ${pend ? 'px-3 py-2.5 bg-[#fff8e8] border border-[#f3d7a6]' : ''}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: bill
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 194,
                                                        columnNumber: 23
                                                    }, this),
                                                    " · ",
                                                    h.version ? t('rep.version', {
                                                        n: h.version
                                                    }) : t('rep.none'),
                                                    " · ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-bold",
                                                        style: {
                                                            color
                                                        },
                                                        children: t(`rep.st.${h.status}`)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 194,
                                                        columnNumber: 116
                                                    }, this),
                                                    " · ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(h.kwh, lng)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 194,
                                                        columnNumber: 197
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[12px] text-muted",
                                                        children: byLine(h)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 195,
                                                        columnNumber: 23
                                                    }, this),
                                                    pend && refusing !== h.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex gap-1.5 mt-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                                                        write: true,
                                                                        onClick: ()=>doValidateReport(h),
                                                                        className: "!h-11 !px-3 !rounded-chip !bg-ok hover:!bg-[#11724f] !text-[13px] !font-bold",
                                                                        children: t('rep.validate')
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                                        lineNumber: 199,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                                                        variant: "secondary",
                                                                        write: true,
                                                                        onClick: ()=>setRefusing(h.id),
                                                                        className: "!h-11 !px-3 !rounded-chip !border-[#e4a8ad] !text-danger !text-[13px] !font-bold",
                                                                        children: t('rep.refuse')
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                                        lineNumber: 200,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                                lineNumber: 198,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mt-1 text-[11px] text-muted",
                                                                children: t('rep.refuseHint')
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                                lineNumber: 202,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 197,
                                                        columnNumber: 25
                                                    }, this) : null,
                                                    pend && refusing === h.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RefuseForm, {
                                                        t: t,
                                                        onCancel: ()=>setRefusing(null),
                                                        onConfirm: (reason)=>{
                                                            const rec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rejectReport"])(h.id, reason, who);
                                                            if (rec) {
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$notify$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__notify$3e$__["notify"].success(t('toast.reportRefused', {
                                                                    client: rec.enteredBy.name,
                                                                    kwh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kwh"])(rec.kwh, lng)
                                                                }));
                                                                setRefusing(null);
                                                            }
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                        lineNumber: 206,
                                                        columnNumber: 25
                                                    }, this) : null
                                                ]
                                            }, h.id, true, {
                                                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                                lineNumber: 193,
                                                columnNumber: 21
                                            }, this);
                                        }),
                                        !history.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted",
                                            children: t('rep.empty')
                                        }, void 0, false, {
                                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                            lineNumber: 211,
                                            columnNumber: 36
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                                    lineNumber: 187,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                            lineNumber: 182,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                    lineNumber: 124,
                    columnNumber: 11
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            row ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$AddReportModal$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: adding,
                onClose: ()=>setAdding(false),
                row: row,
                who: who
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 217,
                columnNumber: 14
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
/** reason box (estimate rejection): the reason is REQUIRED, error in French, focus goes to the field */ function RejectForm({ t, onCancel, onConfirm }) {
    const { register, handleSubmit, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: {
            reason: ''
        }
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        noValidate: true,
        onSubmit: handleSubmit(({ reason })=>onConfirm(reason.trim())),
        className: "bg-danger-soft border border-[#f2c5c9] rounded-[14px] p-3 flex flex-col gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "reject-reason",
                className: "text-[13px] font-bold",
                children: t('drawer.rejectLabel')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                id: "reject-reason",
                rows: 3,
                "aria-invalid": errors.reason ? true : undefined,
                "aria-describedby": "reject-err",
                autoFocus: true,
                className: "rounded-chip border border-line px-2.5 py-2 text-[14px] aria-[invalid=true]:border-danger aria-[invalid=true]:border-2",
                ...register('reason', {
                    validate: (v)=>!!v.trim() || t('drawer.rejectError')
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 228,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "reject-err",
                role: errors.reason ? 'alert' : undefined,
                className: "text-[13px] text-danger min-h-[1px]",
                children: errors.reason?.message
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-end gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "secondary",
                        onClick: onCancel,
                        className: "!rounded-field !font-semibold !text-[14px]",
                        children: t('drawer.cancel')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "danger",
                        write: true,
                        type: "submit",
                        className: "!rounded-field !font-bold",
                        children: t('drawer.confirmReject')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 232,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
        lineNumber: 226,
        columnNumber: 5
    }, this);
}
/** reason box (REPORT refusal): « Un refus demande un motif, envoyé au client. » */ function RefuseForm({ t, onCancel, onConfirm }) {
    const { register, handleSubmit, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        defaultValues: {
            reason: ''
        }
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        noValidate: true,
        onSubmit: handleSubmit(({ reason })=>onConfirm(reason.trim())),
        className: "mt-2 bg-danger-soft border border-[#f2c5c9] rounded-[14px] p-3 flex flex-col gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "refuse-reason",
                className: "text-[13px] font-bold",
                children: t('rep.refuseLabel')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                id: "refuse-reason",
                rows: 2,
                "aria-invalid": errors.reason ? true : undefined,
                "aria-describedby": "refuse-err",
                autoFocus: true,
                className: "rounded-chip border border-line px-2.5 py-2 text-[14px] aria-[invalid=true]:border-danger aria-[invalid=true]:border-2",
                ...register('reason', {
                    validate: (v)=>!!v.trim() || t('rep.refuseError')
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 246,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "refuse-err",
                role: errors.reason ? 'alert' : undefined,
                className: "text-[13px] text-danger",
                children: errors.reason?.message
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-end gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "secondary",
                        onClick: onCancel,
                        className: "!rounded-field !font-semibold !text-[14px]",
                        children: t('rep.refuseCancel')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "danger",
                        write: true,
                        type: "submit",
                        className: "!rounded-field !font-bold",
                        children: t('rep.refuseConfirm')
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                        lineNumber: 252,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
                lineNumber: 250,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/EstimateDrawer.jsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/bills/EstimatedBills.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>EstimatedBills
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__ = __turbopack_context__.i("[project]/src/components/ui/DataTable.jsx [app-ssr] (ecmascript) <export default as DataTable>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__ = __turbopack_context__.i("[project]/src/components/ui/EmptyState.jsx [app-ssr] (ecmascript) <export default as EmptyState>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.jsx [app-ssr] (ecmascript) <export default as PageHeader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/query.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/bills.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/calc.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimateDrawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/EstimateDrawer.jsx [app-ssr] (ecmascript)");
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
// status badge colours copied from the design (provisional / validated / compared)
const ST = {
    provisional: [
        '#fff4d6',
        '#5b4a12'
    ],
    validated: [
        '#e9f8f2',
        '#11724f'
    ],
    compared: [
        '#edf3ff',
        '#315493'
    ]
};
const FILTERS = {
    all: ()=>true,
    todo: (r)=>r.status === 'provisional' && r.complete,
    missing: (r)=>!r.complete,
    done: (r)=>r.status !== 'provisional'
};
function EstimatedBills({ role }) {
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTranslation"])('bills');
    const lng = i18n.language;
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRoleCtx"])();
    const [bills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSlice"])('bills');
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [selId, setSelId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$query$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryParam"])('estimation');
    const platform = role === 'super-admin';
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const ids = new Set((ctx?.perimeter || []).map((s)=>s.id));
        return bills.estimates.filter((e)=>platform || ids.has(e.siteId)).map((e)=>{
            const rep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$bills$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reportUsed"])(e, bills.reports);
            return {
                ...e,
                rep,
                est: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["computeEstimate"])(e, rep)
            };
        });
    }, [
        bills,
        ctx,
        platform
    ]);
    const shown = rows.filter(FILTERS[filter]);
    const sel = rows.find((r)=>r.id === selId) || null;
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const cols = [
            {
                id: 'client',
                accessorKey: 'client',
                header: t('table.client'),
                enableSorting: false,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: (e)=>{
                            e.stopPropagation();
                            setSelId(r.id);
                        },
                        "aria-label": t('table.open', {
                            client: r.client,
                            period: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodLabel"])(r, lng)
                        }),
                        className: "font-bold text-ink text-start bg-transparent border-0 p-0 cursor-pointer min-h-[24px]",
                        children: r.client
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this)
            },
            {
                id: 'site',
                accessorKey: 'site',
                header: t('table.site'),
                enableSorting: false,
                cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "whitespace-normal min-w-[120px]",
                        children: [
                            r.site,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[12px] text-muted",
                                children: r.city
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                                lineNumber: 53,
                                columnNumber: 182
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                        lineNumber: 53,
                        columnNumber: 125
                    }, this)
            }
        ];
        if (platform) cols.push({
            id: 'org',
            accessorKey: 'org',
            header: t('table.org'),
            enableSorting: false,
            cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "whitespace-normal min-w-[100px]",
                    children: r.org
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 55,
                    columnNumber: 144
                }, this)
        });
        cols.push({
            id: 'period',
            accessorFn: (r)=>r.start,
            header: t('table.period'),
            cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["periodLabel"])(r, lng)
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 57,
                    columnNumber: 114
                }, this)
        }, {
            id: 'amount',
            accessorFn: (r)=>r.est ? r.est.total : null,
            header: t('table.amount'),
            enableSorting: false,
            meta: {
                num: true
            },
            cell: ({ row: { original: r } })=>r.est ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-bold text-ink",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDT"])(r.est.total, lng)
                    }, void 0, false, {
                        fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                        lineNumber: 59,
                        columnNumber: 54
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 59,
                    columnNumber: 17
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-bold text-[#a8661a]",
                    children: t('incomplete')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 59,
                    columnNumber: 100
                }, this)
        }, {
            id: 'status',
            accessorKey: 'status',
            header: t('table.status'),
            enableSorting: false,
            cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "inline-flex px-2.5 py-1 rounded-[14px] text-[12px] font-bold whitespace-nowrap",
                    style: {
                        background: ST[r.status][0],
                        color: ST[r.status][1]
                    },
                    children: t(`status.${r.status}`)
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
        }, {
            id: 'complete',
            accessorKey: 'complete',
            header: t('table.complete'),
            enableSorting: false,
            cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: r.complete ? 'font-bold text-[#11724f]' : 'font-bold text-[#a8661a]',
                    children: r.complete ? t('yes') : t('no')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this)
        }, {
            id: 'at',
            accessorKey: 'at',
            header: t('table.at'),
            enableSorting: false,
            cell: ({ row: { original: r } })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                    className: "text-ink-2",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$calc$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDayTime"])(r.at, lng)
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 67,
                    columnNumber: 119
                }, this)
        });
        return cols;
    }, [
        t,
        lng,
        platform,
        setSelId
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PageHeader$3e$__["PageHeader"], {
                title: t('title'),
                tag: t('tag'),
                sub: t(`sub.${platform ? 'superAdmin' : role}`)
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "group",
                "aria-label": t('filter.label'),
                className: "flex flex-wrap gap-2",
                children: Object.keys(FILTERS).map((k)=>{
                    const on = filter === k;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-pressed": on,
                        onClick: ()=>setFilter(k),
                        className: `h-10 px-4 rounded-chip text-[13px] font-bold cursor-pointer ${on ? 'bg-brand text-white border-0' : 'bg-white text-ink border border-line hover:bg-[#f6f8fc]'}`,
                        children: [
                            t(`filter.${k}`),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "opacity-70",
                                children: rows.filter(FILTERS[k]).length
                            }, void 0, false, {
                                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                                lineNumber: 81,
                                columnNumber: 34
                            }, this)
                        ]
                    }, k, true, {
                        fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                        lineNumber: 79,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DataTable$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DataTable$3e$__["DataTable"], {
                columns: columns,
                data: shown,
                pageSize: 20,
                getRowId: (r)=>r.id,
                caption: t('table.caption'),
                initialSort: {
                    id: 'period',
                    desc: true
                },
                onRowClick: (r)=>setSelId(r.id),
                empty: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$EmptyState$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EmptyState$3e$__["EmptyState"], {
                    icon: "search",
                    title: t('table.emptyTitle'),
                    children: t('table.emptyHint')
                }, void 0, false, {
                    fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                    lineNumber: 89,
                    columnNumber: 16
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "m-0 text-[12px] text-muted",
                children: t('footnote')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimateDrawer$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                row: sel,
                role: role,
                onClose: ()=>setSelId('')
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
                lineNumber: 92,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/EstimatedBills.jsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
}),"[project]/src/screens/bills/calc.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "computeEstimate",
    ()=>computeEstimate,
    "fmtDay",
    ()=>fmtDay,
    "fmtDayTime",
    ()=>fmtDayTime,
    "fmtHour",
    ()=>fmtHour,
    "kwh",
    ()=>kwh,
    "parseFrDate",
    ()=>parseFrDate,
    "parseNum",
    ()=>parseNum,
    "periodLabel",
    ()=>periodLabel,
    "prevPeriod",
    ()=>prevPeriod
]);
// Estimate computation for display. The credit / net / REPORT-to-transfer rule comes ONLY from
// estimateBill() (@/lib/bill); this file just prices the net energy with the example grid and formats.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bill.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/billGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.js [app-ssr] (ecmascript)");
;
;
;
const fmtDay = (day, lng = 'fr')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDate"])(`${day}T12:00:00+01:00`, 'DD/MM/YYYY', lng);
const fmtDayTime = (iso, lng = 'fr')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDate"])(iso, 'DD/MM/YYYY HH:mm', lng);
const fmtHour = (iso, lng = 'fr')=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDate"])(iso, 'HH:mm', lng);
const periodLabel = (row, lng = 'fr')=>`${fmtDay(row.start, lng)} – ${fmtDay(row.end, lng)}`;
const kwh = (v, lng = 'fr')=>v === null || v === undefined ? '—' : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtNum"])(Math.round(v), 0, lng)} kWh`;
function computeEstimate(row, report) {
    const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimateBill"])({
        importValue: row.complete ? row.imp : null,
        injection: row.complete ? row.inj : null,
        reportValidated: report
    });
    if (b.incomplete) return null;
    let left = b.net;
    const tranches = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].tranches.map((t, i)=>{
        const size = t.to === null ? Infinity : t.to - t.from;
        const used = Math.max(Math.min(left, size), 0);
        left -= used;
        return {
            n: i + 1,
            from: t.from,
            to: t.to,
            price: t.price,
            kwh: used,
            amount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["r3"])(used * t.price)
        };
    });
    const energy = tranches.reduce((s, x)=>s + x.amount, 0);
    const tax = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["r3"])(b.net * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].localTaxPerKwh);
    const subtotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["r3"])(energy + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].fixedFee + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].meterRental + tax);
    const vat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["r3"])(subtotal * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].vatRate);
    return {
        credit: b.credit,
        net: b.net,
        transfer: b.report,
        tranches,
        fixedFee: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].fixedFee,
        meterRental: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$billGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GRID"].meterRental,
        tax,
        subtotal,
        vat,
        total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bill$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["r3"])(subtotal + vat)
    };
}
function parseFrDate(s) {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((s || '').trim());
    if (!m) return null;
    const [, dd, mm, yyyy] = m;
    const d = new Date(Date.UTC(+yyyy, +mm - 1, +dd));
    if (d.getUTCFullYear() !== +yyyy || d.getUTCMonth() !== +mm - 1 || d.getUTCDate() !== +dd) return null;
    return `${yyyy}-${mm}-${dd}`;
}
const parseNum = (s)=>typeof s === 'number' ? s : Number(String(s ?? '').trim().replace(/\s/g, '').replace(',', '.'));
function prevPeriod(row) {
    const s = new Date(`${row.start}T12:00:00Z`);
    const end = new Date(s);
    end.setUTCDate(end.getUTCDate() - 1);
    const start = new Date(s);
    start.setUTCMonth(start.getUTCMonth() - 2);
    const iso = (d)=>d.toISOString().slice(0, 10);
    return {
        start: iso(start),
        end: iso(end)
    };
}
}),"[project]/src/screens/bills/icons.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Small inline icons used by the Client bill screens (lock, warning triangle, clock) — paths from the design.
__turbopack_context__.s([
    "Clock",
    ()=>Clock,
    "Lock",
    ()=>Lock,
    "Warning",
    ()=>Warning
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Lock({ size = 16, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        focusable: "false",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "11",
                width: "14",
                height: "10",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/icons.jsx",
                lineNumber: 5,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 11V7a4 4 0 0 1 8 0v4"
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/icons.jsx",
                lineNumber: 5,
                columnNumber: 58
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/icons.jsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
function Warning({ size = 28 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        focusable: "false",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 3 2 21h20zM12 10v5M12 18h.01"
        }, void 0, false, {
            fileName: "[project]/src/screens/bills/icons.jsx",
            lineNumber: 11,
            columnNumber: 166
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/screens/bills/icons.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
function Clock({ size = 28, stroke = '#f6c344' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        focusable: "false",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: stroke,
        strokeWidth: "2",
        strokeLinecap: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/icons.jsx",
                lineNumber: 16,
                columnNumber: 160
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 7v5l3 2"
            }, void 0, false, {
                fileName: "[project]/src/screens/bills/icons.jsx",
                lineNumber: 16,
                columnNumber: 192
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/screens/bills/icons.jsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=src_screens_bills_1vu2v6_wgozja._.js.map