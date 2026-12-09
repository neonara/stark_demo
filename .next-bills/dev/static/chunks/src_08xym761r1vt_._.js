(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/components/I18nProvider.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>I18nProvider,
    "langBootScript",
    ()=>langBootScript,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$I18nextProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/I18nextProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
const LangCtx = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    lng: 'fr',
    dir: 'ltr',
    setLanguage: ()=>{}
});
const useLanguage = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LangCtx);
};
_s(useLanguage, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function apply(lng) {
    document.documentElement.lang = lng;
    document.documentElement.dir = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dirOf"])(lng);
    document.body.classList.toggle('rtl', lng === 'ar');
}
function I18nProvider({ children }) {
    _s1();
    const [lng, setLng] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('fr'); // same as the server render → no hydration mismatch
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "I18nProvider.useEffect": ()=>{
            const fromUrl = new URLSearchParams(window.location.search).get('lang');
            const saved = fromUrl || window.localStorage.getItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORAGE_KEY"]) || 'fr';
            const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LANGS"].some({
                "I18nProvider.useEffect": (l)=>l.code === saved
            }["I18nProvider.useEffect"]) ? saved : 'fr';
            if (fromUrl) window.localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORAGE_KEY"], next);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].changeLanguage(next).then({
                "I18nProvider.useEffect": ()=>{
                    setLng(next);
                    apply(next);
                }
            }["I18nProvider.useEffect"]);
        }
    }["I18nProvider.useEffect"], []);
    const setLanguage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "I18nProvider.useCallback[setLanguage]": (code)=>{
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LANGS"].some({
                "I18nProvider.useCallback[setLanguage]": (l)=>l.code === code
            }["I18nProvider.useCallback[setLanguage]"])) return;
            window.localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORAGE_KEY"], code);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].changeLanguage(code).then({
                "I18nProvider.useCallback[setLanguage]": ()=>{
                    setLng(code);
                    apply(code);
                }
            }["I18nProvider.useCallback[setLanguage]"]);
        }
    }["I18nProvider.useCallback[setLanguage]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$I18nextProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I18nextProvider"], {
        i18n: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LangCtx.Provider, {
            value: {
                lng,
                dir: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dirOf"])(lng),
                setLanguage
            },
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/I18nProvider.jsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/I18nProvider.jsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_s1(I18nProvider, "V8vSsGpjYSlOY9khooHR7klSZvU=");
_c = I18nProvider;
const langBootScript = `(function(){try{var q=new URLSearchParams(location.search).get('lang');var l=q||localStorage.getItem('${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORAGE_KEY"]}')||'fr';if(l==='ar'||l==='en'||l==='fr'){document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';}}catch(e){}})();`;
var _c;
__turbopack_context__.k.register(_c, "I18nProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Providers.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/I18nProvider.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/index.js [app-client] (ecmascript)");
'use client';
;
;
;
;
function Providers({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$I18nProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {
                position: "top-center",
                gutter: 8,
                containerStyle: {
                    top: 16
                },
                toastOptions: {
                    duration: 4000,
                    style: {
                        background: '#fff',
                        color: '#18233b',
                        border: '1px solid #e3e8f1',
                        borderRadius: 14,
                        boxShadow: '0 18px 44px rgba(22,42,82,.18)',
                        fontSize: 13,
                        fontWeight: 600,
                        maxWidth: 440
                    },
                    success: {
                        iconTheme: {
                            primary: '#168760',
                            secondary: '#fff'
                        }
                    },
                    error: {
                        iconTheme: {
                            primary: '#c3454e',
                            secondary: '#fff'
                        }
                    }
                }
            }, void 0, false, {
                fileName: "[project]/src/components/Providers.jsx",
                lineNumber: 10,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Providers.jsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/i18n.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LANGS",
    ()=>LANGS,
    "STORAGE_KEY",
    ()=>STORAGE_KEY,
    "default",
    ()=>__TURBOPACK__default__export__,
    "dirOf",
    ()=>dirOf
]);
// i18next setup (fr · en · ar). French is the source language and the fallback, so a key
// that is not yet translated never shows up raw on screen.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/i18next/dist/esm/i18next.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$initReactI18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/initReactI18next.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/index.js [app-client] (ecmascript)");
;
;
;
const LANGS = [
    {
        code: 'fr',
        label: 'Français',
        short: 'FR',
        dir: 'ltr'
    },
    {
        code: 'en',
        label: 'English',
        short: 'EN',
        dir: 'ltr'
    },
    {
        code: 'ar',
        label: 'العربية',
        short: 'AR',
        dir: 'rtl'
    }
];
const STORAGE_KEY = 'stark.lang';
const dirOf = (lng)=>lng === 'ar' ? 'rtl' : 'ltr';
if (!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isInitialized) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].use(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$initReactI18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initReactI18next"]).init({
        resources: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resources"],
        ns: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["namespaces"],
        defaultNS: 'common',
        fallbackNS: 'common',
        lng: 'fr',
        fallbackLng: 'fr',
        supportedLngs: [
            'fr',
            'en',
            'ar'
        ],
        interpolation: {
            escapeValue: false
        },
        returnEmptyString: false,
        react: {
            useSuspense: false
        }
    });
}
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/index.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "namespaces",
    ()=>namespaces,
    "resources",
    ()=>resources
]);
// AUTO-GENERATED by scripts/gen-locales.mjs — do not edit
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/admin.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/bills.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/common.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/login.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/logs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/admin.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/bills.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/common.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/login.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/logs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/admin.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/bills.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/common.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/login.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/logs.json.[json].cjs [app-client] (ecmascript)");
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
const namespaces = [
    "admin",
    "bills",
    "common",
    "login",
    "logs"
];
const resources = {
    fr: {
        'admin': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'bills': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'common': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'login': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'logs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    },
    en: {
        'admin': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'bills': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'common': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'login': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'logs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    },
    ar: {
        'admin': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'bills': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'common': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'login': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'logs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/core.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
// Registers the core slices in the client store. Imported once by <Providers> via '@/mocks'.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-client] (ecmascript)");
'use client';
;
;
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('orgs', __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORGS"]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('people', __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PEOPLE"]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('sites', __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITES"]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('orgStatusLog', []); // Super Admin status changes (always with a reason)
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('notifications', {}); // per role, see mocks/notifications.js
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('audit', []); // append-only audit trail: use logAudit()
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('prefs', {
    expert: false,
    lang: 'fr'
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/data.js [app-client] (ecmascript)",((__turbopack_context__) => {


// Pure fictitious data (no store, safe to import from server code such as the route table).
// Every person is fictitious with an @exemple.tn address. No real URLs / keys / secrets.
// Screens own their domain data in their own src/mocks/<domain>.js and reference these ids.
__turbopack_context__.s([
    "ORGS",
    ()=>ORGS,
    "PEOPLE",
    ()=>PEOPLE,
    "SITES",
    ()=>SITES
]);
const ORGS = [
    {
        id: 'cap-bon-energie',
        name: 'Cap Bon Énergie',
        kind: 'exploitant',
        status: 'trial',
        trialEndsAt: '2026-12-08',
        trialDays: 15,
        contact: 'contact@exemple.tn'
    },
    {
        id: 'djerba-sun-install',
        name: 'Djerba Sun Install',
        kind: 'installateur',
        status: 'active',
        trialEndsAt: null,
        contact: 'contact.djerba@exemple.tn'
    },
    {
        id: 'sahel-solaire-services',
        name: 'Sahel Solaire Services',
        kind: 'exploitant',
        status: 'active',
        trialEndsAt: null,
        contact: 'contact.sahel@exemple.tn'
    }
];
const PEOPLE = [
    {
        id: 'u-yassine',
        name: 'Yassine Belhaj',
        role: 'super-admin',
        orgId: null,
        email: 'yassine.belhaj@exemple.tn'
    },
    {
        id: 'u-sana',
        name: 'Sana Ferchichi',
        role: 'admin',
        orgId: 'cap-bon-energie',
        email: 'sana.ferchichi@exemple.tn'
    },
    {
        id: 'u-med',
        name: 'Med Trabelsi',
        role: 'exploitant',
        orgId: 'cap-bon-energie',
        email: 'med.trabelsi@exemple.tn'
    },
    {
        id: 'u-anis',
        name: 'Anis Bouzid',
        role: 'installateur',
        orgId: 'cap-bon-energie',
        email: 'anis.bouzid@exemple.tn'
    },
    {
        id: 'u-karim',
        name: 'Karim Jebali',
        role: 'technicien',
        orgId: 'cap-bon-energie',
        orgIds: [
            'cap-bon-energie',
            'djerba-sun-install'
        ],
        email: 'karim.jebali@exemple.tn'
    },
    {
        id: 'u-sami',
        name: 'Sami Bouaziz',
        role: 'technicien',
        orgId: 'cap-bon-energie',
        email: 'sami.bouaziz@exemple.tn'
    },
    {
        id: 'u-nizar',
        name: 'Nizar Belhaj',
        role: 'technicien',
        orgId: 'cap-bon-energie',
        email: 'nizar.belhaj@exemple.tn',
        active: false
    },
    {
        id: 'u-rania',
        name: 'Rania Toumi',
        role: 'client',
        orgId: 'cap-bon-energie',
        email: 'rania.toumi@exemple.tn',
        siteIds: [
            'dar-kelibia'
        ]
    }
];
const SITES = [
    {
        id: 'villa-hammamet',
        name: 'Villa Hammamet',
        city: 'Hammamet',
        client: 'Famille Gharbi',
        kwc: 10,
        phase: 'Triphasé',
        status: 'offline',
        prod: 19.8,
        last: '07/12 11:35',
        quality: 'missing',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-karim'
        ]
    },
    {
        id: 'maison-korba',
        name: 'Maison Korba',
        city: 'Korba',
        client: 'Famille Mabrouk',
        kwc: 10,
        phase: 'Triphasé',
        status: 'fault',
        prod: 21.4,
        last: '07/12 14:45',
        quality: 'complete',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-karim'
        ]
    },
    {
        id: 'residence-nabeul-centre',
        name: 'Résidence Nabeul Centre',
        city: 'Nabeul',
        client: 'Syndic Ennour',
        kwc: 15,
        phase: 'Triphasé',
        status: 'ok',
        prod: 58.2,
        last: '07/12 14:45',
        quality: 'complete',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-karim',
            'u-sami'
        ]
    },
    {
        id: 'ferme-grombalia',
        name: 'Ferme Grombalia',
        city: 'Grombalia',
        client: 'Ferme Ben Ammar',
        kwc: 8,
        phase: 'Triphasé',
        status: 'ok',
        prod: 30.1,
        last: '07/12 14:45',
        quality: 'complete',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-sami'
        ]
    },
    {
        id: 'dar-kelibia',
        name: 'Dar Kélibia',
        city: 'Kélibia',
        client: 'Famille Toumi',
        kwc: 6,
        phase: 'Monophasé',
        status: 'ok',
        prod: 24.6,
        last: '07/12 14:45',
        quality: 'complete',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-karim'
        ]
    },
    {
        id: 'atelier-menzel-temime',
        name: 'Atelier Menzel Temime',
        city: 'Menzel Temime',
        client: 'Atelier Sassi',
        kwc: 6,
        phase: 'Monophasé',
        status: 'ok',
        prod: 22.9,
        last: '07/12 14:45',
        quality: 'complete',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-sami'
        ]
    },
    {
        id: 'kiosque-soliman',
        name: 'Kiosque Soliman',
        city: 'Soliman',
        client: 'Kiosque Hamdi',
        kwc: 3,
        phase: 'Monophasé',
        status: 'commissioning',
        prod: null,
        last: '07/12 14:30',
        quality: 'missing',
        orgId: 'cap-bon-energie',
        exploitantId: 'u-med',
        installerId: 'u-anis',
        technicienIds: [
            'u-karim'
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/index.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([]);
// Side-effect barrel: registers every mock slice. Domain modules add their own import here
// (e.g. import './tickets';) — or import their slice module from the screen that needs it.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/mocks/core.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$notifications$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/notifications.js [app-client] (ecmascript)");
'use client';
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/notifications.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INITIAL_NOTIFICATIONS",
    ()=>INITIAL_NOTIFICATIONS
]);
// Header bell content per role. Texts are i18n keys (common:notif.*) so they follow the language.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/store.js [app-client] (ecmascript)");
;
const five = [
    {
        id: 'n1',
        glyph: '!',
        tone: 'danger',
        title: 'notif.critical.title',
        text: 'notif.critical.text',
        when: 'notif.critical.when',
        to: 'tickets',
        unread: true
    },
    {
        id: 'n2',
        glyph: '⏻',
        tone: 'muted',
        title: 'notif.offline.title',
        text: 'notif.offline.text',
        when: 'notif.offline.when',
        to: 'sites/villa-hammamet',
        unread: true
    },
    {
        id: 'n3',
        glyph: 'DT',
        tone: 'info',
        title: 'notif.bills.title',
        text: 'notif.bills.text',
        when: 'notif.bills.when',
        to: 'factures',
        unread: true
    },
    {
        id: 'n4',
        glyph: '✓',
        tone: 'ok',
        title: 'notif.mes.title',
        text: 'notif.mes.text',
        when: 'notif.mes.when',
        to: 'planning',
        unread: false
    },
    {
        id: 'n5',
        glyph: 'S',
        tone: 'violet',
        title: 'notif.support.title',
        text: 'notif.support.text',
        when: 'notif.support.when',
        to: 'support',
        unread: false
    }
];
const sa = [
    {
        id: 's1',
        glyph: '◷',
        tone: 'warn',
        title: 'notif.trials.title',
        text: 'notif.trials.text',
        when: 'notif.trials.when',
        to: 'organisations',
        unread: true
    },
    {
        id: 's2',
        glyph: '!',
        tone: 'danger',
        title: 'notif.source.title',
        text: 'notif.source.text',
        when: 'notif.source.when',
        to: 'sources',
        unread: true
    },
    {
        id: 's3',
        glyph: 'DT',
        tone: 'info',
        title: 'notif.bills.title',
        text: 'notif.bills.text',
        when: 'notif.bills.when',
        to: 'factures',
        unread: true
    },
    {
        id: 's4',
        glyph: 'S',
        tone: 'violet',
        title: 'notif.support2.title',
        text: 'notif.support2.text',
        when: 'notif.support2.when',
        to: 'support',
        unread: true
    }
];
const client = [
    {
        id: 'c1',
        glyph: 'DT',
        tone: 'info',
        title: 'notif.clientBill.title',
        text: 'notif.clientBill.text',
        when: 'notif.clientBill.when',
        to: 'facture',
        unread: true
    }
];
const INITIAL_NOTIFICATIONS = {
    'super-admin': sa,
    admin: five,
    exploitant: five,
    installateur: five.filter((n)=>n.id !== 'n3'),
    technicien: five.slice(0, 2),
    client
};
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSlice"])('notifications', INITIAL_NOTIFICATIONS);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/mocks/store.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "defineSlice",
    ()=>defineSlice,
    "read",
    ()=>read,
    "resetAll",
    ()=>resetAll,
    "update",
    ()=>update,
    "useSlice",
    ()=>useSlice,
    "useStore",
    ()=>useStore
]);
// Tiny global store for mock data: named slices, subscribe/notify, no dependency.
//   defineSlice('tickets', seed)           // once, at module load (idempotent)
//   const [tickets, setTickets] = useSlice('tickets');
//   setTickets((list) => list.map(…))      // or setTickets(newValue)
//   update('tickets', fn) / read('tickets') // outside React (actions)
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
let state = {};
const seeds = {};
const subs = new Set();
const emit = ()=>subs.forEach((f)=>f());
const clone = (v)=>typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v));
function defineSlice(name, seed) {
    if (!(name in state)) {
        state = {
            ...state,
            [name]: clone(seed)
        };
        seeds[name] = clone(seed);
    }
    return name;
}
const read = (name)=>state[name];
function update(name, fnOrValue) {
    const next = typeof fnOrValue === 'function' ? fnOrValue(state[name]) : fnOrValue;
    state = {
        ...state,
        [name]: next
    };
    emit();
    return next;
}
const subscribe = (f)=>{
    subs.add(f);
    return ()=>subs.delete(f);
};
function useSlice(name) {
    _s();
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, {
        "useSlice.useSyncExternalStore[value]": ()=>state[name]
    }["useSlice.useSyncExternalStore[value]"], {
        "useSlice.useSyncExternalStore[value]": ()=>state[name]
    }["useSlice.useSyncExternalStore[value]"]);
    return [
        value,
        (v)=>update(name, v)
    ];
}
_s(useSlice, "0m5zjHAlqiPhh1IFS871jd56ias=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
const useStore = (selector)=>{
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, {
        "useStore.useSyncExternalStore": ()=>selector(state)
    }["useStore.useSyncExternalStore"], {
        "useStore.useSyncExternalStore": ()=>selector(state)
    }["useStore.useSyncExternalStore"]);
};
_s1(useStore, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
function resetAll() {
    state = clone(seeds);
    emit();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/locales/ar/admin.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"head\":{\"p1\":\"P1\",\"w7\":\"W7\",\"p2\":\"P2\"},\"dash\":{\"greeting\":\"مرحبًا {{name}}،\",\"sub\":\"هذا أداء منشآتكم الـ {{count}} اليوم.\",\"kpi\":{\"prod\":\"إنتاج اليوم\",\"auto\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة الستاغ\"},\"vsYesterday\":\"{{arrow}} {{pct}} % مقارنة بالأمس\",\"atTime\":\"عند {{time}}\",\"autoRate\":\"نسبة الاستهلاك الذاتي {{pct}} %\",\"surplus\":\"الفائض المرسل إلى الشبكة\",\"coverRate\":\"نسبة التغطية {{pct}} %\",\"evolution\":\"تطور الطاقة\",\"periodsLabel\":\"فترة الرسم البياني\",\"periods\":{\"day\":\"يوم\",\"week\":\"أسبوع\",\"month\":\"شهر\",\"year\":\"سنة\",\"custom\":\"مخصّص\"},\"from\":\"من\",\"to\":\"إلى\",\"seriesProd\":\"الإنتاج\",\"seriesCons\":\"الاستهلاك\",\"seriesAuto\":\"الاستهلاك الذاتي\",\"chartAria\":{\"day\":\"منحنى اليوم كل ربع ساعة حتى 14:45، كل المواقع\",\"week\":\"منحنى الأيام السبعة الأخيرة، كل المواقع\",\"month\":\"منحنى الأيام الثلاثين الأخيرة، كل المواقع\",\"year\":\"منحنى الأشهر الاثني عشر الأخيرة، كل المواقع\",\"custom\":\"منحنى الفترة المختارة، كل المواقع\"},\"now\":\"الآن\",\"chartNote\":{\"day\":\"كيلوواط ساعة لكل ربع ساعة · 7 مواقع · فيلا الحمامات بلا قياس منذ 11:35 (غير محتسبة)\",\"days\":\"كيلوواط ساعة في اليوم · 7 مواقع · فيلا الحمامات بلا قياس منذ 11:35 (غير محتسبة)\",\"months\":\"كيلوواط ساعة في الشهر · 7 مواقع · فيلا الحمامات بلا قياس منذ 11:35 (غير محتسبة)\"},\"cover\":{\"title\":\"تغطية الاستهلاك\",\"center\":\"تغطية\",\"aria\":\"{{solar}} % من الاستهلاك مغطّى بالطاقة الشمسية و{{steg}} % بالستاغ\"},\"alerts\":{\"title\":\"أحدث التنبيهات\",\"seeAll\":\"عرض الكل ←\",\"missing\":\"بيانات مفقودة\",\"missingSub\":\"فيلا الحمامات · منذ 11:35\",\"attention\":\"تنبيه\",\"critical\":\"إنذار حرج للعاكس\",\"criticalSub\":\"منزل قربة · عطل في العزل\",\"criticalBadge\":\"حرج\",\"commissioning\":\"التشغيل الأولي جارٍ\",\"commissioningSub\":\"كشك سليمان · قياسات جزئية\",\"info\":\"معلومة\"},\"sites\":{\"title\":\"مواقعي\",\"seeAll\":\"عرض الكل ←\",\"ok\":\"في الخدمة\",\"fault\":\"معطّل\",\"detail\":\"{{kwc}} kWc · {{kwh}} kWh\"},\"quality\":{\"title\":\"جودة البيانات\",\"of30\":\"من القياسات المستلمة خلال 30 يومًا\",\"detail\":\"موقع واحد ببيانات مفقودة · موقع واحد بقيم مقدّرة\"},\"assistant\":{\"title\":\"المساعد الذكي\",\"sub\":\"اطرحوا أسئلتكم حول مواقعكم وتذاكركم وفواتيركم التقديرية.\",\"cta\":\"▸ تحدّثوا الآن\",\"footer\":\"✦ مولَّد بالذكاء الاصطناعي · يُرجى التحقق قبل أي قرار\"}},\"users\":{\"invite\":\"+ دعوة مستخدم\",\"searchLabel\":\"البحث عن مستخدم\",\"searchPlaceholder\":\"ابحثوا عن اسم أو بريد إلكتروني…\",\"filtersLabel\":\"التصفية حسب الدور\",\"chips\":{\"all\":\"الكل\",\"exploitant\":\"المستغِلون\",\"installateur\":\"المُركِّبون\",\"technicien\":\"التقنيون\",\"client\":\"الحرفاء\",\"invited\":\"الدعوات\"},\"col\":{\"user\":\"المستخدم\",\"role\":\"الدور\",\"attached\":\"مرتبط بـ\",\"state\":\"الحالة\",\"lastLogin\":\"آخر دخول\",\"actions\":\"الإجراءات\"},\"status\":{\"active\":\"نشط\",\"invited\":\"دعوة في الانتظار\",\"disabled\":\"معطَّل\"},\"justNow\":\"الآن\",\"never\":\"أبدًا\",\"act\":{\"disable\":\"تعطيل\",\"enable\":\"إعادة التفعيل\",\"resend\":\"إعادة الإرسال\",\"remove\":\"إزالة\",\"none\":\"—\",\"for\":\"{{action}}: {{name}}\"},\"toast\":{\"invited\":\"تم إرسال الدعوة إلى {{email}}.\",\"invitedExisting\":\"تم إرسال الدعوة إلى {{email}}: يحتفظ هذا التقني بحسابه الحالي.\",\"resent\":\"أُعيد إرسال الدعوة إلى {{email}}.\",\"disabled\":\"تم تعطيل وصول {{name}}.\",\"enabled\":\"أُعيد تفعيل وصول {{name}}.\",\"removed\":\"تمت إزالة {{name}} من مؤسستكم.\"},\"confirm\":{\"disableTitle\":\"تعطيل {{name}}؟\",\"disableBody\":\"لن يتمكّن {{name}} من تسجيل الدخول. يمكنكم إعادة تفعيل الوصول في أي وقت.\",\"removeTitle\":\"إزالة {{name}}؟\",\"removeBody\":\"ستتم إزالة {{name}} من مؤسستكم. يبقى سجلّه في سجل التدقيق.\"},\"drawer\":{\"title\":\"دعوة مستخدم\",\"email\":\"البريد الإلكتروني\",\"knownElsewhere\":\"يعمل هذا التقني بالفعل لدى مؤسسة أخرى. سيتلقى دعوة للانضمام إلى Cap Bon Énergie دون إنشاء حساب جديد.\",\"firstName\":\"الاسم\",\"lastName\":\"اللقب\",\"role\":\"الدور\",\"attached\":\"مرتبط بـ\",\"cancel\":\"إلغاء\",\"send\":\"إرسال الدعوة\",\"alreadyMember\":\"هذا العنوان تابع بالفعل لمستخدم في مؤسستكم.\",\"attachedRequired\":\"اختاروا الجهة المرتبطة\",\"adminSelf\":\"سناء الفرشيشي (مسؤول العميل)\"},\"roleNames\":{\"exploitant\":\"المستغِل\",\"installateur\":\"المُركِّب\",\"technicien\":\"التقني\",\"client\":\"الحريف\",\"admin\":\"مسؤول العميل\"},\"attachedOption\":\"{{name}} ({{role}})\",\"audit\":{\"invite\":\"دعوة مرسلة إلى {{email}} ({{role}})\",\"disable\":\"تم تعطيل الوصول\",\"enable\":\"أُعيد تفعيل الوصول\",\"remove\":\"تمت إزالة المستخدم\",\"resend\":\"أُعيد إرسال الدعوة إلى {{email}}\",\"objUser\":\"مستخدم\"}},\"ai\":{\"sub\":\"اضبطوا المساعد الذكي لمؤسستكم. بعض القواعد تحددها STARK ولا يمكن تغييرها.\",\"stats\":{\"questions\":\"الأسئلة هذا الشهر\",\"questionsSub\":\"من {{count}} مستخدمين\",\"handed\":\"المحالة إلى إنسان\",\"handedSub\":\"{{pct}} % من المحادثات\",\"refused\":\"الحرفاء الذين رفضوا الذكاء الاصطناعي\",\"refusedSub\":\"من أصل {{count}} حريفًا\"},\"access\":{\"title\":\"الوصول إلى المساعد\",\"enabled\":\"المساعد مفعَّل\",\"enabledSub\":\"لكامل المؤسسة\",\"admin\":\"مسؤول العميل\",\"adminSub\":\"أنتم\",\"exploitant\":\"المستغِلون\",\"exploitantSub\":\"Med Trabelsi, Ines Gharsalli\",\"technicien\":\"التقنيون\",\"technicienSub\":\"في تطبيق الهاتف\",\"installateur\":\"المُركِّبون\",\"installateurSub\":\"Anis Bouzid\",\"client\":\"الحرفاء النهائيون\",\"clientSub\":\"يمكن لكل حريف رفض الذكاء الاصطناعي في حسابه\",\"disabledHint\":\"فعّلوا المساعد لضبط الوصول حسب الدور.\"},\"fixed\":{\"title\":\"القواعد الثابتة\",\"imposed\":\"مفروض من STARK\",\"generated\":\"عبارة «مولَّد بالذكاء الاصطناعي» في كل إجابة\",\"verify\":\"تذكير «يُرجى التحقق قبل أي قرار»\",\"human\":\"زر «التحدث إلى إنسان» ظاهر دائمًا\",\"noAction\":\"لا إجراء تقني من الذكاء الاصطناعي\",\"noActionSub\":\"لا تنشئ ولا تعدّل ولا تغلق أي شيء\"},\"reads\":{\"title\":\"ما يمكن للذكاء الاصطناعي قراءته\",\"only\":\"فقط بيانات Cap Bon Énergie\",\"i1\":\"قياسات وحصائل مواقعكم السبعة\",\"i2\":\"التذاكر والتدخلات والجدول\",\"i3\":\"الفواتير التقديرية\",\"i4\":\"أبدًا بيانات مؤسسة أخرى\",\"recent\":\"عرض المحادثات الأخيرة\"},\"lang\":{\"title\":\"لغة الإجابات\",\"group\":\"لغة إجابات الذكاء الاصطناعي\",\"hint\":\"افتراضيًا يجيب الذكاء الاصطناعي بلغة المستخدم.\"},\"toast\":{\"on\":\"تم تفعيل «{{label}}».\",\"off\":\"تم تعطيل «{{label}}».\",\"lang\":\"لغة الإجابات: {{lang}}.\"},\"audit\":{\"object\":\"ذكاء مؤسستي الاصطناعي\",\"toggle\":\"{{label}}: {{from}} ← {{to}}\",\"on\":\"مفعَّل\",\"off\":\"معطَّل\",\"lang\":\"لغة الإجابات: {{lang}}\"},\"drawer\":{\"title\":\"المحادثات الأخيرة\",\"sub\":\"أسئلة طرحها مستخدموكم على المساعد.\",\"handed\":\"أُحيلت إلى إنسان\",\"by\":\"{{name}} · {{when}}\",\"empty\":\"لا توجد محادثات حديثة.\",\"conv\":{\"c1q\":\"ما هو إنتاج إقامة نابل المركز اليوم؟\",\"c1a\":\"أنتجت إقامة نابل المركز 58,2 كيلوواط ساعة عند 14:47، أي أكثر بنسبة 6 % من الأمس.\",\"c2q\":\"لماذا توقفت فيلا الحمامات عن إرسال القياسات؟\",\"c2a\":\"لم يتم استلام أي قياس منذ 11:35. تدخل مبرمج اليوم عند 14:00.\",\"c3q\":\"هل يمكنك إغلاق تذكرة منزل قربة؟\",\"c3a\":\"لا يمكنني تنفيذ أي إجراء تقني. سيجيبكم أحد أفراد فريق STARK.\",\"c4q\":\"ما هي فاتورة الستاغ التقديرية لشهر نوفمبر؟\",\"c4a\":\"فاتورتكم التقديرية لشهر نوفمبر جاهزة في «فواتير للمصادقة».\"}}},\"org\":{\"trialBadge\":\"تجربة مجانية\",\"activeBadge\":\"حساب نشط\",\"readOnlyBadge\":\"قراءة فقط\",\"suspendedBadge\":\"حساب موقوف\",\"daysLeft_one\":\"يوم متبقٍّ\",\"daysLeft_other\":\"أيام متبقية\",\"daysLeft_two\":\"أيام متبقية\",\"daysLeft_few\":\"أيام متبقية\",\"daysLeft_many\":\"أيام متبقية\",\"daysLeft_zero\":\"يوم متبقٍّ\",\"elapsed\":\"انقضى {{done}} يومًا من أصل {{total}}\",\"heroTrialDay\":\"تنتهي تجربتكم غدًا، بتاريخ {{date}}\",\"heroTrialToday\":\"تنتهي تجربتكم اليوم، بتاريخ {{date}}\",\"heroTrialDays\":\"تنتهي تجربتكم بعد {{count}} أيام، بتاريخ {{date}}\",\"heroTrialBody\":\"لمواصلة الإنشاء والتعديل، اطلبوا من STARK تفعيل حسابكم. يتم التفعيل من طرف فريق STARK ولا يتم أي دفع على المنصة.\",\"heroReadOnly\":\"حسابكم في وضع القراءة فقط\",\"heroReadOnlyBody\":\"انتهت تجربتكم التي دامت 15 يومًا. يمكنكم الاطلاع على بياناتكم وتصديرها لكن لا يمكنكم تعديل أي شيء. وحدها STARK تغيّر هذه الحالة: راسلوا فريق STARK لطلب التفعيل.\",\"heroActive\":\"حسابكم نشط\",\"heroActiveBody\":\"جميع الوظائف متاحة. وحدها فرق STARK يمكنها تغيير حالة مؤسستكم.\",\"heroSuspended\":\"وصول مؤسستكم موقوف\",\"heroSuspendedBody\":\"تواصلوا مع STARK لمعرفة السبب وإعادة تفعيل وصولكم. وحدها فرق STARK يمكنها تغيير هذه الحالة.\",\"how\":{\"title\":\"كيف أفعّل حسابي؟\",\"s1\":\"تواصلوا مع فريق STARK عبر البريد الإلكتروني أو الهاتف.\",\"s2\":\"تُعلمكم STARK بالشروط وتؤكد تفعيل حسابكم.\",\"s3\":\"تصبح حالتكم «نشط»: تبقى جميع الوظائف متاحة.\",\"write\":\"مراسلة STARK\",\"phone\":\"+216 71 000 000\",\"hours\":\"support@stark.tn · من الاثنين إلى الجمعة، 8:30 – 17:30\",\"toConfirm\":\"(بيانات الاتصال قيد التأكيد)\",\"active\":\"حسابكم نشط بالفعل: لا شيء مطلوب. لأي سؤال، تواصلوا مع فريق STARK.\"},\"after\":{\"title\":\"وماذا إذا انتهت التجربة؟\",\"pre\":\"يتحوّل حسابكم إلى\",\"bold\":\"القراءة فقط\",\"post\":\": تبقى مواقعكم وقياساتكم وسجلاتكم مرئية، لكن أزرار الإنشاء والتعديل والحذف معطّلة.\",\"example\":\"مثال :\",\"addSite\":\"+ إضافة موقع\"},\"company\":{\"title\":\"مؤسستي\",\"legal\":\"الاسم التجاري\",\"legalValue\":\"Cap Bon Énergie SARL · B2B\",\"taxId\":\"المعرّف الجبائي\",\"address\":\"العنوان\",\"addressValue\":\"نهج الحبيب بورقيبة، نابل\",\"trial\":\"التجربة\",\"trialValue\":\"من {{from}} إلى {{to}}\",\"usage\":\"الاستخدام\",\"usageValue\":\"{{sites}} مواقع · {{users}} مستخدمًا\",\"status\":\"الحالة\"}},\"lang\":{\"title\":\"اللغات واتجاه الكتابة\",\"intro\":\"ثلاث لغات: الفرنسية (افتراضيًا) والعربية (من اليمين إلى اليسار) والإنجليزية. يختار كل مستخدم لغته؛ وتتبدّل الشاشة كاملة دون إعادة تحميل الصفحة.\",\"switcher\":\"محدّد اللغة ·\",\"desktopBar\":\"الشريط العلوي (الحاسوب)\",\"listLabel\":\"اللغة\",\"arabicRtl\":\"العربية · من اليمين إلى اليسار\",\"english\":\"الإنجليزية\",\"mobileLogin\":\"صفحة الدخول والهاتف\",\"ownLanguage\":\"تُكتب كل لغة بلغتها الخاصة ليتعرّف عليها المستخدم. يُحفظ الاختيار في «حسابي». وعند الزيارة الأولى تُقترح لغة المتصفح.\",\"previewLabel\":\"معاينة بالعربية (من اليمين إلى اليسار)\",\"rulesTitle\":\"قواعد لفريق الواجهة الأمامية\",\"rules\":{\"r1\":{\"t\":\"لا نصوص مكتوبة مباشرة\",\"d\":\"تأتي كل التسميات من ملفات الترجمة (fr وar وen) عبر المفاتيح، بما في ذلك رسائل الخطأ والإشعارات والرسائل الإلكترونية.\"},\"r2\":{\"t\":\"اتجاه القراءة\",\"d\":\"في العربية تنتقل الصفحة إلى dir=\\\"rtl\\\": القائمة على اليمين والأعمدة والأزرار معكوسة. استخدموا الخصائص المنطقية (margin-inline وinset-inline-end).\"},\"r3\":{\"t\":\"الأيقونات\",\"d\":\"الأسهم والرموز الزاوية و«الفترة السابقة / التالية» تنعكس في RTL. أما الشعار وأيقونات الحالة والرسوم البيانية فلا تنعكس.\"},\"r4\":{\"t\":\"الرسوم البيانية\",\"d\":\"يبقى محور الزمن من اليسار إلى اليمين في كل اللغات؛ وتُترجم العناوين والمفاتيح والتلميحات فقط.\"},\"r5\":{\"t\":\"الأرقام والوحدات\",\"d\":\"الأرقام 0-9 في اللغات الثلاث. الصيغة 1 234,5 kWh بالفرنسية والعربية، و1,234.5 kWh بالإنجليزية. تبقى القيم ذات الوحدة معزولة في LTR.\"},\"r6\":{\"t\":\"التواريخ والأوقات\",\"d\":\"الصيغة JJ/MM/AAAA بالفرنسية والعربية، والمنطقة الزمنية Africa/Tunis. أسماء الأيام والأشهر مترجمة.\"},\"r7\":{\"t\":\"الخطوط\",\"d\":\"Inter للفرنسية والإنجليزية وNoto Sans Arabic للعربية. توقّعوا نصوصًا أطول بنسبة 30 % (الإنجليزية/العربية) دون قطع الأزرار.\"},\"r8\":{\"t\":\"المساعد الذكي\",\"d\":\"يجيب المساعد بلغة المستخدم المختارة. وتُترجم شارتا «مولَّد بالذكاء الاصطناعي» و«يُرجى التحقق قبل أي قرار».\"}},\"preview\":{\"nav\":\"القائمة\",\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"org\":\"مؤسستي\",\"hello\":\"مرحبًا سناء،\",\"langName\":\"العربية ▾\",\"prod\":\"الإنتاج\",\"self\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة الستاغ\",\"chartTitle\":\"الإنتاج والاستهلاك · 7 أيام\",\"chartLink\":\"‹ الطاقة\"},\"pick\":\"اللغة المختارة: {{lang}}\"},\"expert\":{\"title\":\"الوضع الخبير\",\"intro\":\"مفتاح في الشريط العلوي، مثل النسخة التجريبية لـ OVHcloud. يبقى الوضع البسيط هو الافتراضي؛ ويُحفظ الاختيار لكل مستخدم. يضيف الوضع الخبير عناصر فقط ولا يحذف أي عنصر.\",\"s1\":\"1 · مفتاح «الوضع الخبير»\",\"off\":\"معطَّل (افتراضيًا)\",\"on\":\"مفعَّل\",\"onLabel\":\"الوضع الخبير مفعَّل\",\"phone\":\"الهاتف: في قائمة الصورة الشخصية\",\"feedbackLink\":\"إبداء رأيي في النسخة التجريبية\",\"violetLine\":\"في الوضع الخبير يذكّر خط بنفسجي رفيع تحت الترويسة بالوضع مع رابط إبداء الرأي. الحريف النهائي لا يرى المفتاح أبدًا.\",\"s2\":\"2 · التفعيل الأول\",\"dlgBody1\":\"يضيف الوضع الخبير مستكشف البيانات وتفاصيل تقنية في صفحات الطاقة: القيم الخام والتوتر والتيار لكل طور ووقت آخر قياس.\",\"dlgBody2\":\"لا يتغيّر شيء في بياناتكم أو إعداداتكم، ويمكنكم العودة إلى الوضع البسيط في أي وقت.\",\"stay\":\"البقاء في الوضع البسيط\",\"enable\":\"تفعيل الوضع الخبير\",\"s3\":\"3 · رأيكم في النسخة التجريبية\",\"fbTitle\":\"رأيكم في الوضع الخبير\",\"fbLabel\":\"ما الذي يساعدكم أو يزعجكم؟\",\"fbSample\":\"إمكانية مقارنة طورين على المنحنى نفسه مفيدة جدًا.\",\"fbCancel\":\"إلغاء\",\"fbSend\":\"إرسال\",\"fbThanks\":\"✓ شكرًا على رأيكم\",\"fbEmpty\":\"اكتبوا بضع كلمات قبل الإرسال.\",\"s4\":\"4 · إضافات في صفحات الطاقة\",\"techDetails\":\"التفاصيل التقنية\",\"openExplorer\":\"∿ فتح في المستكشف\",\"lastMeasure\":\"آخر قياس: 07/12/2026 11:35 · فيلا الحمامات\",\"pProduced\":\"القدرة المنتجة\",\"pConsumed\":\"القدرة المستهلكة\",\"thPhase\":\"الطور\",\"thVoltage\":\"التوتر\",\"thCurrent\":\"التيار\",\"thActive\":\"القدرة الفعلية\",\"thPf\":\"معامل القدرة\",\"phase\":\"الطور {{n}}\",\"s5\":\"5 · عنصر جديد في القائمة\",\"menuOrg\":\"مؤسستي\",\"menuExplorer\":\"مستكشف البيانات\",\"menuNote\":\"ظاهر في الوضع الخبير فقط، للمشرف العام ومسؤول العميل والمستغِل والمُركِّب والتقني.\",\"rulesTitle\":\"قواعد المستكشف\",\"rules\":{\"r1\":{\"t\":\"المتصفح لا يقرأ قاعدة البيانات أبدًا\",\"d\":\"لا عميل InfluxDB ولا استعلام Flux في التطبيق: كل شيء يمر عبر خدمة الطاقة في الخادم، للقراءة فقط.\"},\"r2\":{\"t\":\"أسماء مهنية فقط\",\"d\":\"تعرض الشاشة القدرة والطاقة والتوتر والتيار… ولا تعرض أبدًا الأسماء التقنية للقياسات أو الحقول.\"},\"r3\":{\"t\":\"لا خانة استعلام حرّة\",\"d\":\"يختار المستخدم من قوائم محصورة في نطاقه: لا تقرأ مؤسسة أبدًا بيانات مؤسسة أخرى.\"},\"r4\":{\"t\":\"6 منحنيات، وحدتان\",\"d\":\"بعد ذلك تُعطَّل الخانات مع شرح. محوران رأسيان كحد أقصى (مثل kW وV).\"},\"r5\":{\"t\":\"الفجوات تبقى ظاهرة\",\"d\":\"لا يُستبدل القياس المفقود بالصفر أبدًا: منطقة مخططة وشارة «بيانات مفقودة» عند تجاوز 5 %.\"},\"r6\":{\"t\":\"رابط قابل للمشاركة\",\"d\":\"كل الاختيارات في العنوان: «نسخ الرابط» يعيد فتح العرض نفسه تمامًا.\"},\"r7\":{\"t\":\"القراءة فقط\",\"d\":\"يبقى «تصدير CSV» ممكنًا؛ ويُعطَّل «حفظ العرض» مع «الحساب في وضع القراءة فقط».\"},\"r8\":{\"t\":\"العودة إلى الوضع البسيط\",\"d\":\"من المستكشف يعود المستخدم إلى لوحة قيادته؛ ولا تتغيّر أي بيانات أو إعدادات.\"}}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/bills.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"الفواتير المقدّرة بانتظار المصادقة\",\"tag\":\"P2\",\"sub\":{\"admin\":\"تقديرات عملائكم. راجعوا التفاصيل ثم صادقوا أو ارفضوا.\",\"exploitant\":\"تقديرات المواقع ضمن نطاقكم. يمكنكم أيضًا إدخال REPORT لفائدة أحد العملاء.\",\"superAdmin\":\"تقديرات جميع المؤسسات على المنصّة.\"},\"filter\":{\"label\":\"تصفية التقديرات\",\"all\":\"الكل\",\"todo\":\"بانتظار المصادقة\",\"missing\":\"بيانات ناقصة\",\"done\":\"تمت المصادقة\"},\"table\":{\"caption\":\"الفواتير المقدّرة بانتظار المصادقة\",\"client\":\"العميل\",\"site\":\"الموقع\",\"org\":\"المؤسسة\",\"period\":\"الفترة\",\"amount\":\"المبلغ مع الأداءات\",\"status\":\"الحالة\",\"complete\":\"البيانات كاملة\",\"at\":\"تاريخ الاحتساب\",\"open\":\"فتح تقدير {{client}}، {{period}}\",\"emptyTitle\":\"لا توجد تقديرات لهذا المرشّح\",\"emptyHint\":\"جرّبوا «الكل» لعرض القائمة كاملة.\"},\"incomplete\":\"مبلغ غير مكتمل\",\"status\":{\"provisional\":\"◷ احتساب مؤقّت\",\"validated\":\"✓ تقدير مصادَق عليه\",\"compared\":\"⚖ تمت مقارنته بالفاتورة الفعلية\"},\"yes\":\"✓ نعم\",\"no\":\"⚠ لا\",\"footnote\":\"المبالغ محتسبة بشبكة المثال EX-2026.1 (تعريفات وهمية). التقدير الذي تنقصه قياسات لا مبلغ له ولا يمكن المصادقة عليه.\",\"drawer\":{\"aria\":\"تفاصيل التقدير\",\"readOnly\":\"للقراءة فقط\",\"missingBadge\":\"⚠ بيانات ناقصة\",\"estimation\":\"تقدير\",\"taxIncl\":\"جميع الأداءات محتسبة\",\"missingSub\":\"هناك قياسات ناقصة: لا يُحتسب أي مبلغ باستعمال أصفار.\",\"rejection\":\"رفضها {{by}} بتاريخ {{date}} : «{{reason}}»\",\"rejectionYou\":\"رفضتموها الآن : «{{reason}}»\",\"real\":\"الفاتورة الفعلية التي أدخلها العميل :\",\"kpi\":{\"import\":\"الطاقة المستوردة\",\"importSub\":\"مشتراة من الشبكة\",\"inject\":\"الطاقة المحقونة\",\"injectSub\":\"مرسلة إلى الشبكة\",\"partial\":\"جزئي : {{cov}}\",\"credit\":\"الرصيد المتاح\",\"creditSub\":\"REPORT {{rep}} + الحقن\",\"net\":\"الصافي القابل للفوترة\",\"netSub\":\"max(الاستيراد − الرصيد، 0)\",\"notComputed\":\"غير محتسب\",\"missingSub\":\"⚠ بيانات ناقصة\"},\"detail\":\"تفاصيل الاحتساب\",\"detailSub\":\"· شبكة {{grid}} (مثال وهمي) · سارية منذ {{since}}\",\"line\":{\"import\":\"الطاقة المستوردة\",\"report\":\"REPORT مصادَق عليه\",\"inject\":\"الطاقة المحقونة\",\"net\":\"الطاقة الصافية القابلة للفوترة\",\"netRule\":\"max(المستوردة − الرصيد، 0)\",\"tranche\":\"الشريحة {{n}} · من {{from}} إلى {{to}} kWh\",\"trancheLast\":\"الشريحة {{n}} · فوق {{from}} kWh\",\"trancheCalc\":\"{{kwh}} × {{price}} / kWh\",\"fixed\":\"معلوم قار (مثال)\",\"meter\":\"كراء العدّاد (مثال)\",\"tax\":\"أداء محلي (مثال) · {{rate}} / kWh\",\"subtotal\":\"المجموع الفرعي دون أداءات\",\"vat\":\"الأداء على القيمة المضافة (مثال) {{rate}} ٪\",\"total\":\"المجموع المقدّر مع الأداءات\",\"transfer\":\"REPORT للترحيل\",\"transferRule\":\"max(الرصيد − المستوردة، 0) · يُرحَّل إلى الفترة الموالية\"},\"notComputedTitle\":\"لم يُحتسب التفصيل : هناك قياسات ناقصة في هذه الفترة.\",\"gap\":\"دون قياس من {{from}} إلى {{to}}\",\"cov\":\"{{measured}} يومًا مقيسًا من أصل {{total}}\",\"reject\":\"⊘ رفض\",\"validate\":\"✓ المصادقة على التقدير\",\"cannotValidate\":\"تعذّرت المصادقة : هناك قياسات ناقصة في هذه الفترة.\",\"rejectLabel\":\"سبب الرفض (إجباري)\",\"rejectError\":\"اكتبوا سبب الرفض.\",\"cancel\":\"إلغاء\",\"confirmReject\":\"تأكيد الرفض\",\"validatedBy\":\"✓ صادق عليها {{by}}\",\"by\":\"{{name}} بتاريخ {{date}}\",\"byYou\":\"أنتم، الآن\"},\"rep\":{\"title\":\"سجلّ REPORT\",\"addForClient\":\"+ إدخال REPORT لفائدة العميل\",\"bill\":\"فاتورة من {{from}} إلى {{to}}\",\"version\":\"النسخة {{n}}\",\"none\":\"لا يوجد REPORT\",\"empty\":\"لا يوجد REPORT مسجَّل لهذا الموقع.\",\"st\":{\"pending\":\"◷ بانتظار المصادقة\",\"validated\":\"✓ مصادَق عليه\",\"rejected\":\"✕ مرفوض\",\"todo\":\"◷ يجب إدخاله\"},\"by\":{\"client\":\"أدخله {{name}} بتاريخ {{date}}\",\"clientProof\":\"أدخله {{name}} بتاريخ {{date}} · الوثيقة مرفقة\",\"exploitant\":\"أدخله المستغِلّ {{name}} بتاريخ {{date}} · «{{note}}»\",\"replaces\":\"النسخة {{v}} ({{kwh}}) استُبدلت بتاريخ {{date}} · محفوظة في السجلّ\",\"pending\":\"تصحيح أرسله {{name}} بتاريخ {{date}} · تبقى النسخة {{v}} ({{kwh}}) معتمدة إلى حين ذلك\",\"pendingFirst\":\"أرسله {{name}} بتاريخ {{date}} · لم يُحتسب بعد في الرصيد\",\"justNow\":\"تمت المصادقة الآن · يحلّ محلّ النسخة {{v}} ({{kwh}})\",\"justNowFirst\":\"تمت المصادقة الآن\",\"rejected\":\"رفضه {{by}} بتاريخ {{date}} : «{{reason}}»\",\"todoHint\":\"رصيد نوفمبر–ديسمبر لا يشمل إلا الحقن.\"},\"validate\":\"✓ المصادقة على هذا REPORT\",\"refuse\":\"رفض…\",\"refuseHint\":\"الرفض يتطلّب سببًا يُرسَل إلى العميل.\",\"refuseLabel\":\"سبب الرفض (إجباري)\",\"refuseError\":\"اكتبوا سبب الرفض.\",\"refuseCancel\":\"إلغاء\",\"refuseConfirm\":\"تأكيد الرفض\"},\"addModal\":{\"title\":\"إدخال REPORT لفائدة العميل\",\"hint\":\"يُصادَق على هذا REPORT فورًا ويُحتسب في رصيد الفترة الموالية. يرى العميل أنّ المستغِلّ أدخله مع سببكم.\",\"kwh\":\"قيمة REPORT (kWh)\",\"start\":\"بداية الفترة\",\"end\":\"نهاية الفترة\",\"note\":\"سبب الإدخال (إجباري)\",\"noteHint\":\"مثال : عميلة دون اتصال بالإنترنت، قُرئت الفاتورة عبر الهاتف.\"},\"toast\":{\"validated\":\"تمت المصادقة على التقدير · {{client}}، {{period}}\",\"rejected\":\"تم رفض التقدير · {{client}}، {{period}}\",\"reportValidated\":\"تمت المصادقة على REPORT · {{client}}، {{kwh}}\",\"reportRefused\":\"تم رفض REPORT · {{client}}، {{kwh}}. يُرسَل السبب إلى العميل.\",\"reportAdded\":\"تم تسجيل REPORT لفائدة {{client}} · {{kwh}}\"},\"form\":{\"required\":\"هذا الحقل إجباري\",\"requiredDot\":\"هذا الحقل إجباري.\",\"number\":\"أدخلوا رقمًا صحيحًا.\",\"positive\":\"يجب أن تكون القيمة أكبر من 0.\",\"date\":\"أدخلوا تاريخًا صحيحًا (يوم/شهر/سنة).\",\"datePlaceholder\":\"يوم/شهر/سنة\",\"order\":\"يجب أن تكون النهاية بعد البداية.\",\"fileSize\":\"يتجاوز هذا الملف 50 ميغابايت.\",\"fileType\":\"الصيغ المقبولة : صورة أو PDF أو فيديو.\",\"fileTypeReport\":\"الصيغ المقبولة : صورة أو PDF.\"},\"client\":{\"siteTag\":\"{{site}} · P2\",\"title\":\"فاتورتي من الستاغ\",\"lead\":\"ما يُتوقَّع أن تبلغه فاتورتكم القادمة.\",\"estimation\":\"تقدير\",\"amountLabel\":\"المبلغ المقدَّر · {{period}}\",\"amountMissingSub\":\"هناك قياسات ناقصة : لا نحتسب مبلغًا باستعمال أصفار.\",\"current\":\"الفترة الحالية · احتساب بتاريخ {{date}}\",\"simulation\":\"هذه الفاتورة محاكاة ولا تعوّض فاتورتكم الرسمية من الستاغ.\",\"periodNav\":\"فترة الفوترة\",\"prev\":\"الفترة السابقة\",\"next\":\"الفترة الموالية\",\"kpi\":{\"net\":\"الطاقة الصافية القابلة للفوترة\",\"netSub\":\"ما تبقّى للدفع\"},\"detail\":\"تفاصيل الاحتساب\",\"detailGrid\":\"الشبكة {{grid}} · سارية منذ {{since}}\",\"detailDisclaimer\":\"تعريفات مثال وهمية وليست التعريفات الرسمية للستاغ.\",\"trancheCalc\":\"{{kwh}} × {{price}}\",\"taxLabel\":\"أداء محلي (مثال)\",\"taxSub\":\"{{rate}} لكل kWh قابل للفوترة\",\"transferRule\":\"max(الرصيد − المستوردة، 0) · الفترة الموالية\",\"myReport\":\"REPORT الخاص بي\",\"add\":\"+ إضافة\",\"reportHelp\":\"REPORT هو الطاقة التي تدين بها لكم الستاغ، مكتوبة على فاتورتكم. أضيفوه ليُحتسب في رصيدكم.\",\"rv\":{\"version\":\"النسخة {{n}}\",\"validated\":\"✓ مصادَق عليه\",\"pending\":\"◷ بانتظار المصادقة\",\"rejected\":\"✕ مرفوض\",\"byExploitant\":\"⚙ أدخله المستغِلّ\",\"usedForCalc\":\"✓ مصادَق عليه · معتمدة في الاحتساب\",\"replaced\":\"⟲ استُبدلت بالنسخة {{n}}\",\"invoice\":\"رقم {{no}} · صادرة بتاريخ {{date}}\",\"proof\":\"الوثيقة : {{file}}\",\"enteredBy\":\"أدخله {{name}} بتاريخ {{date}}\",\"enteredOn\":\"أُدخل بتاريخ {{date}}\",\"keptHistory\":\"أُدخل بتاريخ {{date}} · محفوظة في السجلّ\",\"willBeReplaced\":\"أُدخل بتاريخ {{date}} · ستُستبدل إذا تمّت المصادقة على النسخة {{n}}\",\"sentToday\":\"تصحيح أُرسل اليوم على الساعة {{time}}\",\"sentOn\":\"تصحيح أُرسل بتاريخ {{date}} على الساعة {{time}}\",\"notCounted\":\"لم تُحتسب بعد : يعتمد رصيدكم النسخة {{v}} ({{kwh}}) إلى حين المصادقة.\",\"notCountedFirst\":\"لم تُحتسب بعد في رصيدكم : ستُحتسب بمجرّد المصادقة عليها.\",\"reason\":\"السبب : «{{reason}}»\",\"rejectedBy\":\"رفضه {{by}} بتاريخ {{date}}\",\"correct\":\"تصحيح\"},\"helpAria\":\"مساعدة\",\"help\":{\"title\":\"سؤال حول هذا التقدير ؟\",\"assistant\":\"اسألوا المساعد\",\"ai\":\"إجابات المساعد مولَّدة بالذكاء الاصطناعي ويجب التحقق منها قبل أي قرار.\"},\"human\":\"التحدّث إلى مختصّ\",\"assistant\":\"المساعد\",\"real\":{\"title\":\"فاتورتي الفعلية\",\"lead\":\"أدخلوا مبلغ فاتورتكم من الستاغ لمقارنته بالتقدير.\",\"compareTitle\":\"التقدير والفاتورة الفعلية\",\"estimation\":\"التقدير\",\"invoice\":\"الفاتورة الفعلية\",\"gap\":\"الفارق (الفعلي − التقدير) :\",\"proof\":\"الوثيقة : {{file}}\",\"balance\":\"حصيلة الربح / الخسارة\",\"reference\":\"المبلغ المرجعي (فاتورة الستاغ)\",\"loss\":\"↗ خسارة : دفعتم {{amount}} أكثر من التقدير\",\"gain\":\"↘ ربح : دفعتم {{amount}} أقلّ من التقدير\",\"even\":\"= لا فارق : الفاتورة الفعلية تطابق التقدير\",\"remaining\":\"REPORT المتبقّي\",\"remainingHint\":\"يُرحَّل إلى الفترة الموالية، إضافةً إلى هذه الحصيلة.\",\"amount\":\"مبلغ الفاتورة مع الأداءات\",\"start\":\"البداية\",\"end\":\"النهاية\",\"file\":\"+ صورة أو PDF أو فيديو\",\"fileMax\":\"50 ميغابايت كحدّ أقصى\",\"save\":\"حفظ ومقارنة\",\"saved\":\"تم حفظ الفاتورة الفعلية : تمت مقارنة التقدير.\",\"cannotCompare\":\"تعذّرت المقارنة : هناك قياسات ناقصة في هذه الفترة.\"},\"readOnlyBody\":\"انتهت فترة التجربة المجانية. يمكنكم الاطلاع على تقديراتكم وتصديرها، لكن لا يمكنكم إضافة أو تعديل أي شيء.\",\"readOnlyLink\":\"الاتصال بالدعم\",\"readOnlyInput\":\"الحساب للقراءة فقط : الإدخال معطَّل.\",\"toast\":{\"title\":\"تم تسجيل REPORT\",\"body\":\"بانتظار مصادقة المستغِلّ.\"},\"loadingLabel\":\"جارٍ تحميل تقديركم\",\"loadingText\":\"جارٍ احتساب تقديركم…\",\"errorTitle\":\"تعذّر عرض تقديركم\",\"errorBody\":\"الخدمة لا تستجيب حاليًا. بياناتكم لم تضِع.\",\"retry\":\"إعادة المحاولة\",\"errorCode\":\"رمز الخطأ : {{code}} · أعطوه للدعم عند الحاجة\",\"first\":{\"title\":\"تقديركم الأول قادم قريبًا\",\"body\":\"منشأتكم في الخدمة منذ {{date}}. نحتاج بضعة أيام من القياسات لاحتساب تقدير موثوق.\",\"period\":\"أول فترة فوترة\",\"measured\":\"{{measured}} أيام مقيسة من أصل {{total}}\",\"simulation\":\"هذه الفاتورة محاكاة ولن تعوّض فاتورتكم الرسمية من الستاغ.\",\"noReport\":\"لم تُدخلوا أي REPORT بعد.\",\"whereTitle\":\"أين تجدونه ؟\",\"whereBody1\":\"في آخر فاتورة من الستاغ، ابحثوا عن السطر\",\"whereReport\":\"«REPORT»\",\"whereBody2\":\" : هو الطاقة التي تدين بها لكم الستاغ. انقلوا قيمته بالـ kWh.\",\"example\":\"مثال فاتورة\",\"addFirst\":\"+ إضافة أول REPORT لي\",\"later\":\"لا فاتورة بين أيديكم ؟ يمكنكم إضافته لاحقًا.\",\"realLater\":\"يمكنكم مقارنتها بالتقدير عند انتهاء الفترة الأولى، بعد {{date}}.\"}},\"report\":{\"title\":\"إضافة REPORT\",\"lead\":\"انقلوا قيمة REPORT المكتوبة على فاتورتكم من الستاغ.\",\"kwh\":\"قيمة REPORT (kWh)\",\"start\":\"بداية الفترة\",\"end\":\"نهاية الفترة\",\"recommended\":\"موصى به\",\"invoiceNo\":\"رقم الفاتورة\",\"issuedAt\":\"تاريخ الإصدار\",\"proof\":\"وثيقة إثبات (صورة أو PDF)\",\"remove\":\"إزالة\",\"addProof\":\"+ إضافة وثيقة إثبات\",\"hint\":\"سيُحتسب REPORT في رصيدكم بعد المصادقة عليه. التصحيح ينشئ نسخة جديدة وتبقى القديمة ظاهرة.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/common.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"app\":{\"name\":\"STARK للطاقة المتجددة\",\"tagline\":\"طاقة متجددة\"},\"roles\":{\"superAdmin\":\"المشرف العام\",\"admin\":\"مسؤول العميل\",\"exploitant\":\"المستغِل\",\"installateur\":\"المُركِّب\",\"technicien\":\"التقني\",\"client\":\"الحريف\",\"platform\":\"المنصة\"},\"nav\":{\"super-admin\":{\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"organisations\":\"المؤسسات\",\"sources\":\"مصادر القياس\",\"bills\":\"الفواتير التقديرية\",\"referentials\":\"المراجع\",\"support\":\"الدعم من المستوى 2\",\"ai\":\"الذكاء الاصطناعي والمناولون\",\"access\":\"سجل الدخول\",\"audit\":\"سجل التدقيق\"},\"admin\":{\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"tickets\":\"التذاكر والإنذارات\",\"interventions\":\"التدخلات\",\"planning\":\"جدول التشغيل والصيانة\",\"bills\":\"فواتير للمصادقة\",\"reports\":\"التقارير\",\"support\":\"الدعم\",\"ai\":\"ذكاء مؤسستي الاصطناعي\",\"access\":\"سجل الدخول\",\"audit\":\"سجل التدقيق\",\"organisation\":\"مؤسستي\",\"explorer\":\"مستكشف البيانات\"},\"exploitant\":{\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"team\":\"فريقي\",\"tickets\":\"التذاكر والإنذارات\",\"interventions\":\"التدخلات\",\"planning\":\"جدول التشغيل والصيانة\",\"mesValidation\":\"المصادقة على التشغيل\",\"bills\":\"فواتير للمصادقة\",\"dataControl\":\"مراقبة البيانات\",\"reports\":\"التقارير\",\"access\":\"سجل الدخول\",\"support\":\"الدعم\"},\"installateur\":{\"dashboard\":\"لوحة القيادة\",\"clients\":\"حرفائي\",\"sites\":\"المواقع\",\"commissioning\":\"التشغيل\",\"tickets\":\"التذاكر\",\"planning\":\"الجدول\",\"energy\":\"الطاقة\",\"reports\":\"التقارير\",\"support\":\"الدعم\"},\"technicien\":{\"today\":\"اليوم\",\"alarms\":\"الإنذارات\",\"planning\":\"الجدول\",\"sites\":\"المواقع\",\"more\":\"المزيد\"},\"client\":{\"home\":\"الرئيسية\",\"energy\":\"الطاقة\",\"bill\":\"الفاتورة\",\"requests\":\"الطلبات\",\"account\":\"الحساب\"},\"mainMenu\":\"القائمة الرئيسية\",\"navigation\":\"التنقل\",\"skip\":\"انتقل إلى المحتوى\",\"expert\":{}},\"header\":{\"live\":\"مباشر\",\"expertMode\":\"الوضع المتقدم\",\"beta\":\"تجريبي\",\"expertEnable\":\"تفعيل الوضع المتقدم\",\"expertDisable\":\"الوضع المتقدم مفعّل. العودة إلى الوضع البسيط\",\"expertOnToast\":\"تم تفعيل الوضع المتقدم: مستكشف البيانات متاح.\",\"expertOffToast\":\"تمت العودة إلى الوضع البسيط.\",\"language\":\"اللغة: {{lang}}. تغيير اللغة\",\"languageMenu\":\"اختر اللغة\",\"languageSaved\":\"تم حفظ اللغة: {{lang}}\",\"languageRules\":\"قواعد اللغة واتجاه الكتابة\",\"notifications\":\"الإشعارات\",\"notificationsUnread_one\":\"الإشعارات، {{count}} غير مقروء\",\"notificationsUnread_other\":\"الإشعارات، {{count}} غير مقروءة\",\"notificationsNone\":\"الإشعارات، لا شيء غير مقروء\",\"markAllRead\":\"تعليم الكل كمقروء\",\"all\":\"الكل\",\"unread\":\"غير المقروءة ({{count}})\",\"seeAllAlerts\":\"عرض كل التنبيهات\",\"notificationSettings\":\"إعدادات الإشعارات\",\"noNotifications\":\"لا توجد إشعارات حاليًا.\",\"noUnread\":\"تمت قراءة كل شيء.\",\"account\":\"قائمة حساب {{name}}\",\"signOut\":\"تسجيل الخروج\",\"signedOut\":\"تم تسجيل خروجك.\",\"demoStates\":\"حالات الصفحة (عرض تجريبي)\",\"resetData\":\"إعادة تعيين البيانات التجريبية\",\"resetDone\":\"تمت إعادة تعيين البيانات التجريبية.\",\"allOrgs\":\"كل المؤسسات\",\"org\":\"المؤسسة\",\"orgPicker\":\"تغيير المؤسسة: {{org}}\",\"trial_one\":\"فترة تجريبية: يتبقى {{count}} يوم\",\"trial_other\":\"فترة تجريبية: تتبقى {{count}} أيام\",\"readOnlyBadge\":\"حساب للقراءة فقط\",\"dateAria\":\"تاريخ اليوم\",\"openMenu\":\"فتح القائمة\",\"assistant\":\"مساعد STARK\"},\"banner\":{\"lastDayTitle\":\"اليوم الأخير من الفترة التجريبية.\",\"lastDayBody\":\"بدون تفعيل، سيصبح حسابك للقراءة فقط غدًا.\",\"daysTitle\":\"فترة تجريبية مجانية.\",\"daysBody_one\":\"يتبقى {{count}} يوم قبل التحول إلى القراءة فقط.\",\"daysBody_other\":\"تتبقى {{count}} أيام قبل التحول إلى القراءة فقط.\",\"readOnlyTitle\":\"حساب للقراءة فقط.\",\"readOnlyBody\":\"يمكنك الاطلاع على بياناتك وتصديرها لكن لا يمكنك تعديل أي شيء. وحدها STARK تستطيع تغيير هذه الحالة؛ راسلوا الدعم.\",\"contact\":\"تواصل مع STARK ›\"},\"readOnly\":\"حساب للقراءة فقط\",\"actions\":{\"export\":\"تصدير\",\"cancel\":\"إلغاء\",\"save\":\"حفظ\",\"confirm\":\"تأكيد\",\"close\":\"إغلاق\",\"search\":\"بحث\",\"retry\":\"إعادة المحاولة\",\"back\":\"رجوع\",\"next\":\"التالي\",\"previous\":\"السابق\",\"apply\":\"تطبيق\",\"reset\":\"إعادة تعيين\",\"moreActions\":\"إجراءات {{name}}\",\"open\":\"فتح\",\"all\":\"الكل\",\"yes\":\"نعم\",\"no\":\"لا\",\"done\":\"تم.\",\"saved\":\"تم حفظ التعديلات.\",\"loading\":\"جارٍ التحميل…\"},\"export\":{\"csv\":\"CSV\",\"excel\":\"Excel (.xlsx)\",\"pdf\":\"PDF\",\"csvHint\":\"بيانات خام، الفاصل « ; »\",\"excelHint\":\"جدول منسّق\",\"pdfHint\":\"مستند جاهز للمشاركة\",\"note\":\"يتبع التصدير مرشحاتكم ونطاقكم. القياس المفقود يبقى خلية فارغة وليس 0. يُسجَّل التصدير في سجل التدقيق.\",\"csvDone\":\"تم تنزيل ملف CSV: {{file}}\",\"serverPrepared\":\"يُعدّ الخادم ملف {{format}}: سيصلكم الملف بمجرد أن يصبح جاهزًا.\"},\"table\":{\"rows\":\"{{from}}–{{to}} من {{total}}\",\"sortBy\":\"الترتيب حسب {{col}}\",\"prevPage\":\"الصفحة السابقة\",\"nextPage\":\"الصفحة التالية\",\"page\":\"الصفحة {{n}}\",\"empty\":\"لا توجد نتائج لهذا المرشح\",\"emptyHint\":\"جرّبوا «الكل» لعرض القائمة كاملة.\",\"search\":\"بحث\",\"missing\":\"بيانات مفقودة\"},\"form\":{\"required\":\"هذا الحقل إلزامي\",\"email\":\"أدخلوا عنوان بريد إلكتروني صالحًا\",\"minLength\":\"{{count}} أحرف على الأقل\",\"number\":\"أدخلوا رقمًا صالحًا\",\"positive\":\"يجب أن تكون القيمة أكبر من 0\",\"phone\":\"أدخلوا رقم هاتف صالحًا\",\"reason\":\"السبب إلزامي\",\"errorsSummary_one\":\"{{count}} حقل يحتاج إلى تصحيح\",\"errorsSummary_other\":\"{{count}} حقول تحتاج إلى تصحيح\"},\"ai\":{\"generated\":\"مُولَّد بالذكاء الاصطناعي\",\"verify\":\"يجب التحقق منه قبل أي قرار\",\"human\":\"التحدث إلى شخص\",\"humanDone\":\"تم تحويل طلبكم إلى فريق STARK. سيردّ عليكم شخص.\",\"noAction\":\"لا ينفّذ المساعد أي إجراء تقني نيابةً عنكم.\"},\"pwa\":{\"title\":\"تثبيت التطبيق\",\"body\":\"أضيفوا STARK إلى الشاشة الرئيسية لفتحه كتطبيق.\",\"install\":\"تثبيت التطبيق\",\"later\":\"لاحقًا\",\"ios\":\"على آيفون: اضغطوا مشاركة ثم «إضافة إلى الشاشة الرئيسية».\",\"installed\":\"تم تثبيت التطبيق.\"},\"offline\":{\"title\":\"أنتم غير متصلين\",\"body\":\"تبقى الصفحات المفتوحة سابقًا متاحة. لا يتم حفظ البيانات الشخصية دون اتصال: أعيدوا الاتصال لعرضها.\",\"retry\":\"إعادة المحاولة\",\"login\":\"الانتقال إلى تسجيل الدخول\"},\"notFound\":{\"title\":\"الصفحة غير موجودة\",\"body\":\"هذه الصفحة غير موجودة أو غير متاحة لدوركم.\",\"home\":\"العودة إلى تسجيل الدخول\"},\"states\":{\"default\":\"العرض العادي\",\"empty\":\"فارغ (أول مرة)\",\"loading\":\"جارٍ التحميل\",\"error\":\"خطأ\",\"readOnly\":\"حساب للقراءة فقط\",\"waiting\":\"في انتظار المصادقة\",\"compared\":\"مقارنة بالفاتورة الفعلية\",\"org\":\"اختيار المؤسسة\"},\"titles\":{\"newOrganisation\":\"إنشاء مؤسسة\",\"organisation\":\"ملف المؤسسة\",\"siteFile\":\"ملف الموقع\",\"newSite\":\"إنشاء موقع\",\"intervention\":\"التدخل\",\"explorer\":\"مستكشف البيانات\",\"expertRules\":\"الوضع المتقدم\",\"languages\":\"اللغات واتجاه الكتابة\",\"addReport\":\"إضافة رصيد مُرحَّل (REPORT)\",\"maintenances\":\"الصيانة\",\"alert\":\"تنبيه\",\"assistant\":\"المساعد\"},\"notif\":{\"critical\":{\"title\":\"إنذار حرج · Maison Korba\",\"text\":\"عطل عزل في العاكس. التذكرة غير مسندة.\",\"when\":\"منذ ساعتين و14 دقيقة\"},\"offline\":{\"title\":\"Villa Hammamet غير متصل\",\"text\":\"لا قياسات منذ 11:35. تدخل اليوم 14:00.\",\"when\":\"منذ 3 ساعات\"},\"bills\":{\"title\":\"5 فواتير للمصادقة\",\"text\":\"الفواتير التقديرية لشهر نوفمبر جاهزة.\",\"when\":\"اليوم، 06:00\"},\"mes\":{\"title\":\"تمت المصادقة على التشغيل\",\"text\":\"Atelier Menzel Temime، من طرف Med Trabelsi.\",\"when\":\"أمس، 11:15\"},\"support\":{\"title\":\"ردّ دعم STARK\",\"text\":\"تمت معالجة طلبكم SUP-2026-0185.\",\"when\":\"أمس، 17:30\"},\"trials\":{\"title\":\"فترات تجريبية للمتابعة\",\"text\":\"تنتهي الفترة التجريبية لـ4 مؤسسات خلال 5 أيام، منها Cap Bon Énergie غدًا.\",\"when\":\"اليوم، 08:00\"},\"source\":{\"title\":\"مصدر قياس معطّل\",\"text\":\"لم يستجب مصدر منذ 11:35 (Villa Hammamet).\",\"when\":\"منذ 3 ساعات\"},\"support2\":{\"title\":\"طلب دعم من المستوى 2\",\"text\":\"تم تصعيد طلب من طرف Cap Bon Énergie.\",\"when\":\"أمس، 17:30\"},\"clientBill\":{\"title\":\"تقديركم جاهز\",\"text\":\"فاتورة STEG التقديرية لنوفمبر–ديسمبر.\",\"when\":\"اليوم، 06:00\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/login.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "title": "تابع منشآتك الشمسية بكل وضوح",
        "sub": "الإنتاج والاستهلاك والإنذارات والتدخلات لكل مواقعك، في مكان واحد.",
        "short": "تابع منشآتك الشمسية"
    },
    "langGroup": "Langue / اللغة / Language",
    "title": "تسجيل الدخول",
    "lead": "ادخل إلى فضاء STARK الخاص بك.",
    "error": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    "suspended": "تم تعليق وصول مؤسستكم. تواصلوا مع STARK: support@exemple.tn · +216 71 000 000.",
    "email": "البريد الإلكتروني",
    "password": "كلمة المرور",
    "show": "إظهار",
    "hide": "إخفاء",
    "remember": "تذكّرني",
    "forgot": "نسيت كلمة المرور؟",
    "forgotToast": "تم إرسال رابط إعادة التعيين إن كان العنوان موجودًا.",
    "submit": "دخول",
    "note": "بعد تسجيل الدخول، يتم توجيهك إلى فضاء دورك. وصلتك دعوة؟ استعمل الرابط المرسل إلى بريدك الإلكتروني لتفعيل حسابك.",
    "welcome": "مرحبًا، {{name}}.",
    "demo": {
        "title": "حسابات تجريبية (بيانات وهمية)",
        "hint": "كلمة المرور المشتركة: {{pwd}}",
        "as": "الدخول بصفة {{role}}"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/logs.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "common": {
        "exportTitle": "تصدير",
        "excelHint": "جدول منسّق، ورقة لكل موقع",
        "csvHint": "بيانات خام، الفاصل « ; »",
        "allValue": "الكل",
        "resetFilters": "إعادة تعيين المرشحات",
        "emptyTitle": "لا توجد إدخالات لهذه المرشحات",
        "emptyHint": "وسّعوا الفترة أو أزيلوا أحد المرشحات.",
        "unknown": "غير معروف",
        "unknownLower": "غير معروف",
        "system": "النظام",
        "stark": "STARK",
        "noRole": "—",
        "periodLabel": "الفترة",
        "period": {
            "h24": "24 ساعة",
            "d7": "7 أيام",
            "d30": "30 يومًا",
            "d90": "90 يومًا",
            "y1": "12 شهرًا"
        },
        "last": {
            "d7": "آخر 7 أيام",
            "d30": "آخر 30 يومًا",
            "d90": "آخر 90 يومًا",
            "y1": "آخر 12 شهرًا"
        },
        "userLabel": "المستخدم",
        "roleLabel": "الدور",
        "resultLabel": "النتيجة",
        "orgLabel": "المؤسسة"
    },
    "access": {
        "subSa": "جميع محاولات الدخول إلى المنصة، لرصد عمليات الدخول غير المعتادة.",
        "subAdmin": "عمليات دخول مستخدمي مؤسستكم خلال الأيام الـ 90 الأخيرة.",
        "subExploitant": "عمليات دخول فريقكم (التقنيون والمُركِّبون) خلال الأيام الـ 90 الأخيرة.",
        "searchSa": "ابحثوا عن بريد إلكتروني أو عنوان IP…",
        "searchTeam": "البحث عن مستخدم",
        "kpi": {
            "ok": "عمليات دخول ناجحة · 24 ساعة",
            "okSub": "▲ 3 %",
            "failed": "حالات الفشل · 24 ساعة",
            "failedSub": "▲ 64 % : للمراقبة",
            "blocked": "الحسابات المحجوبة",
            "blockedSub": "فك الحجب تلقائيًا بعد 15 دقيقة",
            "refused": "رفض «مؤسسة موقوفة»"
        },
        "col": {
            "at": "التاريخ والوقت",
            "user": "المستخدم",
            "role": "الدور",
            "org": "المؤسسة",
            "result": "النتيجة",
            "ip": "عنوان IP",
            "device": "الجهاز",
            "location": "الموقع"
        },
        "result": {
            "success": "ناجحة",
            "failed": "فاشلة",
            "blocked": "محجوبة",
            "refused": "مرفوضة – موقوفة"
        },
        "repeated": "⚠ محاولات متكررة",
        "app": "التطبيق",
        "footerSa": "{{per}} في الصفحة · يُحفظ السجل 12 شهرًا",
        "footerTeam": "بعد 3 إخفاقات يُحجب الدخول لمدة 15 دقيقة. عناوين IP مخفية جزئيًا.",
        "csvName": "access-history"
    },
    "audit": {
        "subSa": "كل إجراء حسّاس في المنصة: من وماذا ومتى وعلى ماذا ولماذا.",
        "subAdmin": "جميع التعديلات التي تمت في مؤسستكم: من ومتى وماذا. لا يمكن تعديل السجل.",
        "searchSa": "ابحثوا عن كائن…",
        "searchAdmin": "البحث في السجل",
        "filter": {
            "org": "المؤسسة",
            "author": "المؤلف",
            "category": "الفئة",
            "action": "الإجراء",
            "user": "المستخدم",
            "type": "نوع الإجراء",
            "object": "الكائن"
        },
        "col": {
            "at": "التاريخ والوقت",
            "author": "المؤلف",
            "org": "المؤسسة",
            "category": "الفئة",
            "action": "الإجراء",
            "object": "الكائن",
            "reason": "السبب",
            "ip": "عنوان IP",
            "user": "المستخدم",
            "detail": "التفاصيل"
        },
        "cat": {
            "organisation": "المؤسسة",
            "source": "مصدر القياس",
            "user": "المستخدم",
            "data": "البيانات",
            "export": "تصدير",
            "other": "أخرى"
        },
        "act": {
            "extendTrial": "مدّد التجربة",
            "verifySource": "تحقّق من مصدر",
            "invited": "دعا",
            "lossDetected": "رصد فقدان قياسات",
            "suspended": "أوقف",
            "readOnly": "حوّل إلى القراءة فقط",
            "activated": "فعّل",
            "reactivated": "أعاد تفعيل",
            "export": "صدّر"
        },
        "type": {
            "modification": "تعديل",
            "affectation": "إسناد",
            "invitation": "دعوة",
            "validation": "مصادقة",
            "parametre": "إعداد",
            "statut": "حالة",
            "creation": "إنشاء",
            "automatique": "تلقائي",
            "export": "تصدير",
            "autre": "أخرى"
        },
        "obj": {
            "site": "موقع",
            "ticket": "تذكرة",
            "user": "مستخدم",
            "mes": "التشغيل الأولي",
            "ai": "ذكاء مؤسستي الاصطناعي",
            "organisation": "المؤسسة",
            "reports": "التقارير",
            "export": "تصدير"
        },
        "det": {
            "power": "القدرة :",
            "technician": "التقني :",
            "inviteSent": "دعوة مرسلة إلى {{email}} ({{role}})",
            "commissioned": "تم التحقق من التشغيل الأولي",
            "installers": "المُركِّبون :",
            "trialEnd": "التجربة المجانية: تنتهي في",
            "siteCreated": "تم إنشاء الموقع، 3 kWc، أحادي الطور",
            "monthlyReport": "تم إنشاء الحصيلة الشهرية لشهر نوفمبر",
            "enabled": "مفعَّل",
            "disabled": "معطَّل",
            "exported": "تصدير {{format}} لـ «{{entity}}»",
            "ticketLabel": "التذكرة {{id}}",
            "mesLabel": "التشغيل الأولي · {{site}}",
            "siteLabel": "موقع · {{site}}",
            "reportsLabel": "التقارير",
            "aiLabel": "ذكاء مؤسستي الاصطناعي",
            "orgLabel": "المؤسسة",
            "userLabel": "مستخدم",
            "techOther": "تقني",
            "extra1": "تمت المصادقة على الفاتورة {{id}}",
            "extra1Obj": "فاتورة تقديرية · {{site}}",
            "extra2": "تم تصدير التقرير الشهري",
            "extra3": "عتبة التنبيه: {{from}} ← {{to}}",
            "extra3Obj": "إعداد · التنبيهات"
        },
        "reasons": {
            "awaitingPo": "في انتظار طلب الشراء",
            "orgRequest": "طلب من المؤسسة",
            "trialEnded": "انتهاء التجربة دون تفعيل",
            "customerCall": "مكالمة من الحريف"
        },
        "detail": {
            "title": "تفاصيل الإجراء",
            "immutable": "السجل غير قابل للتعديل",
            "before": "قبل",
            "after": "بعد",
            "reason": "السبب",
            "source": "المصدر",
            "request": "الطلب",
            "ip": "عنوان IP",
            "web": "الواجهة الويب",
            "system": "معالجة تلقائية",
            "pick": "اختاروا سطرًا من السجل لعرض تفاصيله.",
            "extend": "قام <b>{{author}}</b> بتمديد تجربة <b>{{org}}</b> بمقدار 4 أيام.",
            "verify": "قام <b>{{author}}</b> بالتحقق من المصدر <b>{{obj}}</b>.",
            "invite": "دعا <b>{{author}}</b> المستخدم <b>{{obj}}</b> (تقني).",
            "loss": "رصد النظام فقدان قياسات في <b>{{obj}}</b>.",
            "suspend": "أوقف <b>{{author}}</b> المؤسسة <b>{{obj}}</b>.",
            "readonly": "حوّل <b>{{author}}</b> المؤسسة <b>{{obj}}</b> إلى القراءة فقط.",
            "generic": "<b>{{author}}</b> {{action}} <b>{{obj}}</b>.",
            "endTrial": "نهاية التجربة: {{date}}",
            "statusTrial": "الحالة: تجربة",
            "statusActive": "الحالة: نشط",
            "statusSuspended": "الحالة: موقوف",
            "statusReadOnly": "الحالة: قراءة فقط"
        },
        "footerSa": "يُسجَّل التصدير نفسه في السجل",
        "live": "جديد",
        "superAdminRole": "المشرف العام · STARK",
        "csvName": "audit-log"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/admin.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"head\":{\"p1\":\"P1\",\"w7\":\"W7\",\"p2\":\"P2\"},\"dash\":{\"greeting\":\"Hello {{name}},\",\"sub\":\"Here is the performance of your {{count}} installations today.\",\"kpi\":{\"prod\":\"Production today\",\"auto\":\"Self-consumption\",\"inj\":\"Grid injection\",\"steg\":\"STEG supplement\"},\"vsYesterday\":\"{{arrow}} {{pct}} % vs yesterday\",\"atTime\":\"at {{time}}\",\"autoRate\":\"Self-consumption rate {{pct}} %\",\"surplus\":\"surplus sent to the grid\",\"coverRate\":\"Coverage rate {{pct}} %\",\"evolution\":\"Energy trend\",\"periodsLabel\":\"Chart period\",\"periods\":{\"day\":\"Day\",\"week\":\"Week\",\"month\":\"Month\",\"year\":\"Year\",\"custom\":\"Custom\"},\"from\":\"From\",\"to\":\"To\",\"seriesProd\":\"Production\",\"seriesCons\":\"Consumption\",\"seriesAuto\":\"Self-consumption\",\"chartAria\":{\"day\":\"Daily curve per quarter hour up to 14:45, all sites\",\"week\":\"Curve of the last 7 days, all sites\",\"month\":\"Curve of the last 30 days, all sites\",\"year\":\"Curve of the last 12 months, all sites\",\"custom\":\"Curve of the chosen period, all sites\"},\"now\":\"now\",\"chartNote\":{\"day\":\"kWh per quarter hour · 7 sites · Villa Hammamet without measurement since 11:35 (not counted)\",\"days\":\"kWh per day · 7 sites · Villa Hammamet without measurement since 11:35 (not counted)\",\"months\":\"kWh per month · 7 sites · Villa Hammamet without measurement since 11:35 (not counted)\"},\"cover\":{\"title\":\"Consumption coverage\",\"center\":\"coverage\",\"aria\":\"{{solar}} % of consumption covered by solar, {{steg}} % by STEG\"},\"alerts\":{\"title\":\"Recent alerts\",\"seeAll\":\"See all →\",\"missing\":\"Missing data\",\"missingSub\":\"Villa Hammamet · since 11:35\",\"attention\":\"Warning\",\"critical\":\"Critical inverter alarm\",\"criticalSub\":\"Maison Korba · insulation fault\",\"criticalBadge\":\"Critical\",\"commissioning\":\"Commissioning in progress\",\"commissioningSub\":\"Kiosque Soliman · partial measurements\",\"info\":\"Info\"},\"sites\":{\"title\":\"My sites\",\"seeAll\":\"See all →\",\"ok\":\"In service\",\"fault\":\"Faulty\",\"detail\":\"{{kwc}} kWc · {{kwh}} kWh\"},\"quality\":{\"title\":\"Data quality\",\"of30\":\"of measurements received over 30 days\",\"detail\":\"1 site with missing data · 1 site with estimated values\"},\"assistant\":{\"title\":\"AI assistant\",\"sub\":\"Ask questions about your sites, tickets or estimated bills.\",\"cta\":\"▸ Chat now\",\"footer\":\"✦ AI-generated · To be checked before any decision\"}},\"users\":{\"invite\":\"+ Invite a user\",\"searchLabel\":\"Search for a user\",\"searchPlaceholder\":\"Search for a name or an e-mail…\",\"filtersLabel\":\"Filter by role\",\"chips\":{\"all\":\"All\",\"exploitant\":\"Operators\",\"installateur\":\"Installers\",\"technicien\":\"Technicians\",\"client\":\"Clients\",\"invited\":\"Invitations\"},\"col\":{\"user\":\"User\",\"role\":\"Role\",\"attached\":\"Attached to\",\"state\":\"Status\",\"lastLogin\":\"Last login\",\"actions\":\"Actions\"},\"status\":{\"active\":\"Active\",\"invited\":\"Invitation pending\",\"disabled\":\"Disabled\"},\"justNow\":\"just now\",\"never\":\"never\",\"act\":{\"disable\":\"Disable\",\"enable\":\"Reactivate\",\"resend\":\"Resend\",\"remove\":\"Remove\",\"none\":\"—\",\"for\":\"{{action}}: {{name}}\"},\"toast\":{\"invited\":\"Invitation sent to {{email}}.\",\"invitedExisting\":\"Invitation sent to {{email}}: this technician keeps their existing account.\",\"resent\":\"Invitation resent to {{email}}.\",\"disabled\":\"Access of {{name}} disabled.\",\"enabled\":\"Access of {{name}} reactivated.\",\"removed\":\"{{name}} has been removed from your company.\"},\"confirm\":{\"disableTitle\":\"Disable {{name}}?\",\"disableBody\":\"{{name}} will no longer be able to sign in. You can reactivate access at any time.\",\"removeTitle\":\"Remove {{name}}?\",\"removeBody\":\"{{name}} will be removed from your company. Their history stays in the audit log.\"},\"drawer\":{\"title\":\"Invite a user\",\"email\":\"E-mail address\",\"knownElsewhere\":\"This technician already works for another company. They will receive an invitation to join Cap Bon Énergie, without creating a new account.\",\"firstName\":\"First name\",\"lastName\":\"Last name\",\"role\":\"Role\",\"attached\":\"Attached to\",\"cancel\":\"Cancel\",\"send\":\"Send the invitation\",\"alreadyMember\":\"This address already belongs to a user of your company.\",\"attachedRequired\":\"Choose who this user is attached to\",\"adminSelf\":\"Sana Ferchichi (Client admin)\"},\"roleNames\":{\"exploitant\":\"Operator\",\"installateur\":\"Installer\",\"technicien\":\"Technician\",\"client\":\"Client\",\"admin\":\"Client admin\"},\"attachedOption\":\"{{name}} ({{role}})\",\"audit\":{\"invite\":\"Invitation sent to {{email}} ({{role}})\",\"disable\":\"Access disabled\",\"enable\":\"Access reactivated\",\"remove\":\"User removed\",\"resend\":\"Invitation resent to {{email}}\",\"objUser\":\"User\"}},\"ai\":{\"sub\":\"Configure the AI assistant for your company. Some rules are set by STARK and cannot be changed.\",\"stats\":{\"questions\":\"Questions this month\",\"questionsSub\":\"by {{count}} users\",\"handed\":\"Handed over to a human\",\"handedSub\":\"{{pct}} % of conversations\",\"refused\":\"Clients who declined AI\",\"refusedSub\":\"out of {{count}} clients\"},\"access\":{\"title\":\"Access to the assistant\",\"enabled\":\"Assistant enabled\",\"enabledSub\":\"For the whole organisation\",\"admin\":\"Client admin\",\"adminSub\":\"You\",\"exploitant\":\"Operators\",\"exploitantSub\":\"Med Trabelsi, Ines Gharsalli\",\"technicien\":\"Technicians\",\"technicienSub\":\"In the mobile app\",\"installateur\":\"Installers\",\"installateurSub\":\"Anis Bouzid\",\"client\":\"End clients\",\"clientSub\":\"Each client can decline AI in their account\",\"disabledHint\":\"Enable the assistant to set access by role.\"},\"fixed\":{\"title\":\"Fixed rules\",\"imposed\":\"Imposed by STARK\",\"generated\":\"Mention « AI-generated » on every answer\",\"verify\":\"Reminder « To be checked before any decision »\",\"human\":\"Button « Talk to a human » always visible\",\"noAction\":\"No technical action by the AI\",\"noActionSub\":\"It does not create, modify or close anything\"},\"reads\":{\"title\":\"What the AI can read\",\"only\":\"Only the data of Cap Bon Énergie\",\"i1\":\"Measurements and summaries of your 7 sites\",\"i2\":\"Tickets, interventions and planning\",\"i3\":\"Estimated bills\",\"i4\":\"Never the data of another company\",\"recent\":\"See recent conversations\"},\"lang\":{\"title\":\"Language of the answers\",\"group\":\"Language of the AI answers\",\"hint\":\"By default, the AI answers in the user’s language.\"},\"toast\":{\"on\":\"« {{label}} » enabled.\",\"off\":\"« {{label}} » disabled.\",\"lang\":\"Answer language: {{lang}}.\"},\"audit\":{\"object\":\"AI of my organisation\",\"toggle\":\"{{label}}: {{from}} → {{to}}\",\"on\":\"enabled\",\"off\":\"disabled\",\"lang\":\"Answer language: {{lang}}\"},\"drawer\":{\"title\":\"Recent conversations\",\"sub\":\"Questions asked to the assistant by your users.\",\"handed\":\"Handed over to a human\",\"by\":\"{{name}} · {{when}}\",\"empty\":\"No recent conversation.\",\"conv\":{\"c1q\":\"What is the production of Résidence Nabeul Centre today?\",\"c1a\":\"Résidence Nabeul Centre produced 58.2 kWh at 14:47, 6 % more than yesterday.\",\"c2q\":\"Why has Villa Hammamet stopped sending measurements?\",\"c2a\":\"No measurement has been received since 11:35. An intervention is planned today at 14:00.\",\"c3q\":\"Can you close the Maison Korba ticket?\",\"c3a\":\"I cannot perform any technical action. A human from the STARK team will answer you.\",\"c4q\":\"What is my estimated STEG bill for November?\",\"c4a\":\"Your estimated November bill is ready in « Bills to validate ».\"}}},\"org\":{\"trialBadge\":\"Free trial\",\"activeBadge\":\"Active account\",\"readOnlyBadge\":\"Read-only\",\"suspendedBadge\":\"Suspended account\",\"daysLeft_one\":\"day left\",\"daysLeft_other\":\"days left\",\"daysLeft_zero\":\"day left\",\"elapsed\":\"{{done}} days elapsed out of {{total}}\",\"heroTrialDay\":\"Your trial ends tomorrow, on {{date}}\",\"heroTrialToday\":\"Your trial ends today, on {{date}}\",\"heroTrialDays\":\"Your trial ends in {{count}} days, on {{date}}\",\"heroTrialBody\":\"To keep creating and editing, ask STARK to activate your account. Activation is done by the STARK team; no payment is made on the platform.\",\"heroReadOnly\":\"Your account is read-only\",\"heroReadOnlyBody\":\"Your 15-day trial is over. You can view and export your data but can no longer change anything. Only STARK can change this status: write to the STARK team to request activation.\",\"heroActive\":\"Your account is active\",\"heroActiveBody\":\"All features are available. Only the STARK team can change the status of your organisation.\",\"heroSuspended\":\"Your company’s access is suspended\",\"heroSuspendedBody\":\"Contact STARK to find out the reason and reactivate your access. Only the STARK team can change this status.\",\"how\":{\"title\":\"How do I activate my account?\",\"s1\":\"Contact the STARK team by e-mail or phone.\",\"s2\":\"STARK tells you the terms and confirms your activation.\",\"s3\":\"Your status changes to « Active »: all features remain available.\",\"write\":\"Write to STARK\",\"phone\":\"+216 71 000 000\",\"hours\":\"support@stark.tn · Monday to Friday, 8:30 – 17:30\",\"toConfirm\":\"(contact details to be confirmed)\",\"active\":\"Your account is already active: nothing to do. For any question, contact the STARK team.\"},\"after\":{\"title\":\"What if the trial ends?\",\"pre\":\"Your account switches to\",\"bold\":\"read-only\",\"post\":\": your sites, measurements and histories stay visible, but the create, edit and delete buttons are disabled.\",\"example\":\"Example:\",\"addSite\":\"+ Add a site\"},\"company\":{\"title\":\"My company\",\"legal\":\"Company name\",\"legalValue\":\"Cap Bon Énergie SARL · B2B\",\"taxId\":\"Tax ID\",\"address\":\"Address\",\"addressValue\":\"Rue Habib Bourguiba, Nabeul\",\"trial\":\"Trial\",\"trialValue\":\"from {{from}} to {{to}}\",\"usage\":\"Usage\",\"usageValue\":\"{{sites}} sites · {{users}} users\",\"status\":\"Status\"}},\"lang\":{\"title\":\"Languages and writing direction\",\"intro\":\"Three languages: French (default), العربية (right to left) and English. Each user chooses their language; the whole screen switches without reloading the page.\",\"switcher\":\"Language selector ·\",\"desktopBar\":\"Top bar (desktop)\",\"listLabel\":\"Language\",\"arabicRtl\":\"Arabic · RTL\",\"english\":\"English\",\"mobileLogin\":\"Login page and mobile\",\"ownLanguage\":\"Each language is written in its own language so that the user recognises it. The choice is saved in « My account ». On the first visit, the browser language is suggested.\",\"previewLabel\":\"Arabic preview (right to left)\",\"rulesTitle\":\"Rules for the front-end team\",\"rules\":{\"r1\":{\"t\":\"No hard-coded text\",\"d\":\"All labels come from translation files (fr, ar, en) by key, including error messages, toasts and e-mails.\"},\"r2\":{\"t\":\"Reading direction\",\"d\":\"In Arabic, the page switches to dir=\\\"rtl\\\": menu on the right, columns and buttons reversed. Use logical properties (margin-inline, inset-inline-end).\"},\"r3\":{\"t\":\"Icons\",\"d\":\"Arrows, chevrons and « Previous / next period » are mirrored in RTL. The logo, status icons and charts are not.\"},\"r4\":{\"t\":\"Charts\",\"d\":\"The time axis stays left to right in every language; only titles, legends and tooltips are translated.\"},\"r5\":{\"t\":\"Numbers and units\",\"d\":\"Digits 0-9 in all three languages. Format 1 234,5 kWh in French and Arabic, 1,234.5 kWh in English. Values with a unit stay isolated in LTR.\"},\"r6\":{\"t\":\"Dates and times\",\"d\":\"DD/MM/YYYY format in French and Arabic, Africa/Tunis time zone. Day and month names translated.\"},\"r7\":{\"t\":\"Fonts\",\"d\":\"Inter for French and English, Noto Sans Arabic for Arabic. Allow for texts 30 % longer (English/Arabic) without cutting the buttons.\"},\"r8\":{\"t\":\"AI assistant\",\"d\":\"The assistant answers in the chosen language. The « AI-generated » and « To be checked before any decision » badges are translated.\"}},\"preview\":{\"nav\":\"القائمة\",\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"org\":\"مؤسستي\",\"hello\":\"مرحبًا سناء،\",\"langName\":\"العربية ▾\",\"prod\":\"الإنتاج\",\"self\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة الستاغ\",\"chartTitle\":\"الإنتاج والاستهلاك · 7 أيام\",\"chartLink\":\"‹ الطاقة\"},\"pick\":\"Language chosen: {{lang}}\"},\"expert\":{\"title\":\"Expert mode\",\"intro\":\"A switch in the top bar, like the OVHcloud beta. Simple mode remains the default; the choice is kept for each user. Expert mode only adds elements, it removes none.\",\"s1\":\"1 · « Expert mode » switch\",\"off\":\"Disabled (default)\",\"on\":\"Enabled\",\"onLabel\":\"Expert mode enabled\",\"phone\":\"Phone: in the avatar menu\",\"feedbackLink\":\"Give my feedback on the beta\",\"violetLine\":\"In expert mode, a thin purple line under the header reminds you of the mode, with the feedback link. The end Client never sees the switch.\",\"s2\":\"2 · First activation\",\"dlgBody1\":\"Expert mode adds the Data explorer and technical details on the energy pages: raw values, voltage and current per phase, time of the last measurement.\",\"dlgBody2\":\"Nothing changes in your data or settings, and you can return to simple mode at any time.\",\"stay\":\"Stay in simple mode\",\"enable\":\"Enable expert mode\",\"s3\":\"3 · Beta feedback\",\"fbTitle\":\"Your feedback on expert mode\",\"fbLabel\":\"What helps you or bothers you?\",\"fbSample\":\"Being able to compare two phases on the same curve is very useful.\",\"fbCancel\":\"Cancel\",\"fbSend\":\"Send\",\"fbThanks\":\"✓ Thank you for your feedback\",\"fbEmpty\":\"Write a few words before sending.\",\"s4\":\"4 · Additions on the energy pages\",\"techDetails\":\"Technical details\",\"openExplorer\":\"∿ Open in the explorer\",\"lastMeasure\":\"Last measurement: 07/12/2026 11:35 · Villa Hammamet\",\"pProduced\":\"Power produced\",\"pConsumed\":\"Power consumed\",\"thPhase\":\"Phase\",\"thVoltage\":\"Voltage\",\"thCurrent\":\"Current\",\"thActive\":\"Active power\",\"thPf\":\"Power factor\",\"phase\":\"Phase {{n}}\",\"s5\":\"5 · New menu entry\",\"menuOrg\":\"My organisation\",\"menuExplorer\":\"Data explorer\",\"menuNote\":\"Visible only in expert mode, for Super Admin, Client admin, Operator, Installer and Technician.\",\"rulesTitle\":\"Explorer rules\",\"rules\":{\"r1\":{\"t\":\"The browser never reads the database\",\"d\":\"No InfluxDB client or Flux query in the application: everything goes through the backend energy service, read-only.\"},\"r2\":{\"t\":\"Business names only\",\"d\":\"The screen shows power, energy, voltage, current… never the technical names of measurements or fields.\"},\"r3\":{\"t\":\"No free query box\",\"d\":\"The user chooses from lists limited to their scope: a company never reads another company’s data.\"},\"r4\":{\"t\":\"6 curves, 2 units\",\"d\":\"Beyond that, the checkboxes are disabled with an explanation. Two Y axes at most (for example kW and V).\"},\"r5\":{\"t\":\"Gaps stay visible\",\"d\":\"A missing measurement is never replaced by zero: hatched area and « Missing data » badge beyond 5 %.\"},\"r6\":{\"t\":\"Shareable link\",\"d\":\"All choices are in the address: « Copy the link » reopens exactly the same view.\"},\"r7\":{\"t\":\"Read-only\",\"d\":\"« Export CSV » remains possible; « Save the view » is disabled with « Read-only account ».\"},\"r8\":{\"t\":\"Back to simple mode\",\"d\":\"From the explorer, the user returns to their dashboard; no data or setting changes.\"}}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/bills.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"Estimated bills to validate\",\"tag\":\"P2\",\"sub\":{\"admin\":\"Estimates for your customers. Check the details, then validate or reject.\",\"exploitant\":\"Estimates for the sites in your perimeter. You can also enter a REPORT for a customer.\",\"superAdmin\":\"Estimates for every organisation on the platform.\"},\"filter\":{\"label\":\"Filter the estimates\",\"all\":\"All\",\"todo\":\"To validate\",\"missing\":\"Missing data\",\"done\":\"Validated\"},\"table\":{\"caption\":\"Estimated bills to validate\",\"client\":\"Customer\",\"site\":\"Site\",\"org\":\"Organisation\",\"period\":\"Period\",\"amount\":\"Amount incl. tax\",\"status\":\"Status\",\"complete\":\"Complete data\",\"at\":\"Calculated on\",\"open\":\"Open the estimate of {{client}}, {{period}}\",\"emptyTitle\":\"No estimate for this filter\",\"emptyHint\":\"Try “All” to see the whole list again.\"},\"incomplete\":\"Incomplete amount\",\"status\":{\"provisional\":\"◷ Provisional calculation\",\"validated\":\"✓ Estimate validated\",\"compared\":\"⚖ Compared with the real bill\"},\"yes\":\"✓ Yes\",\"no\":\"⚠ No\",\"footnote\":\"Amounts calculated with the example grid EX-2026.1 (fictitious tariffs). An estimate with missing measurements has no amount and cannot be validated.\",\"drawer\":{\"aria\":\"Estimate details\",\"readOnly\":\"Read-only\",\"missingBadge\":\"⚠ Missing data\",\"estimation\":\"ESTIMATE\",\"taxIncl\":\"All taxes included\",\"missingSub\":\"Measurements are missing: no amount is calculated with zeros.\",\"rejection\":\"Rejected by {{by}} on {{date}}: “{{reason}}”\",\"rejectionYou\":\"Rejected by you, just now: “{{reason}}”\",\"real\":\"Real bill entered by the customer:\",\"kpi\":{\"import\":\"Imported energy\",\"importSub\":\"Bought from the grid\",\"inject\":\"Injected energy\",\"injectSub\":\"Sent to the grid\",\"partial\":\"Partial: {{cov}}\",\"credit\":\"Available credit\",\"creditSub\":\"REPORT {{rep}} + injection\",\"net\":\"Net billable\",\"netSub\":\"max(import − credit, 0)\",\"notComputed\":\"Not calculated\",\"missingSub\":\"⚠ Missing data\"},\"detail\":\"Calculation details\",\"detailSub\":\"· grid {{grid}} (fictitious example) · in force since {{since}}\",\"line\":{\"import\":\"Imported energy\",\"report\":\"Validated REPORT\",\"inject\":\"Injected energy\",\"net\":\"Net billable energy\",\"netRule\":\"max(imported − credit, 0)\",\"tranche\":\"Band {{n}} · from {{from}} to {{to}} kWh\",\"trancheLast\":\"Band {{n}} · above {{from}} kWh\",\"trancheCalc\":\"{{kwh}} × {{price}} / kWh\",\"fixed\":\"Fixed fee (example)\",\"meter\":\"Meter rental (example)\",\"tax\":\"Local tax (example) · {{rate}} / kWh\",\"subtotal\":\"Subtotal excluding tax\",\"vat\":\"VAT (example) {{rate}} %\",\"total\":\"Estimated total incl. tax\",\"transfer\":\"REPORT to carry over\",\"transferRule\":\"max(credit − imported, 0) · carried over to the next period\"},\"notComputedTitle\":\"The details are not calculated: measurements are missing for this period.\",\"gap\":\"No measurement from {{from}} to {{to}}\",\"cov\":\"{{measured}} days measured out of {{total}}\",\"reject\":\"⊘ Reject\",\"validate\":\"✓ Validate the estimate\",\"cannotValidate\":\"Validation impossible: measurements are missing for this period.\",\"rejectLabel\":\"Reason for rejection (required)\",\"rejectError\":\"Write the reason for the rejection.\",\"cancel\":\"Cancel\",\"confirmReject\":\"Confirm the rejection\",\"validatedBy\":\"✓ Validated by {{by}}\",\"by\":\"{{name}} on {{date}}\",\"byYou\":\"you, just now\"},\"rep\":{\"title\":\"REPORT history\",\"addForClient\":\"+ Enter a REPORT for the customer\",\"bill\":\"Bill from {{from}} to {{to}}\",\"version\":\"Version {{n}}\",\"none\":\"No REPORT\",\"empty\":\"No REPORT recorded for this site.\",\"st\":{\"pending\":\"◷ Awaiting validation\",\"validated\":\"✓ Validated\",\"rejected\":\"✕ Refused\",\"todo\":\"◷ To enter\"},\"by\":{\"client\":\"Entered by {{name}} on {{date}}\",\"clientProof\":\"Entered by {{name}} on {{date}} · proof attached\",\"exploitant\":\"Entered by operator {{name}} on {{date}} · “{{note}}”\",\"replaces\":\"Version {{v}} ({{kwh}}) replaced on {{date}} · kept in the history\",\"pending\":\"Correction sent by {{name}} on {{date}} · version {{v}} ({{kwh}}) stays in use meanwhile\",\"pendingFirst\":\"Sent by {{name}} on {{date}} · not yet counted in the credit\",\"justNow\":\"Validated just now · replaces version {{v}} ({{kwh}})\",\"justNowFirst\":\"Validated just now\",\"rejected\":\"Refused by {{by}} on {{date}}: “{{reason}}”\",\"todoHint\":\"The Nov.–Dec. credit only counts the injection.\"},\"validate\":\"✓ Validate this REPORT\",\"refuse\":\"Refuse…\",\"refuseHint\":\"A refusal requires a reason, which is sent to the customer.\",\"refuseLabel\":\"Reason for refusal (required)\",\"refuseError\":\"Write the reason for the refusal.\",\"refuseCancel\":\"Cancel\",\"refuseConfirm\":\"Confirm the refusal\"},\"addModal\":{\"title\":\"Enter a REPORT for the customer\",\"hint\":\"This REPORT is validated immediately and counted in the credit of the next period. The customer sees it was entered by the operator, with your reason.\",\"kwh\":\"REPORT value (kWh)\",\"start\":\"Start of the period\",\"end\":\"End of the period\",\"note\":\"Reason for the entry (required)\",\"noteHint\":\"Example: customer without internet access, bill read over the phone.\"},\"toast\":{\"validated\":\"Estimate validated · {{client}}, {{period}}\",\"rejected\":\"Estimate rejected · {{client}}, {{period}}\",\"reportValidated\":\"REPORT validated · {{client}}, {{kwh}}\",\"reportRefused\":\"REPORT refused · {{client}}, {{kwh}}. The reason is sent to the customer.\",\"reportAdded\":\"REPORT saved for {{client}} · {{kwh}}\"},\"form\":{\"required\":\"This field is required\",\"requiredDot\":\"This field is required.\",\"number\":\"Enter a valid number.\",\"positive\":\"The value must be greater than 0.\",\"date\":\"Enter a valid date (dd/mm/yyyy).\",\"datePlaceholder\":\"dd/mm/yyyy\",\"order\":\"The end must be after the start.\",\"fileSize\":\"This file is larger than 50 MB.\",\"fileType\":\"Accepted formats: photo, PDF or video.\",\"fileTypeReport\":\"Accepted formats: photo or PDF.\"},\"client\":{\"siteTag\":\"{{site}} · P2\",\"title\":\"My STEG bill\",\"lead\":\"What your next bill should cost.\",\"estimation\":\"ESTIMATE\",\"amountLabel\":\"Estimated amount · {{period}}\",\"amountMissingSub\":\"Measurements are missing: we do not calculate an amount with zeros.\",\"current\":\"Current period · calculated on {{date}}\",\"simulation\":\"This bill is a simulation; it does not replace your official STEG bill.\",\"periodNav\":\"Billing period\",\"prev\":\"Previous period\",\"next\":\"Next period\",\"kpi\":{\"net\":\"Net billable energy\",\"netSub\":\"What is left to pay\"},\"detail\":\"Calculation details\",\"detailGrid\":\"Grid {{grid}} · in force since {{since}}\",\"detailDisclaimer\":\"Fictitious example tariffs, not the official STEG tariffs.\",\"trancheCalc\":\"{{kwh}} × {{price}}\",\"taxLabel\":\"Local tax (example)\",\"taxSub\":\"{{rate}} per billable kWh\",\"transferRule\":\"max(credit − imported, 0) · next period\",\"myReport\":\"My REPORT\",\"add\":\"+ Add\",\"reportHelp\":\"The REPORT is the energy STEG owes you, written on your bill. Add it so that it counts in your credit.\",\"rv\":{\"version\":\"Version {{n}}\",\"validated\":\"✓ Validated\",\"pending\":\"◷ Awaiting validation\",\"rejected\":\"✕ Refused\",\"byExploitant\":\"⚙ Entered by the operator\",\"usedForCalc\":\"✓ Validated · used for the calculation\",\"replaced\":\"⟲ Replaced by version {{n}}\",\"invoice\":\"No. {{no}} · issued on {{date}}\",\"proof\":\"proof: {{file}}\",\"enteredBy\":\"Entered by {{name}} on {{date}}\",\"enteredOn\":\"Entered on {{date}}\",\"keptHistory\":\"Entered on {{date}} · kept in the history\",\"willBeReplaced\":\"Entered on {{date}} · will be replaced if version {{n}} is validated\",\"sentToday\":\"Correction sent today at {{time}}\",\"sentOn\":\"Correction sent on {{date}} at {{time}}\",\"notCounted\":\"Not counted yet: your credit uses version {{v}} ({{kwh}}) until it is validated.\",\"notCountedFirst\":\"Not counted in your credit yet: it will be once validated.\",\"reason\":\"Reason: “{{reason}}”\",\"rejectedBy\":\"Refused by {{by}} on {{date}}\",\"correct\":\"Correct\"},\"helpAria\":\"Help\",\"help\":{\"title\":\"A question about this estimate?\",\"assistant\":\"Ask the assistant\",\"ai\":\"The assistant’s answers are AI-generated and must be checked before any decision.\"},\"human\":\"Talk to a human\",\"assistant\":\"Assistant\",\"real\":{\"title\":\"My real bill\",\"lead\":\"Enter the amount of your STEG bill to compare it with the estimate.\",\"compareTitle\":\"Estimate and real bill\",\"estimation\":\"Estimate\",\"invoice\":\"Real bill\",\"gap\":\"Difference (real − estimate):\",\"proof\":\"Proof: {{file}}\",\"balance\":\"Gain / loss summary\",\"reference\":\"Reference amount (STEG bill)\",\"loss\":\"↗ Loss: you paid {{amount}} more than the estimate\",\"gain\":\"↘ Gain: you paid {{amount}} less than the estimate\",\"even\":\"= No difference: the real bill matches the estimate\",\"remaining\":\"REPORT remaining\",\"remainingHint\":\"Carried over to the next period, on top of this summary.\",\"amount\":\"Bill amount incl. tax\",\"start\":\"Start\",\"end\":\"End\",\"file\":\"+ Photo, PDF or video\",\"fileMax\":\"50 MB maximum\",\"save\":\"Save and compare\",\"saved\":\"Real bill saved: the estimate is compared.\",\"cannotCompare\":\"Comparison impossible: measurements are missing for this period.\"},\"readOnlyBody\":\"The free trial is over. You can view and export your estimates, but no longer add or change anything.\",\"readOnlyLink\":\"Contact support\",\"readOnlyInput\":\"Read-only account: entry is disabled.\",\"toast\":{\"title\":\"REPORT saved\",\"body\":\"Awaiting validation by your operator.\"},\"loadingLabel\":\"Loading your estimate\",\"loadingText\":\"Calculating your estimate…\",\"errorTitle\":\"Your estimate cannot be displayed\",\"errorBody\":\"The service is not responding at the moment. Your data is not lost.\",\"retry\":\"Try again\",\"errorCode\":\"Error code: {{code}} · give it to support if needed\",\"first\":{\"title\":\"Your first estimate is coming soon\",\"body\":\"Your installation has been in service since {{date}}. We need a few days of measurements to calculate a reliable estimate.\",\"period\":\"First billing period\",\"measured\":\"{{measured}} days measured out of {{total}}\",\"simulation\":\"This bill is a simulation; it will not replace your official STEG bill.\",\"noReport\":\"You have not entered a REPORT yet.\",\"whereTitle\":\"Where to find it?\",\"whereBody1\":\"On your latest STEG bill, look for the line\",\"whereReport\":\"“REPORT”\",\"whereBody2\":\": it is the energy STEG owes you. Copy its value in kWh.\",\"example\":\"Example bill\",\"addFirst\":\"+ Add my first REPORT\",\"later\":\"No bill at hand? You can add it later.\",\"realLater\":\"You will be able to compare it with the estimate once the first period is over, after {{date}}.\"}},\"report\":{\"title\":\"Add a REPORT\",\"lead\":\"Copy the REPORT value written on your STEG bill.\",\"kwh\":\"REPORT value (kWh)\",\"start\":\"Start of the period\",\"end\":\"End of the period\",\"recommended\":\"RECOMMENDED\",\"invoiceNo\":\"Bill number\",\"issuedAt\":\"Issue date\",\"proof\":\"Proof (photo or PDF)\",\"remove\":\"Remove\",\"addProof\":\"+ Add a proof\",\"hint\":\"The REPORT will be counted in your credit once validated. A correction creates a new version; the old one stays visible.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/common.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "app": {
        "name": "STARK Renewable Energy",
        "tagline": "RENEWABLE ENERGY"
    },
    "roles": {
        "superAdmin": "Super Admin",
        "admin": "Client admin",
        "exploitant": "Operator",
        "installateur": "Installer",
        "technicien": "Technician",
        "client": "End customer",
        "platform": "Platform"
    },
    "nav": {
        "super-admin": {
            "dashboard": "Dashboard",
            "energy": "Energy",
            "organisations": "Organisations",
            "sources": "Measurement sources",
            "bills": "Estimated bills",
            "referentials": "Reference data",
            "support": "Level 2 support",
            "ai": "AI and subcontractors",
            "access": "Access history",
            "audit": "Audit log"
        },
        "admin": {
            "dashboard": "Dashboard",
            "energy": "Energy",
            "sites": "Sites",
            "users": "Users",
            "tickets": "Tickets and alarms",
            "interventions": "Interventions",
            "planning": "Commissioning / maintenance schedule",
            "bills": "Bills to validate",
            "reports": "Reports",
            "support": "Support",
            "ai": "My organisation’s AI",
            "access": "Access history",
            "audit": "Audit log",
            "organisation": "My organisation",
            "explorer": "Data explorer"
        },
        "exploitant": {
            "dashboard": "Dashboard",
            "energy": "Energy",
            "sites": "Sites",
            "team": "My team",
            "tickets": "Tickets and alarms",
            "interventions": "Interventions",
            "planning": "Commissioning / maintenance schedule",
            "mesValidation": "Commissioning validation",
            "bills": "Bills to validate",
            "dataControl": "Data control",
            "reports": "Reports",
            "access": "Access history",
            "support": "Support"
        },
        "installateur": {
            "dashboard": "Dashboard",
            "clients": "My customers",
            "sites": "Sites",
            "commissioning": "Commissioning",
            "tickets": "Tickets",
            "planning": "Schedule",
            "energy": "Energy",
            "reports": "Reports",
            "support": "Support"
        },
        "technicien": {
            "today": "Today",
            "alarms": "Alarms",
            "planning": "Schedule",
            "sites": "Sites",
            "more": "More"
        },
        "client": {
            "home": "Home",
            "energy": "Energy",
            "bill": "Bill",
            "requests": "Requests",
            "account": "Account"
        },
        "mainMenu": "Main menu",
        "navigation": "Navigation",
        "skip": "Skip to content",
        "expert": {}
    },
    "header": {
        "live": "Live",
        "expertMode": "Expert mode",
        "beta": "BETA",
        "expertEnable": "Enable expert mode",
        "expertDisable": "Expert mode on. Back to simple mode",
        "expertOnToast": "Expert mode on: the data explorer is available.",
        "expertOffToast": "Back to simple mode.",
        "language": "Language: {{lang}}. Change language",
        "languageMenu": "Choose language",
        "languageSaved": "Language saved: {{lang}}",
        "languageRules": "Language and writing-direction rules",
        "notifications": "Notifications",
        "notificationsUnread_one": "Notifications, {{count}} unread",
        "notificationsUnread_other": "Notifications, {{count}} unread",
        "notificationsNone": "Notifications, none unread",
        "markAllRead": "Mark all as read",
        "all": "All",
        "unread": "Unread ({{count}})",
        "seeAllAlerts": "See all alerts",
        "notificationSettings": "Notification settings",
        "noNotifications": "No notifications for now.",
        "noUnread": "You’re all caught up.",
        "account": "Account menu for {{name}}",
        "signOut": "Sign out",
        "signedOut": "You have been signed out.",
        "demoStates": "Page states (demo)",
        "resetData": "Reset sample data",
        "resetDone": "Sample data reset.",
        "allOrgs": "All organisations",
        "org": "Organisation",
        "orgPicker": "Change organisation: {{org}}",
        "trial_one": "Free trial: {{count}} day left",
        "trial_other": "Free trial: {{count}} days left",
        "readOnlyBadge": "Read-only account",
        "dateAria": "Today’s date",
        "openMenu": "Open menu",
        "assistant": "STARK assistant"
    },
    "banner": {
        "lastDayTitle": "Last day of the trial.",
        "lastDayBody": "Without activation, your account becomes read-only tomorrow.",
        "daysTitle": "Free trial.",
        "daysBody_one": "{{count}} day left before the account becomes read-only.",
        "daysBody_other": "{{count}} days left before the account becomes read-only.",
        "readOnlyTitle": "Read-only account.",
        "readOnlyBody": "You can view and export your data but can no longer change anything. Only STARK can change this status; contact support.",
        "contact": "Contact STARK ›"
    },
    "readOnly": "Read-only account",
    "actions": {
        "export": "Export",
        "cancel": "Cancel",
        "save": "Save",
        "confirm": "Confirm",
        "close": "Close",
        "search": "Search",
        "retry": "Try again",
        "back": "Back",
        "next": "Next",
        "previous": "Previous",
        "apply": "Apply",
        "reset": "Reset",
        "moreActions": "Actions for {{name}}",
        "open": "Open",
        "all": "All",
        "yes": "Yes",
        "no": "No",
        "done": "Done.",
        "saved": "Changes saved.",
        "loading": "Loading…"
    },
    "export": {
        "csv": "CSV",
        "excel": "Excel (.xlsx)",
        "pdf": "PDF",
        "csvHint": "Raw data, « ; » separator",
        "excelHint": "Formatted spreadsheet",
        "pdfHint": "Document ready to share",
        "note": "The export follows your filters and perimeter. A missing measurement stays an empty cell, never 0. The export is recorded in the audit log.",
        "csvDone": "CSV export downloaded: {{file}}",
        "serverPrepared": "{{format}} export prepared by the server: you will get the file as soon as it is ready."
    },
    "table": {
        "rows": "{{from}}–{{to}} of {{total}}",
        "sortBy": "Sort by {{col}}",
        "prevPage": "Previous page",
        "nextPage": "Next page",
        "page": "Page {{n}}",
        "empty": "No result for this filter",
        "emptyHint": "Try “All” to see the whole list again.",
        "search": "Search",
        "missing": "Missing data"
    },
    "form": {
        "required": "This field is required",
        "email": "Enter a valid e-mail address",
        "minLength": "At least {{count}} characters",
        "number": "Enter a valid number",
        "positive": "The value must be greater than 0",
        "phone": "Enter a valid phone number",
        "reason": "A reason is required",
        "errorsSummary_one": "{{count}} field to fix",
        "errorsSummary_other": "{{count}} fields to fix"
    },
    "ai": {
        "generated": "Generated by AI",
        "verify": "To be checked before any decision",
        "human": "Talk to a human",
        "humanDone": "Your request was passed to the STARK team. A human will reply.",
        "noAction": "The assistant takes no technical action on your behalf."
    },
    "pwa": {
        "title": "Install the app",
        "body": "Add STARK to your home screen to open it like an app.",
        "install": "Install the app",
        "later": "Later",
        "ios": "On iPhone: tap Share, then “Add to Home Screen”.",
        "installed": "App installed."
    },
    "offline": {
        "title": "You are offline",
        "body": "Pages you already opened stay available. Personal data is never kept offline: reconnect to see it.",
        "retry": "Try again",
        "login": "Go to sign in"
    },
    "notFound": {
        "title": "Page not found",
        "body": "This page does not exist or is not available for your role.",
        "home": "Back to sign in"
    },
    "states": {
        "default": "Normal view",
        "empty": "Empty (first time)",
        "loading": "Loading",
        "error": "Error",
        "readOnly": "Read-only account",
        "waiting": "Waiting for validation",
        "compared": "Compared with the real bill",
        "org": "Organisation picker"
    },
    "titles": {
        "newOrganisation": "Create an organisation",
        "organisation": "Organisation file",
        "siteFile": "Site file",
        "newSite": "Create a site",
        "intervention": "Intervention",
        "explorer": "Data explorer",
        "expertRules": "Expert mode",
        "languages": "Languages and writing direction",
        "addReport": "Add a CARRY-OVER",
        "maintenances": "Maintenance",
        "alert": "Alert",
        "assistant": "Assistant"
    },
    "notif": {
        "critical": {
            "title": "Critical alarm · Maison Korba",
            "text": "Inverter insulation fault. Ticket not assigned.",
            "when": "2 h 14 ago"
        },
        "offline": {
            "title": "Villa Hammamet offline",
            "text": "No measurement since 11:35. Intervention today 14:00.",
            "when": "3 h ago"
        },
        "bills": {
            "title": "5 bills to validate",
            "text": "November estimated bills are ready.",
            "when": "Today, 06:00"
        },
        "mes": {
            "title": "Commissioning validated",
            "text": "Atelier Menzel Temime, by Med Trabelsi.",
            "when": "Yesterday, 11:15"
        },
        "support": {
            "title": "STARK support reply",
            "text": "Your request SUP-2026-0185 has been handled.",
            "when": "Yesterday, 17:30"
        },
        "trials": {
            "title": "Trials to follow",
            "text": "4 organisations end their trial within 5 days, including Cap Bon Énergie tomorrow.",
            "when": "Today, 08:00"
        },
        "source": {
            "title": "Measurement source in fault",
            "text": "A source has not answered since 11:35 (Villa Hammamet).",
            "when": "3 h ago"
        },
        "support2": {
            "title": "Level 2 support request",
            "text": "A request was escalated by Cap Bon Énergie.",
            "when": "Yesterday, 17:30"
        },
        "clientBill": {
            "title": "Your estimate is ready",
            "text": "Estimated STEG bill for November–December.",
            "when": "Today, 06:00"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/login.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "title": "Monitor your solar installations with clarity",
        "sub": "Production, consumption, alarms and interventions for all your sites, in one place.",
        "short": "Monitor your solar installations"
    },
    "langGroup": "Langue / اللغة / Language",
    "title": "Sign in",
    "lead": "Access your STARK space.",
    "error": "Incorrect e-mail or password.",
    "suspended": "Your company’s access is suspended. Contact STARK: support@exemple.tn · +216 71 000 000.",
    "email": "E-mail address",
    "password": "Password",
    "show": "Show",
    "hide": "Hide",
    "remember": "Keep me signed in",
    "forgot": "Forgot password?",
    "forgotToast": "A reset link was sent if the address exists.",
    "submit": "Sign in",
    "note": "After signing in, you go straight to your role’s space. Received an invitation? Use the link in your e-mail to activate your account.",
    "welcome": "Welcome, {{name}}.",
    "demo": {
        "title": "Demo accounts (fictitious data)",
        "hint": "Shared password: {{pwd}}",
        "as": "Sign in as {{role}}"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/logs.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "common": {
        "exportTitle": "Export",
        "excelHint": "Formatted table, one sheet per site",
        "csvHint": "Raw data, « ; » separator",
        "allValue": "All",
        "resetFilters": "Reset filters",
        "emptyTitle": "No entry for these filters",
        "emptyHint": "Widen the period or remove a filter.",
        "unknown": "Unknown",
        "unknownLower": "unknown",
        "system": "System",
        "stark": "STARK",
        "noRole": "—",
        "periodLabel": "Period",
        "period": {
            "h24": "24 h",
            "d7": "7 days",
            "d30": "30 days",
            "d90": "90 days",
            "y1": "12 months"
        },
        "last": {
            "d7": "Last 7 days",
            "d30": "Last 30 days",
            "d90": "Last 90 days",
            "y1": "Last 12 months"
        },
        "userLabel": "User",
        "roleLabel": "Role",
        "resultLabel": "Result",
        "orgLabel": "Organisation"
    },
    "access": {
        "subSa": "All login attempts to the platform, to spot unusual access.",
        "subAdmin": "Logins of the users of your company, over the last 90 days.",
        "subExploitant": "Logins of your team (technicians and installers), over the last 90 days.",
        "searchSa": "Search for an e-mail or an IP address…",
        "searchTeam": "Search for a user",
        "kpi": {
            "ok": "Successful logins · 24 h",
            "okSub": "▲ 3 %",
            "failed": "Failures · 24 h",
            "failedSub": "▲ 64 %: to watch",
            "blocked": "Blocked accounts",
            "blockedSub": "auto-unblock after 15 min",
            "refused": "Refusals « organisation suspended »"
        },
        "col": {
            "at": "Date and time",
            "user": "User",
            "role": "Role",
            "org": "Organisation",
            "result": "Result",
            "ip": "IP address",
            "device": "Device",
            "location": "Location"
        },
        "result": {
            "success": "Successful",
            "failed": "Failed",
            "blocked": "Blocked",
            "refused": "Refused – suspended"
        },
        "repeated": "⚠ Repeated attempts",
        "app": "App",
        "footerSa": "{{per}} per page · history kept for 12 months",
        "footerTeam": "After 3 failures, the login is blocked for 15 minutes. IP addresses are partially masked.",
        "csvName": "access-history"
    },
    "audit": {
        "subSa": "Every sensitive action of the platform: who, what, when, on what and why.",
        "subAdmin": "All changes made in your company: who, when, what. The log cannot be modified.",
        "searchSa": "Search for an object…",
        "searchAdmin": "Search the log",
        "filter": {
            "org": "Organisation",
            "author": "Author",
            "category": "Category",
            "action": "Action",
            "user": "User",
            "type": "Action type",
            "object": "Object"
        },
        "col": {
            "at": "Date and time",
            "author": "Author",
            "org": "Organisation",
            "category": "Category",
            "action": "Action",
            "object": "Object",
            "reason": "Reason",
            "ip": "IP address",
            "user": "User",
            "detail": "Detail"
        },
        "cat": {
            "organisation": "Organisation",
            "source": "Measurement source",
            "user": "User",
            "data": "Data",
            "export": "Export",
            "other": "Other"
        },
        "act": {
            "extendTrial": "extended the trial",
            "verifySource": "verified a source",
            "invited": "invited",
            "lossDetected": "detected a loss of measurements",
            "suspended": "suspended",
            "readOnly": "switched to read-only",
            "activated": "activated",
            "reactivated": "reactivated",
            "export": "exported"
        },
        "type": {
            "modification": "Modification",
            "affectation": "Assignment",
            "invitation": "Invitation",
            "validation": "Validation",
            "parametre": "Setting",
            "statut": "Status",
            "creation": "Creation",
            "automatique": "Automatic",
            "export": "Export",
            "autre": "Other"
        },
        "obj": {
            "site": "Site",
            "ticket": "Ticket",
            "user": "User",
            "mes": "Commissioning",
            "ai": "AI of my organisation",
            "organisation": "Organisation",
            "reports": "Reports",
            "export": "Export"
        },
        "det": {
            "power": "Power:",
            "technician": "Technician:",
            "inviteSent": "Invitation sent to {{email}} ({{role}})",
            "commissioned": "Commissioning validated",
            "installers": "Installers:",
            "trialEnd": "Free trial: ends on",
            "siteCreated": "Site created, 3 kWc, single-phase",
            "monthlyReport": "November monthly summary generated",
            "enabled": "enabled",
            "disabled": "disabled",
            "exported": "{{format}} export of « {{entity}} »",
            "ticketLabel": "Ticket {{id}}",
            "mesLabel": "Commissioning · {{site}}",
            "siteLabel": "Site · {{site}}",
            "reportsLabel": "Reports",
            "aiLabel": "AI of my organisation",
            "orgLabel": "Organisation",
            "userLabel": "User",
            "techOther": "Technician",
            "extra1": "Bill {{id}} validated",
            "extra1Obj": "Estimated bill · {{site}}",
            "extra2": "Monthly report exported",
            "extra3": "Alert threshold: {{from}} → {{to}}",
            "extra3Obj": "Setting · Alerts"
        },
        "reasons": {
            "awaitingPo": "Awaiting purchase order",
            "orgRequest": "Request from the organisation",
            "trialEnded": "Trial ended without activation",
            "customerCall": "Customer call"
        },
        "detail": {
            "title": "Action detail",
            "immutable": "Log cannot be modified",
            "before": "BEFORE",
            "after": "AFTER",
            "reason": "Reason",
            "source": "Source",
            "request": "Request",
            "ip": "IP address",
            "web": "Web interface",
            "system": "Automatic processing",
            "pick": "Select a log line to see its detail.",
            "extend": "<b>{{author}}</b> extended the trial of <b>{{org}}</b> by 4 days.",
            "verify": "<b>{{author}}</b> verified the source <b>{{obj}}</b>.",
            "invite": "<b>{{author}}</b> invited <b>{{obj}}</b> (Technician).",
            "loss": "The system detected a loss of measurements on <b>{{obj}}</b>.",
            "suspend": "<b>{{author}}</b> suspended <b>{{obj}}</b>.",
            "readonly": "<b>{{author}}</b> switched <b>{{obj}}</b> to read-only.",
            "generic": "<b>{{author}}</b> {{action}} <b>{{obj}}</b>.",
            "endTrial": "Trial end: {{date}}",
            "statusTrial": "Status: Trial",
            "statusActive": "Status: Active",
            "statusSuspended": "Status: Suspended",
            "statusReadOnly": "Status: Read-only"
        },
        "footerSa": "the export is itself recorded in the log",
        "live": "New",
        "superAdminRole": "Super Admin · STARK",
        "csvName": "audit-log"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/admin.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"head\":{\"p1\":\"P1\",\"w7\":\"W7\",\"p2\":\"P2\"},\"dash\":{\"greeting\":\"Bonjour {{name}},\",\"sub\":\"Voici la performance de vos {{count}} installations aujourd'hui.\",\"kpi\":{\"prod\":\"Production aujourd’hui\",\"auto\":\"Autoconsommation\",\"inj\":\"Injection réseau\",\"steg\":\"Complément STEG\"},\"vsYesterday\":\"{{arrow}} {{pct}} % vs hier\",\"atTime\":\"à {{time}}\",\"autoRate\":\"Taux d’autoconsommation {{pct}} %\",\"surplus\":\"surplus envoyé au réseau\",\"coverRate\":\"Taux de couverture {{pct}} %\",\"evolution\":\"Évolution énergétique\",\"periodsLabel\":\"Période du graphique\",\"periods\":{\"day\":\"Jour\",\"week\":\"Semaine\",\"month\":\"Mois\",\"year\":\"Année\",\"custom\":\"Personnalisé\"},\"from\":\"Du\",\"to\":\"Au\",\"seriesProd\":\"Production\",\"seriesCons\":\"Consommation\",\"seriesAuto\":\"Autoconsommation\",\"chartAria\":{\"day\":\"Courbe du jour par quart d'heure jusqu'à 14 h 45, tous sites\",\"week\":\"Courbe des 7 derniers jours, tous sites\",\"month\":\"Courbe des 30 derniers jours, tous sites\",\"year\":\"Courbe des 12 derniers mois, tous sites\",\"custom\":\"Courbe de la période choisie, tous sites\"},\"now\":\"maintenant\",\"chartNote\":{\"day\":\"kWh par quart d'heure · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)\",\"days\":\"kWh par jour · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)\",\"months\":\"kWh par mois · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)\"},\"cover\":{\"title\":\"Couverture de la consommation\",\"center\":\"couverture\",\"aria\":\"{{solar}} % de la consommation couverte par le solaire, {{steg}} % par la STEG\"},\"alerts\":{\"title\":\"Alertes récentes\",\"seeAll\":\"Voir tout →\",\"missing\":\"Données manquantes\",\"missingSub\":\"Villa Hammamet · depuis 11:35\",\"attention\":\"Attention\",\"critical\":\"Alarme critique onduleur\",\"criticalSub\":\"Maison Korba · défaut d’isolement\",\"criticalBadge\":\"Critique\",\"commissioning\":\"Mise en service en cours\",\"commissioningSub\":\"Kiosque Soliman · mesures partielles\",\"info\":\"Info\"},\"sites\":{\"title\":\"Mes sites\",\"seeAll\":\"Voir tous →\",\"ok\":\"En service\",\"fault\":\"En défaut\",\"detail\":\"{{kwc}} kWc · {{kwh}} kWh\"},\"quality\":{\"title\":\"Qualité des données\",\"of30\":\"de mesures reçues sur 30 jours\",\"detail\":\"1 site avec données manquantes · 1 site avec valeurs estimées\"},\"assistant\":{\"title\":\"Assistant IA\",\"sub\":\"Posez vos questions sur vos sites, vos tickets ou vos factures estimées.\",\"cta\":\"▸ Discuter maintenant\",\"footer\":\"✦ Généré par IA · À vérifier avant toute décision\"}},\"users\":{\"invite\":\"+ Inviter un utilisateur\",\"searchLabel\":\"Rechercher un utilisateur\",\"searchPlaceholder\":\"Rechercher un nom, un e-mail…\",\"filtersLabel\":\"Filtrer par rôle\",\"chips\":{\"all\":\"Tous\",\"exploitant\":\"Exploitants\",\"installateur\":\"Installateurs\",\"technicien\":\"Techniciens\",\"client\":\"Clients\",\"invited\":\"Invitations\"},\"col\":{\"user\":\"Utilisateur\",\"role\":\"Rôle\",\"attached\":\"Rattaché à\",\"state\":\"État\",\"lastLogin\":\"Dernière connexion\",\"actions\":\"Actions\"},\"status\":{\"active\":\"Actif\",\"invited\":\"Invitation en attente\",\"disabled\":\"Désactivé\"},\"justNow\":\"à l’instant\",\"never\":\"jamais\",\"act\":{\"disable\":\"Désactiver\",\"enable\":\"Réactiver\",\"resend\":\"Renvoyer\",\"remove\":\"Retirer\",\"none\":\"—\",\"for\":\"{{action}} : {{name}}\"},\"toast\":{\"invited\":\"Invitation envoyée à {{email}}.\",\"invitedExisting\":\"Invitation envoyée à {{email}} : ce technicien garde son compte existant.\",\"resent\":\"Invitation renvoyée à {{email}}.\",\"disabled\":\"Accès de {{name}} désactivé.\",\"enabled\":\"Accès de {{name}} réactivé.\",\"removed\":\"{{name}} a été retiré de votre entreprise.\"},\"confirm\":{\"disableTitle\":\"Désactiver {{name}} ?\",\"disableBody\":\"{{name}} ne pourra plus se connecter. Vous pourrez réactiver l’accès à tout moment.\",\"removeTitle\":\"Retirer {{name}} ?\",\"removeBody\":\"{{name}} sera retiré de votre entreprise. Son historique reste dans le journal d’audit.\"},\"drawer\":{\"title\":\"Inviter un utilisateur\",\"email\":\"Adresse e-mail\",\"knownElsewhere\":\"Ce technicien travaille déjà pour une autre entreprise. Il recevra une invitation à rejoindre Cap Bon Énergie, sans créer de nouveau compte.\",\"firstName\":\"Prénom\",\"lastName\":\"Nom\",\"role\":\"Rôle\",\"attached\":\"Rattaché à\",\"cancel\":\"Annuler\",\"send\":\"Envoyer l'invitation\",\"alreadyMember\":\"Cette adresse appartient déjà à un utilisateur de votre entreprise.\",\"attachedRequired\":\"Choisissez un rattachement\",\"adminSelf\":\"Sana Ferchichi (Admin client)\"},\"roleNames\":{\"exploitant\":\"Exploitant\",\"installateur\":\"Installateur\",\"technicien\":\"Technicien\",\"client\":\"Client\",\"admin\":\"Admin client\"},\"attachedOption\":\"{{name}} ({{role}})\",\"audit\":{\"invite\":\"Invitation envoyée à {{email}} ({{role}})\",\"disable\":\"Accès désactivé\",\"enable\":\"Accès réactivé\",\"remove\":\"Utilisateur retiré\",\"resend\":\"Invitation renvoyée à {{email}}\",\"objUser\":\"Utilisateur\"}},\"ai\":{\"sub\":\"Réglez l’assistant IA pour votre entreprise. Certaines règles sont fixées par STARK et ne peuvent pas être changées.\",\"stats\":{\"questions\":\"Questions ce mois\",\"questionsSub\":\"par {{count}} utilisateurs\",\"handed\":\"Transmises à un humain\",\"handedSub\":\"{{pct}} % des conversations\",\"refused\":\"Clients ayant refusé l’IA\",\"refusedSub\":\"sur {{count}} clients\"},\"access\":{\"title\":\"Accès à l’assistant\",\"enabled\":\"Assistant activé\",\"enabledSub\":\"Pour toute l’organisation\",\"admin\":\"Admin client\",\"adminSub\":\"Vous\",\"exploitant\":\"Exploitants\",\"exploitantSub\":\"Med Trabelsi, Ines Gharsalli\",\"technicien\":\"Techniciens\",\"technicienSub\":\"Dans l’application mobile\",\"installateur\":\"Installateurs\",\"installateurSub\":\"Anis Bouzid\",\"client\":\"Clients finaux\",\"clientSub\":\"Chaque client peut refuser l’IA dans son compte\",\"disabledHint\":\"Activez l’assistant pour régler les accès par rôle.\"},\"fixed\":{\"title\":\"Règles fixes\",\"imposed\":\"Imposé par STARK\",\"generated\":\"Mention « Généré par IA » sur chaque réponse\",\"verify\":\"Rappel « À vérifier avant toute décision »\",\"human\":\"Bouton « Parler à un humain » toujours visible\",\"noAction\":\"Aucune action technique par l’IA\",\"noActionSub\":\"Elle ne crée, ne modifie et ne ferme rien\"},\"reads\":{\"title\":\"Ce que l’IA peut lire\",\"only\":\"Uniquement les données de Cap Bon Énergie\",\"i1\":\"Mesures et bilans de vos 7 sites\",\"i2\":\"Tickets, interventions et planning\",\"i3\":\"Factures estimées\",\"i4\":\"Jamais les données d’une autre entreprise\",\"recent\":\"Voir les conversations récentes\"},\"lang\":{\"title\":\"Langue des réponses\",\"group\":\"Langue des réponses de l’IA\",\"hint\":\"Par défaut, l’IA répond dans la langue de l’utilisateur.\"},\"toast\":{\"on\":\"« {{label}} » activé.\",\"off\":\"« {{label}} » désactivé.\",\"lang\":\"Langue des réponses : {{lang}}.\"},\"audit\":{\"object\":\"IA de mon organisation\",\"toggle\":\"{{label}} : {{from}} → {{to}}\",\"on\":\"activé\",\"off\":\"désactivé\",\"lang\":\"Langue des réponses : {{lang}}\"},\"drawer\":{\"title\":\"Conversations récentes\",\"sub\":\"Questions posées à l’assistant par vos utilisateurs.\",\"handed\":\"Transmise à un humain\",\"by\":\"{{name}} · {{when}}\",\"empty\":\"Aucune conversation récente.\",\"conv\":{\"c1q\":\"Quelle est la production de Résidence Nabeul Centre aujourd’hui ?\",\"c1a\":\"Résidence Nabeul Centre a produit 58,2 kWh à 14:47, soit 6 % de plus qu’hier.\",\"c2q\":\"Pourquoi Villa Hammamet n’envoie plus de mesures ?\",\"c2a\":\"Aucune mesure n’a été reçue depuis 11:35. Une intervention est prévue aujourd’hui à 14:00.\",\"c3q\":\"Peux-tu fermer le ticket de Maison Korba ?\",\"c3a\":\"Je ne peux effectuer aucune action technique. Un humain de l’équipe STARK va vous répondre.\",\"c4q\":\"Quelle est ma facture STEG estimée de novembre ?\",\"c4a\":\"Votre facture estimée de novembre est prête dans « Factures à valider ».\"}}},\"org\":{\"trialBadge\":\"Essai gratuit\",\"activeBadge\":\"Compte actif\",\"readOnlyBadge\":\"Lecture seule\",\"suspendedBadge\":\"Compte suspendu\",\"daysLeft_one\":\"jour restant\",\"daysLeft_other\":\"jours restants\",\"daysLeft_zero\":\"jour restant\",\"elapsed\":\"{{done}} jours écoulés sur {{total}}\",\"heroTrialDay\":\"Votre essai se termine demain, le {{date}}\",\"heroTrialToday\":\"Votre essai se termine aujourd’hui, le {{date}}\",\"heroTrialDays\":\"Votre essai se termine dans {{count}} jours, le {{date}}\",\"heroTrialBody\":\"Pour continuer à créer et modifier, demandez l'activation de votre compte à STARK. L'activation est faite par l'équipe STARK, aucun paiement ne se fait sur la plateforme.\",\"heroReadOnly\":\"Votre compte est en lecture seule\",\"heroReadOnlyBody\":\"Votre essai de 15 jours est terminé. Vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut : écrivez à l’équipe STARK pour demander l’activation.\",\"heroActive\":\"Votre compte est actif\",\"heroActiveBody\":\"Toutes les fonctions sont disponibles. Seule l’équipe STARK peut changer le statut de votre organisation.\",\"heroSuspended\":\"L’accès de votre entreprise est suspendu\",\"heroSuspendedBody\":\"Contactez STARK pour connaître le motif et réactiver votre accès. Seule l’équipe STARK peut changer ce statut.\",\"how\":{\"title\":\"Comment activer mon compte ?\",\"s1\":\"Contactez l'équipe STARK par e-mail ou par téléphone.\",\"s2\":\"STARK vous indique les modalités et confirme votre activation.\",\"s3\":\"Votre statut passe à « Actif » : toutes les fonctions restent disponibles.\",\"write\":\"Écrire à STARK\",\"phone\":\"+216 71 000 000\",\"hours\":\"support@stark.tn · du lundi au vendredi, 8:30 – 17:30\",\"toConfirm\":\"(coordonnées à confirmer)\",\"active\":\"Votre compte est déjà actif : rien à faire. Pour toute question, contactez l’équipe STARK.\"},\"after\":{\"title\":\"Et si l'essai se termine ?\",\"pre\":\"Votre compte passe en\",\"bold\":\"lecture seule\",\"post\":\": vos sites, mesures et historiques restent visibles, mais les boutons créer, modifier et supprimer sont désactivés.\",\"example\":\"Exemple :\",\"addSite\":\"+ Ajouter un site\"},\"company\":{\"title\":\"Mon entreprise\",\"legal\":\"Raison sociale\",\"legalValue\":\"Cap Bon Énergie SARL · B2B\",\"taxId\":\"Matricule fiscal\",\"address\":\"Adresse\",\"addressValue\":\"Rue Habib Bourguiba, Nabeul\",\"trial\":\"Essai\",\"trialValue\":\"du {{from}} au {{to}}\",\"usage\":\"Usage\",\"usageValue\":\"{{sites}} sites · {{users}} utilisateurs\",\"status\":\"Statut\"}},\"lang\":{\"title\":\"Langues et sens d'écriture\",\"intro\":\"Trois langues : français (par défaut), العربية (de droite à gauche) et English. Chaque utilisateur choisit sa langue ; tout l'écran bascule sans recharger la page.\",\"switcher\":\"Sélecteur de langue ·\",\"desktopBar\":\"Barre du haut (bureau)\",\"listLabel\":\"Langue\",\"arabicRtl\":\"Arabe · RTL\",\"english\":\"Anglais\",\"mobileLogin\":\"Page de connexion et mobile\",\"ownLanguage\":\"Chaque langue est écrite dans sa propre langue, pour que l'utilisateur la reconnaisse. Le choix est enregistré dans « Mon compte ». À la première visite, la langue du navigateur est proposée.\",\"previewLabel\":\"Aperçu en arabe (de droite à gauche)\",\"rulesTitle\":\"Règles pour l'équipe front-end\",\"rules\":{\"r1\":{\"t\":\"Aucun texte en dur\",\"d\":\"Tous les libellés viennent de fichiers de traduction (fr, ar, en) par clé, y compris les messages d’erreur, toasts et e-mails.\"},\"r2\":{\"t\":\"Sens de lecture\",\"d\":\"En arabe, la page passe en dir=\\\"rtl\\\" : menu à droite, colonnes et boutons inversés. Utiliser les propriétés logiques (margin-inline, inset-inline-end).\"},\"r3\":{\"t\":\"Icônes\",\"d\":\"Les flèches, chevrons et « Période précédente / suivante » sont inversés en RTL. Le logo, les icônes de statut et les graphiques ne le sont pas.\"},\"r4\":{\"t\":\"Graphiques\",\"d\":\"L’axe du temps reste de gauche à droite dans toutes les langues ; seuls les titres, légendes et infobulles sont traduits.\"},\"r5\":{\"t\":\"Nombres et unités\",\"d\":\"Chiffres 0-9 dans les trois langues. Format 1 234,5 kWh en français et en arabe, 1,234.5 kWh en anglais. Les valeurs avec unité restent isolées en LTR.\"},\"r6\":{\"t\":\"Dates et heures\",\"d\":\"Format JJ/MM/AAAA en français et en arabe, fuseau Africa/Tunis. Noms des jours et des mois traduits.\"},\"r7\":{\"t\":\"Polices\",\"d\":\"Inter pour le français et l’anglais, Noto Sans Arabic pour l’arabe. Prévoir des textes 30 % plus longs (anglais/arabe) sans couper les boutons.\"},\"r8\":{\"t\":\"Assistant IA\",\"d\":\"L’assistant répond dans la langue choisie. Les badges « Généré par IA » et « À vérifier avant toute décision » sont traduits.\"}},\"preview\":{\"nav\":\"القائمة\",\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"org\":\"مؤسستي\",\"hello\":\"مرحبًا سناء،\",\"langName\":\"العربية ▾\",\"prod\":\"الإنتاج\",\"self\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة الستاغ\",\"chartTitle\":\"الإنتاج والاستهلاك · 7 أيام\",\"chartLink\":\"‹ الطاقة\"},\"pick\":\"Langue choisie : {{lang}}\"},\"expert\":{\"title\":\"Mode expert\",\"intro\":\"Un interrupteur dans la barre du haut, comme la bêta d'OVHcloud. Le mode simple reste le mode par défaut ; le choix est gardé pour chaque utilisateur. Le mode expert ajoute seulement des éléments, il n'en retire aucun.\",\"s1\":\"1 · Interrupteur « Mode expert »\",\"off\":\"Désactivé (par défaut)\",\"on\":\"Activé\",\"onLabel\":\"Mode expert activé\",\"phone\":\"Téléphone : dans le menu de l'avatar\",\"feedbackLink\":\"Donner mon avis sur la bêta\",\"violetLine\":\"En mode expert, une fine ligne violette sous l'en-tête rappelle le mode, avec le lien d'avis. Le Client final ne voit jamais l'interrupteur.\",\"s2\":\"2 · Première activation\",\"dlgBody1\":\"Le mode expert ajoute l'Explorateur de données et des détails techniques sur les pages d'énergie : valeurs brutes, tension et courant par phase, heure de la dernière mesure.\",\"dlgBody2\":\"Rien ne change dans vos données ni vos réglages, et vous pouvez revenir au mode simple à tout moment.\",\"stay\":\"Rester en mode simple\",\"enable\":\"Activer le mode expert\",\"s3\":\"3 · Avis sur la bêta\",\"fbTitle\":\"Votre avis sur le mode expert\",\"fbLabel\":\"Qu'est-ce qui vous aide ou vous gêne ?\",\"fbSample\":\"Pouvoir comparer deux phases sur la même courbe est très utile.\",\"fbCancel\":\"Annuler\",\"fbSend\":\"Envoyer\",\"fbThanks\":\"✓ Merci pour votre avis\",\"fbEmpty\":\"Écrivez quelques mots avant d’envoyer.\",\"s4\":\"4 · Ajouts sur les pages d'énergie\",\"techDetails\":\"Détails techniques\",\"openExplorer\":\"∿ Ouvrir dans l'explorateur\",\"lastMeasure\":\"Dernière mesure : 07/12/2026 11:35 · Villa Hammamet\",\"pProduced\":\"Puissance produite\",\"pConsumed\":\"Puissance consommée\",\"thPhase\":\"Phase\",\"thVoltage\":\"Tension\",\"thCurrent\":\"Courant\",\"thActive\":\"Puissance active\",\"thPf\":\"Facteur de puissance\",\"phase\":\"Phase {{n}}\",\"s5\":\"5 · Nouvelle entrée de menu\",\"menuOrg\":\"Mon organisation\",\"menuExplorer\":\"Explorateur de données\",\"menuNote\":\"Visible seulement en mode expert, pour Super Admin, Admin client, Exploitant, Installateur et Technicien.\",\"rulesTitle\":\"Règles de l'explorateur\",\"rules\":{\"r1\":{\"t\":\"Le navigateur ne lit jamais la base\",\"d\":\"Pas de client InfluxDB ni de requête Flux dans l’application : tout passe par le service énergie du backend, en lecture seule.\"},\"r2\":{\"t\":\"Des noms métier seulement\",\"d\":\"L’écran affiche puissance, énergie, tension, courant… jamais les noms techniques des mesures ou des champs.\"},\"r3\":{\"t\":\"Aucune zone de requête libre\",\"d\":\"L’utilisateur choisit dans des listes limitées à son périmètre : une entreprise ne lit jamais les données d’une autre.\"},\"r4\":{\"t\":\"6 courbes, 2 unités\",\"d\":\"Au-delà, les cases sont désactivées avec une explication. Deux axes Y au maximum (par exemple kW et V).\"},\"r5\":{\"t\":\"Les trous restent visibles\",\"d\":\"Une mesure manquante n’est jamais remplacée par zéro : zone hachurée et badge « Données manquantes » au-delà de 5 %.\"},\"r6\":{\"t\":\"Lien partageable\",\"d\":\"Tous les choix sont dans l’adresse : « Copier le lien » rouvre exactement la même vue.\"},\"r7\":{\"t\":\"Lecture seule\",\"d\":\"« Exporter CSV » reste possible ; « Enregistrer la vue » est désactivé avec « Compte en lecture seule ».\"},\"r8\":{\"t\":\"Retour au mode simple\",\"d\":\"Depuis l’explorateur, l’utilisateur revient à son tableau de bord ; aucune donnée ni aucun réglage ne change.\"}}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/bills.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"Factures estimées à valider\",\"tag\":\"P2\",\"sub\":{\"admin\":\"Estimations de vos clients. Vérifiez le détail puis validez ou rejetez.\",\"exploitant\":\"Estimations des sites de votre périmètre. Vous pouvez aussi saisir un REPORT pour un client.\",\"superAdmin\":\"Estimations de toutes les organisations de la plateforme.\"},\"filter\":{\"label\":\"Filtrer les estimations\",\"all\":\"Toutes\",\"todo\":\"À valider\",\"missing\":\"Données manquantes\",\"done\":\"Validées\"},\"table\":{\"caption\":\"Factures estimées à valider\",\"client\":\"Client\",\"site\":\"Site\",\"org\":\"Organisation\",\"period\":\"Période\",\"amount\":\"Montant TTC\",\"status\":\"État\",\"complete\":\"Données complètes\",\"at\":\"Calculée le\",\"open\":\"Ouvrir l’estimation de {{client}}, {{period}}\",\"emptyTitle\":\"Aucune estimation pour ce filtre\",\"emptyHint\":\"Essayez « Toutes » pour revoir toute la liste.\"},\"incomplete\":\"Montant incomplet\",\"status\":{\"provisional\":\"◷ Calcul provisoire\",\"validated\":\"✓ Estimation validée\",\"compared\":\"⚖ Comparée à la facture réelle\"},\"yes\":\"✓ Oui\",\"no\":\"⚠ Non\",\"footnote\":\"Montants calculés avec la grille d’exemple EX-2026.1 (tarifs fictifs). Une estimation avec des mesures manquantes n’a pas de montant et ne peut pas être validée.\",\"drawer\":{\"aria\":\"Détail de l’estimation\",\"readOnly\":\"Lecture seule\",\"missingBadge\":\"⚠ Données manquantes\",\"estimation\":\"ESTIMATION\",\"taxIncl\":\"Toutes taxes comprises (TTC)\",\"missingSub\":\"Des mesures manquent : aucun montant n’est calculé avec des zéros.\",\"rejection\":\"Rejetée par {{by}} le {{date}} : « {{reason}} »\",\"rejectionYou\":\"Rejetée par vous, à l’instant : « {{reason}} »\",\"real\":\"Facture réelle saisie par le client :\",\"kpi\":{\"import\":\"Énergie importée\",\"importSub\":\"Achetée au réseau\",\"inject\":\"Énergie injectée\",\"injectSub\":\"Envoyée au réseau\",\"partial\":\"Partiel : {{cov}}\",\"credit\":\"Crédit disponible\",\"creditSub\":\"REPORT {{rep}} + injection\",\"net\":\"Nette facturable\",\"netSub\":\"max(import − crédit, 0)\",\"notComputed\":\"Non calculé\",\"missingSub\":\"⚠ Données manquantes\"},\"detail\":\"Détail du calcul\",\"detailSub\":\"· grille {{grid}} (exemple fictif) · en vigueur depuis le {{since}}\",\"line\":{\"import\":\"Énergie importée\",\"report\":\"REPORT validé\",\"inject\":\"Énergie injectée\",\"net\":\"Énergie nette facturable\",\"netRule\":\"max(importée − crédit, 0)\",\"tranche\":\"Tranche {{n}} · de {{from}} à {{to}} kWh\",\"trancheLast\":\"Tranche {{n}} · au-delà de {{from}} kWh\",\"trancheCalc\":\"{{kwh}} × {{price}} / kWh\",\"fixed\":\"Redevance fixe (exemple)\",\"meter\":\"Location du compteur (exemple)\",\"tax\":\"Taxe locale (exemple) · {{rate}} / kWh\",\"subtotal\":\"Sous-total hors taxes\",\"vat\":\"TVA (exemple) {{rate}} %\",\"total\":\"Total estimé TTC\",\"transfer\":\"REPORT à transférer\",\"transferRule\":\"max(crédit − importée, 0) · reporté sur la période suivante\"},\"notComputedTitle\":\"Le détail n’est pas calculé : il manque des mesures sur cette période.\",\"gap\":\"Sans mesure du {{from}} au {{to}}\",\"cov\":\"{{measured}} jours mesurés sur {{total}}\",\"reject\":\"⊘ Rejeter\",\"validate\":\"✓ Valider l’estimation\",\"cannotValidate\":\"Validation impossible : des mesures manquent sur cette période.\",\"rejectLabel\":\"Motif du rejet (obligatoire)\",\"rejectError\":\"Écrivez le motif du rejet.\",\"cancel\":\"Annuler\",\"confirmReject\":\"Confirmer le rejet\",\"validatedBy\":\"✓ Validée par {{by}}\",\"by\":\"{{name}} le {{date}}\",\"byYou\":\"vous, à l’instant\"},\"rep\":{\"title\":\"Historique du REPORT\",\"addForClient\":\"+ Saisir un REPORT pour le client\",\"bill\":\"Facture du {{from}} au {{to}}\",\"version\":\"Version {{n}}\",\"none\":\"Aucun REPORT\",\"empty\":\"Aucun REPORT enregistré pour ce site.\",\"st\":{\"pending\":\"◷ En attente de validation\",\"validated\":\"✓ Validé\",\"rejected\":\"✕ Refusé\",\"todo\":\"◷ À saisir\"},\"by\":{\"client\":\"Saisi par {{name}} le {{date}}\",\"clientProof\":\"Saisi par {{name}} le {{date}} · justificatif joint\",\"exploitant\":\"Saisi par l’exploitant {{name}} le {{date}} · « {{note}} »\",\"replaces\":\"Version {{v}} ({{kwh}}) remplacée le {{date}} · conservée dans l’historique\",\"pending\":\"Correction envoyée par {{name}} le {{date}} · la version {{v}} ({{kwh}}) reste utilisée en attendant\",\"pendingFirst\":\"Envoyé par {{name}} le {{date}} · pas encore compté dans le crédit\",\"justNow\":\"Validé à l’instant · remplace la version {{v}} ({{kwh}})\",\"justNowFirst\":\"Validé à l’instant\",\"rejected\":\"Refusé par {{by}} le {{date}} : « {{reason}} »\",\"todoHint\":\"Le crédit de nov.–déc. ne compte que l’injection.\"},\"validate\":\"✓ Valider ce REPORT\",\"refuse\":\"Refuser…\",\"refuseHint\":\"Un refus demande un motif, envoyé au client.\",\"refuseLabel\":\"Motif du refus (obligatoire)\",\"refuseError\":\"Écrivez le motif du refus.\",\"refuseCancel\":\"Annuler\",\"refuseConfirm\":\"Confirmer le refus\"},\"addModal\":{\"title\":\"Saisir un REPORT pour le client\",\"hint\":\"Ce REPORT est validé immédiatement et compté dans le crédit de la période suivante. Le client voit qu’il a été saisi par l’exploitant, avec votre motif.\",\"kwh\":\"Valeur du REPORT (kWh)\",\"start\":\"Début de la période\",\"end\":\"Fin de la période\",\"note\":\"Motif de la saisie (obligatoire)\",\"noteHint\":\"Exemple : cliente sans accès internet, facture lue au téléphone.\"},\"toast\":{\"validated\":\"Estimation validée · {{client}}, {{period}}\",\"rejected\":\"Estimation rejetée · {{client}}, {{period}}\",\"reportValidated\":\"REPORT validé · {{client}}, {{kwh}}\",\"reportRefused\":\"REPORT refusé · {{client}}, {{kwh}}. Le motif est envoyé au client.\",\"reportAdded\":\"REPORT enregistré pour {{client}} · {{kwh}}\"},\"form\":{\"required\":\"Ce champ est obligatoire\",\"requiredDot\":\"Ce champ est obligatoire.\",\"number\":\"Saisissez un nombre valide.\",\"positive\":\"La valeur doit être supérieure à 0.\",\"date\":\"Saisissez une date valide (jj/mm/aaaa).\",\"datePlaceholder\":\"jj/mm/aaaa\",\"order\":\"La fin doit être après le début.\",\"fileSize\":\"Ce fichier dépasse 50 Mo.\",\"fileType\":\"Formats acceptés : photo, PDF ou vidéo.\",\"fileTypeReport\":\"Formats acceptés : photo ou PDF.\"},\"client\":{\"siteTag\":\"{{site}} · P2\",\"title\":\"Ma facture STEG\",\"lead\":\"Ce que votre prochaine facture devrait coûter.\",\"estimation\":\"ESTIMATION\",\"amountLabel\":\"Montant estimé · {{period}}\",\"amountMissingSub\":\"Des mesures manquent : nous ne calculons pas de montant avec des zéros.\",\"current\":\"Période en cours · calcul au {{date}}\",\"simulation\":\"Cette facture est une simulation, elle ne remplace pas votre facture STEG officielle.\",\"periodNav\":\"Période de facturation\",\"prev\":\"Période précédente\",\"next\":\"Période suivante\",\"kpi\":{\"net\":\"Énergie nette facturable\",\"netSub\":\"Ce qui reste à payer\"},\"detail\":\"Détail du calcul\",\"detailGrid\":\"Grille {{grid}} · en vigueur depuis le {{since}}\",\"detailDisclaimer\":\"Tarifs d’exemple fictifs, pas les tarifs officiels de la STEG.\",\"trancheCalc\":\"{{kwh}} × {{price}}\",\"taxLabel\":\"Taxe locale (exemple)\",\"taxSub\":\"{{rate}} par kWh facturable\",\"transferRule\":\"max(crédit − importée, 0) · période suivante\",\"myReport\":\"Mon REPORT\",\"add\":\"+ Ajouter\",\"reportHelp\":\"Le REPORT est l’énergie que la STEG vous doit, écrite sur votre facture. Ajoutez-le pour qu’il compte dans votre crédit.\",\"rv\":{\"version\":\"Version {{n}}\",\"validated\":\"✓ Validé\",\"pending\":\"◷ En attente de validation\",\"rejected\":\"✕ Refusé\",\"byExploitant\":\"⚙ Saisi par l’exploitant\",\"usedForCalc\":\"✓ Validé · utilisée pour le calcul\",\"replaced\":\"⟲ Remplacée par la version {{n}}\",\"invoice\":\"N° {{no}} · émise le {{date}}\",\"proof\":\"justificatif : {{file}}\",\"enteredBy\":\"Saisi par {{name}} le {{date}}\",\"enteredOn\":\"Saisi le {{date}}\",\"keptHistory\":\"Saisi le {{date}} · conservée dans l’historique\",\"willBeReplaced\":\"Saisi le {{date}} · sera remplacée si la version {{n}} est validée\",\"sentToday\":\"Correction envoyée aujourd’hui à {{time}}\",\"sentOn\":\"Correction envoyée le {{date}} à {{time}}\",\"notCounted\":\"Pas encore comptée : votre crédit utilise la version {{v}} ({{kwh}}) jusqu’à la validation.\",\"notCountedFirst\":\"Pas encore comptée dans votre crédit : elle le sera dès sa validation.\",\"reason\":\"Motif : « {{reason}} »\",\"rejectedBy\":\"Refusé par {{by}} le {{date}}\",\"correct\":\"Corriger\"},\"helpAria\":\"Aide\",\"help\":{\"title\":\"Une question sur cette estimation ?\",\"assistant\":\"Demander à l’assistant\",\"ai\":\"Les réponses de l’assistant sont générées par IA, à vérifier avant toute décision.\"},\"human\":\"Parler à un humain\",\"assistant\":\"Assistant\",\"real\":{\"title\":\"Ma facture réelle\",\"lead\":\"Saisissez le montant de votre facture STEG pour le comparer à l’estimation.\",\"compareTitle\":\"Estimation et facture réelle\",\"estimation\":\"Estimation\",\"invoice\":\"Facture réelle\",\"gap\":\"Écart (réel − estimation) :\",\"proof\":\"Justificatif : {{file}}\",\"balance\":\"Bilan gain / perte\",\"reference\":\"Montant de référence (facture STEG)\",\"loss\":\"↗ Perte : vous avez payé {{amount}} de plus que l’estimation\",\"gain\":\"↘ Gain : vous avez payé {{amount}} de moins que l’estimation\",\"even\":\"= Aucun écart : la facture réelle correspond à l’estimation\",\"remaining\":\"REPORT restant\",\"remainingHint\":\"Reporté sur la période suivante, en plus de ce bilan.\",\"amount\":\"Montant TTC de la facture\",\"start\":\"Début\",\"end\":\"Fin\",\"file\":\"+ Photo, PDF ou vidéo\",\"fileMax\":\"50 Mo au maximum\",\"save\":\"Enregistrer et comparer\",\"saved\":\"Facture réelle enregistrée : l’estimation est comparée.\",\"cannotCompare\":\"Comparaison impossible : des mesures manquent sur cette période.\"},\"readOnlyBody\":\"L’essai gratuit est terminé. Vous pouvez consulter et exporter vos estimations, mais plus rien ajouter ni modifier.\",\"readOnlyLink\":\"Contacter le support\",\"readOnlyInput\":\"Compte en lecture seule : la saisie est désactivée.\",\"toast\":{\"title\":\"REPORT enregistré\",\"body\":\"En attente de validation par votre exploitant.\"},\"loadingLabel\":\"Chargement de votre estimation\",\"loadingText\":\"Calcul de votre estimation…\",\"errorTitle\":\"Impossible d’afficher votre estimation\",\"errorBody\":\"Le service ne répond pas pour le moment. Vos données ne sont pas perdues.\",\"retry\":\"Réessayer\",\"errorCode\":\"Code de l’erreur : {{code}} · à donner au support si besoin\",\"first\":{\"title\":\"Votre première estimation arrive bientôt\",\"body\":\"Votre installation est en service depuis le {{date}}. Il nous faut quelques jours de mesures pour calculer une estimation fiable.\",\"period\":\"Première période de facturation\",\"measured\":\"{{measured}} jours mesurés sur {{total}}\",\"simulation\":\"Cette facture est une simulation, elle ne remplacera pas votre facture STEG officielle.\",\"noReport\":\"Vous n’avez pas encore saisi de REPORT.\",\"whereTitle\":\"Où le trouver ?\",\"whereBody1\":\"Sur votre dernière facture STEG, cherchez la ligne\",\"whereReport\":\"« REPORT »\",\"whereBody2\":\" : c’est l’énergie que la STEG vous doit. Recopiez sa valeur en kWh.\",\"example\":\"Exemple de facture\",\"addFirst\":\"+ Ajouter mon premier REPORT\",\"later\":\"Pas de facture sous la main ? Vous pourrez l’ajouter plus tard.\",\"realLater\":\"Vous pourrez la comparer à l’estimation quand la première période sera terminée, après le {{date}}.\"}},\"report\":{\"title\":\"Ajouter un REPORT\",\"lead\":\"Recopiez la valeur du REPORT écrite sur votre facture STEG.\",\"kwh\":\"Valeur du REPORT (kWh)\",\"start\":\"Début de la période\",\"end\":\"Fin de la période\",\"recommended\":\"RECOMMANDÉ\",\"invoiceNo\":\"Numéro de facture\",\"issuedAt\":\"Date d’émission\",\"proof\":\"Justificatif (photo ou PDF)\",\"remove\":\"Retirer\",\"addProof\":\"+ Ajouter un justificatif\",\"hint\":\"Le REPORT sera compté dans votre crédit une fois validé. Une correction crée une nouvelle version, l’ancienne reste visible.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/common.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "app": {
        "name": "STARK Renewable Energy",
        "tagline": "RENEWABLE ENERGY"
    },
    "roles": {
        "superAdmin": "Super Admin",
        "admin": "Admin client",
        "exploitant": "Exploitant",
        "installateur": "Installateur",
        "technicien": "Technicien",
        "client": "Client final",
        "platform": "Plateforme"
    },
    "nav": {
        "super-admin": {
            "dashboard": "Tableau de bord",
            "energy": "Énergie",
            "organisations": "Organisations",
            "sources": "Sources de mesure",
            "bills": "Factures estimées",
            "referentials": "Référentiels",
            "support": "Support niveau 2",
            "ai": "IA et sous-traitants",
            "access": "Historique d’accès",
            "audit": "Journal d’audit"
        },
        "admin": {
            "dashboard": "Tableau de bord",
            "energy": "Énergie",
            "sites": "Sites",
            "users": "Utilisateurs",
            "tickets": "Tickets et alarmes",
            "interventions": "Interventions",
            "planning": "Planning MES/MNT",
            "bills": "Factures à valider",
            "reports": "Rapports",
            "support": "Support",
            "ai": "IA de mon organisation",
            "access": "Historique d’accès",
            "audit": "Journal d’audit",
            "organisation": "Mon organisation",
            "explorer": "Explorateur de données"
        },
        "exploitant": {
            "dashboard": "Tableau de bord",
            "energy": "Énergie",
            "sites": "Sites",
            "team": "Mon équipe",
            "tickets": "Tickets et alarmes",
            "interventions": "Interventions",
            "planning": "Planning MES/MNT",
            "mesValidation": "Validation MES",
            "bills": "Factures à valider",
            "dataControl": "Contrôle des données",
            "reports": "Rapports",
            "access": "Historique d’accès",
            "support": "Support"
        },
        "installateur": {
            "dashboard": "Tableau de bord",
            "clients": "Mes clients",
            "sites": "Sites",
            "commissioning": "Mise en service",
            "tickets": "Tickets",
            "planning": "Planning",
            "energy": "Énergie",
            "reports": "Rapports",
            "support": "Support"
        },
        "technicien": {
            "today": "Aujourd’hui",
            "alarms": "Alarmes",
            "planning": "Planning",
            "sites": "Sites",
            "more": "Plus"
        },
        "client": {
            "home": "Accueil",
            "energy": "Énergie",
            "bill": "Facture",
            "requests": "Demandes",
            "account": "Compte"
        },
        "mainMenu": "Menu principal",
        "navigation": "Navigation",
        "skip": "Aller au contenu",
        "expert": {}
    },
    "header": {
        "live": "En direct",
        "expertMode": "Mode expert",
        "beta": "BÊTA",
        "expertEnable": "Activer le mode expert",
        "expertDisable": "Mode expert activé. Revenir au mode simple",
        "expertOnToast": "Mode expert activé : l’explorateur de données est disponible.",
        "expertOffToast": "Retour au mode simple.",
        "language": "Langue : {{lang}}. Changer de langue",
        "languageMenu": "Choisir la langue",
        "languageSaved": "Langue enregistrée : {{lang}}",
        "languageRules": "Règles de langue et sens d’écriture",
        "notifications": "Notifications",
        "notificationsUnread_one": "Notifications, {{count}} non lue",
        "notificationsUnread_other": "Notifications, {{count}} non lues",
        "notificationsNone": "Notifications, aucune non lue",
        "markAllRead": "Tout marquer comme lu",
        "all": "Toutes",
        "unread": "Non lues ({{count}})",
        "seeAllAlerts": "Voir toutes les alertes",
        "notificationSettings": "Réglages des notifications",
        "noNotifications": "Aucune notification pour le moment.",
        "noUnread": "Tout est lu.",
        "account": "Menu du compte de {{name}}",
        "signOut": "Déconnexion",
        "signedOut": "Vous êtes déconnecté.",
        "demoStates": "États de la page (démo)",
        "resetData": "Réinitialiser les données d’exemple",
        "resetDone": "Données d’exemple réinitialisées.",
        "allOrgs": "Toutes les organisations",
        "org": "Organisation",
        "orgPicker": "Changer d’organisation : {{org}}",
        "trial_one": "Essai gratuit : {{count}} jour restant",
        "trial_other": "Essai gratuit : {{count}} jours restants",
        "readOnlyBadge": "Compte en lecture seule",
        "dateAria": "Date du jour",
        "openMenu": "Ouvrir le menu",
        "assistant": "Assistant STARK"
    },
    "banner": {
        "lastDayTitle": "Dernier jour d'essai.",
        "lastDayBody": "Sans activation, votre compte passera en lecture seule demain.",
        "daysTitle": "Essai gratuit.",
        "daysBody_one": "Il reste {{count}} jour avant le passage en lecture seule.",
        "daysBody_other": "Il reste {{count}} jours avant le passage en lecture seule.",
        "readOnlyTitle": "Compte en lecture seule.",
        "readOnlyBody": "Vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut ; écrivez au support.",
        "contact": "Contacter STARK ›"
    },
    "readOnly": "Compte en lecture seule",
    "actions": {
        "export": "Exporter",
        "cancel": "Annuler",
        "save": "Enregistrer",
        "confirm": "Confirmer",
        "close": "Fermer",
        "search": "Rechercher",
        "retry": "Réessayer",
        "back": "Retour",
        "next": "Suivant",
        "previous": "Précédent",
        "apply": "Appliquer",
        "reset": "Réinitialiser",
        "moreActions": "Actions pour {{name}}",
        "open": "Ouvrir",
        "all": "Tous",
        "yes": "Oui",
        "no": "Non",
        "done": "Fait.",
        "saved": "Modifications enregistrées.",
        "loading": "Chargement…"
    },
    "export": {
        "csv": "CSV",
        "excel": "Excel (.xlsx)",
        "pdf": "PDF",
        "csvHint": "Données brutes, séparateur « ; »",
        "excelHint": "Tableau mis en forme",
        "pdfHint": "Document prêt à partager",
        "note": "L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.",
        "csvDone": "Export CSV téléchargé : {{file}}",
        "serverPrepared": "Export {{format}} préparé par le serveur : le fichier vous sera remis dès qu’il est prêt."
    },
    "table": {
        "rows": "{{from}}–{{to}} sur {{total}}",
        "sortBy": "Trier par {{col}}",
        "prevPage": "Page précédente",
        "nextPage": "Page suivante",
        "page": "Page {{n}}",
        "empty": "Aucun résultat pour ce filtre",
        "emptyHint": "Essayez « Toutes » pour revoir toute la liste.",
        "search": "Rechercher",
        "missing": "Donnée manquante"
    },
    "form": {
        "required": "Ce champ est obligatoire",
        "email": "Saisissez une adresse e-mail valide",
        "minLength": "{{count}} caractères minimum",
        "number": "Saisissez un nombre valide",
        "positive": "La valeur doit être supérieure à 0",
        "phone": "Saisissez un numéro de téléphone valide",
        "reason": "Le motif est obligatoire",
        "errorsSummary_one": "{{count}} champ à corriger",
        "errorsSummary_other": "{{count}} champs à corriger"
    },
    "ai": {
        "generated": "Généré par IA",
        "verify": "À vérifier avant toute décision",
        "human": "Parler à un humain",
        "humanDone": "Votre demande est transmise à l’équipe STARK. Un humain vous répond.",
        "noAction": "L’assistant ne fait aucune action technique à votre place."
    },
    "pwa": {
        "title": "Installer l’application",
        "body": "Ajoutez STARK à votre écran d’accueil pour l’ouvrir comme une application.",
        "install": "Installer l’application",
        "later": "Plus tard",
        "ios": "Sur iPhone : touchez Partager, puis « Sur l’écran d’accueil ».",
        "installed": "Application installée."
    },
    "offline": {
        "title": "Vous êtes hors connexion",
        "body": "Les pages déjà ouvertes restent consultables. Les données personnelles ne sont jamais conservées hors ligne : reconnectez-vous pour les voir.",
        "retry": "Réessayer",
        "login": "Aller à la connexion"
    },
    "notFound": {
        "title": "Page introuvable",
        "body": "Cette page n’existe pas ou n’est pas accessible avec votre rôle.",
        "home": "Retour à la connexion"
    },
    "states": {
        "default": "Affichage normal",
        "empty": "Vide (première fois)",
        "loading": "Chargement",
        "error": "Erreur",
        "readOnly": "Compte en lecture seule",
        "waiting": "En attente de validation",
        "compared": "Comparée à la facture réelle",
        "org": "Sélecteur d’organisation"
    },
    "titles": {
        "newOrganisation": "Créer une organisation",
        "organisation": "Fiche organisation",
        "siteFile": "Fiche site",
        "newSite": "Créer un site",
        "intervention": "Intervention",
        "explorer": "Explorateur de données",
        "expertRules": "Mode expert",
        "languages": "Langues et sens d’écriture",
        "addReport": "Ajouter un REPORT",
        "maintenances": "Maintenances",
        "alert": "Alerte",
        "assistant": "Assistant"
    },
    "notif": {
        "critical": {
            "title": "Alarme critique · Maison Korba",
            "text": "Défaut d’isolement onduleur. Ticket non affecté.",
            "when": "Il y a 2 h 14"
        },
        "offline": {
            "title": "Villa Hammamet hors ligne",
            "text": "Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.",
            "when": "Il y a 3 h"
        },
        "bills": {
            "title": "5 factures à valider",
            "text": "Factures estimées de novembre prêtes.",
            "when": "Aujourd’hui, 06:00"
        },
        "mes": {
            "title": "Mise en service validée",
            "text": "Atelier Menzel Temime, par Med Trabelsi.",
            "when": "Hier, 11:15"
        },
        "support": {
            "title": "Réponse du support STARK",
            "text": "Votre demande SUP-2026-0185 a été traitée.",
            "when": "Hier, 17:30"
        },
        "trials": {
            "title": "Essais à suivre",
            "text": "4 organisations terminent leur essai dans les 5 prochains jours, dont Cap Bon Énergie demain.",
            "when": "Aujourd’hui, 08:00"
        },
        "source": {
            "title": "Source de mesure en défaut",
            "text": "Une source n’a plus répondu depuis 11:35 (Villa Hammamet).",
            "when": "Il y a 3 h"
        },
        "support2": {
            "title": "Demande de support niveau 2",
            "text": "Une demande a été escaladée par Cap Bon Énergie.",
            "when": "Hier, 17:30"
        },
        "clientBill": {
            "title": "Votre estimation est prête",
            "text": "Facture STEG estimée de novembre–décembre.",
            "when": "Aujourd’hui, 06:00"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/login.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "title": "Pilotez vos installations solaires en toute clarté",
        "sub": "Production, consommation, alarmes et interventions de tous vos sites, au même endroit.",
        "short": "Pilotez vos installations solaires"
    },
    "langGroup": "Langue / اللغة / Language",
    "title": "Connexion",
    "lead": "Accédez à votre espace STARK.",
    "error": "E-mail ou mot de passe incorrect.",
    "suspended": "L'accès de votre entreprise est suspendu. Contactez STARK : support@exemple.tn · +216 71 000 000.",
    "email": "Adresse e-mail",
    "password": "Mot de passe",
    "show": "Afficher",
    "hide": "Masquer",
    "remember": "Rester connecté",
    "forgot": "Mot de passe oublié ?",
    "forgotToast": "Un lien de réinitialisation a été envoyé si l’adresse existe.",
    "submit": "Se connecter",
    "note": "Après connexion, vous êtes dirigé vers l’espace de votre rôle. Vous avez reçu une invitation ? Utilisez le lien reçu par e-mail pour activer votre compte.",
    "welcome": "Bienvenue, {{name}}.",
    "demo": {
        "title": "Comptes de démonstration (données fictives)",
        "hint": "Mot de passe commun : {{pwd}}",
        "as": "Entrer comme {{role}}"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/logs.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "common": {
        "exportTitle": "Exporter",
        "excelHint": "Tableau mis en forme, une feuille par site",
        "csvHint": "Données brutes, séparateur « ; »",
        "allValue": "Tous",
        "resetFilters": "Réinitialiser les filtres",
        "emptyTitle": "Aucune entrée pour ces filtres",
        "emptyHint": "Élargissez la période ou retirez un filtre.",
        "unknown": "Inconnu",
        "unknownLower": "inconnu",
        "system": "Système",
        "stark": "STARK",
        "noRole": "—",
        "periodLabel": "Période",
        "period": {
            "h24": "24 h",
            "d7": "7 jours",
            "d30": "30 jours",
            "d90": "90 jours",
            "y1": "12 mois"
        },
        "last": {
            "d7": "7 derniers jours",
            "d30": "30 derniers jours",
            "d90": "90 derniers jours",
            "y1": "12 derniers mois"
        },
        "userLabel": "Utilisateur",
        "roleLabel": "Rôle",
        "resultLabel": "Résultat",
        "orgLabel": "Organisation"
    },
    "access": {
        "subSa": "Toutes les tentatives de connexion à la plateforme, pour repérer les accès inhabituels.",
        "subAdmin": "Connexions des utilisateurs de votre entreprise, sur les 90 derniers jours.",
        "subExploitant": "Connexions de votre équipe (techniciens et installateurs), sur les 90 derniers jours.",
        "searchSa": "Rechercher un e-mail ou une adresse IP…",
        "searchTeam": "Rechercher un utilisateur",
        "kpi": {
            "ok": "Connexions réussies · 24 h",
            "okSub": "▲ 3 %",
            "failed": "Échecs · 24 h",
            "failedSub": "▲ 64 % : à surveiller",
            "blocked": "Comptes bloqués",
            "blockedSub": "déblocage auto après 15 min",
            "refused": "Refus « organisation suspendue »"
        },
        "col": {
            "at": "Date et heure",
            "user": "Utilisateur",
            "role": "Rôle",
            "org": "Organisation",
            "result": "Résultat",
            "ip": "Adresse IP",
            "device": "Appareil",
            "location": "Localisation"
        },
        "result": {
            "success": "Réussie",
            "failed": "Échouée",
            "blocked": "Bloquée",
            "refused": "Refusée – suspendue"
        },
        "repeated": "⚠ Tentatives répétées",
        "app": "Application",
        "footerSa": "{{per}} par page · historique conservé 12 mois",
        "footerTeam": "Après 3 échecs, la connexion est bloquée 15 minutes. Les adresses IP sont masquées en partie.",
        "csvName": "historique-acces"
    },
    "audit": {
        "subSa": "Chaque action sensible de la plateforme : qui, quoi, quand, sur quoi et pourquoi.",
        "subAdmin": "Toutes les modifications faites dans votre entreprise : qui, quand, quoi. Le journal ne peut pas être modifié.",
        "searchSa": "Rechercher un objet…",
        "searchAdmin": "Rechercher dans le journal",
        "filter": {
            "org": "Organisation",
            "author": "Auteur",
            "category": "Catégorie",
            "action": "Action",
            "user": "Utilisateur",
            "type": "Type d’action",
            "object": "Objet"
        },
        "col": {
            "at": "Date et heure",
            "author": "Auteur",
            "org": "Organisation",
            "category": "Catégorie",
            "action": "Action",
            "object": "Objet",
            "reason": "Motif",
            "ip": "Adresse IP",
            "user": "Utilisateur",
            "detail": "Détail"
        },
        "cat": {
            "organisation": "Organisation",
            "source": "Source de mesure",
            "user": "Utilisateur",
            "data": "Données",
            "export": "Export",
            "other": "Autre"
        },
        "act": {
            "extendTrial": "a prolongé l’essai",
            "verifySource": "a vérifié une source",
            "invited": "a invité",
            "lossDetected": "a détecté une perte de mesures",
            "suspended": "a suspendu",
            "readOnly": "a passé en lecture seule",
            "activated": "a activé",
            "reactivated": "a réactivé",
            "export": "a exporté"
        },
        "type": {
            "modification": "Modification",
            "affectation": "Affectation",
            "invitation": "Invitation",
            "validation": "Validation",
            "parametre": "Paramètre",
            "statut": "Statut",
            "creation": "Création",
            "automatique": "Automatique",
            "export": "Export",
            "autre": "Autre"
        },
        "obj": {
            "site": "Site",
            "ticket": "Ticket",
            "user": "Utilisateur",
            "mes": "MES",
            "ai": "IA de mon organisation",
            "organisation": "Organisation",
            "reports": "Rapports",
            "export": "Export"
        },
        "det": {
            "power": "Puissance :",
            "technician": "Technicien :",
            "inviteSent": "Invitation envoyée à {{email}} ({{role}})",
            "commissioned": "Mise en service validée",
            "installers": "Installateurs :",
            "trialEnd": "Essai gratuit : fin le",
            "siteCreated": "Site créé, 3 kWc, monophasé",
            "monthlyReport": "Bilan mensuel de novembre généré",
            "enabled": "activé",
            "disabled": "désactivé",
            "exported": "Export {{format}} de « {{entity}} »",
            "ticketLabel": "Ticket {{id}}",
            "mesLabel": "MES · {{site}}",
            "siteLabel": "Site · {{site}}",
            "reportsLabel": "Rapports",
            "aiLabel": "IA de mon organisation",
            "orgLabel": "Organisation",
            "userLabel": "Utilisateur",
            "techOther": "Technicien",
            "extra1": "Facture {{id}} validée",
            "extra1Obj": "Facture estimée · {{site}}",
            "extra2": "Rapport mensuel exporté",
            "extra3": "Seuil d’alerte : {{from}} → {{to}}",
            "extra3Obj": "Paramètre · Alertes"
        },
        "reasons": {
            "awaitingPo": "Attente bon de commande",
            "orgRequest": "Demande de l’organisation",
            "trialEnded": "Fin d’essai sans activation",
            "customerCall": "Appel du client"
        },
        "detail": {
            "title": "Détail de l’action",
            "immutable": "Journal non modifiable",
            "before": "AVANT",
            "after": "APRÈS",
            "reason": "Motif",
            "source": "Source",
            "request": "Requête",
            "ip": "Adresse IP",
            "web": "Interface web",
            "system": "Traitement automatique",
            "pick": "Sélectionnez une ligne du journal pour voir son détail.",
            "extend": "<b>{{author}}</b> a prolongé l’essai de <b>{{org}}</b> de 4 jours.",
            "verify": "<b>{{author}}</b> a vérifié la source <b>{{obj}}</b>.",
            "invite": "<b>{{author}}</b> a invité <b>{{obj}}</b> (Technicien).",
            "loss": "Le système a détecté une perte de mesures sur <b>{{obj}}</b>.",
            "suspend": "<b>{{author}}</b> a suspendu <b>{{obj}}</b>.",
            "readonly": "<b>{{author}}</b> a passé <b>{{obj}}</b> en lecture seule.",
            "generic": "<b>{{author}}</b> {{action}} <b>{{obj}}</b>.",
            "endTrial": "Fin d’essai : {{date}}",
            "statusTrial": "Statut : Essai",
            "statusActive": "Statut : Actif",
            "statusSuspended": "Statut : Suspendu",
            "statusReadOnly": "Statut : Lecture seule"
        },
        "footerSa": "l’export est lui-même inscrit au journal",
        "live": "Nouveau",
        "superAdminRole": "Super Admin · STARK",
        "csvName": "journal-audit"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=src_08xym761r1vt_._.js.map