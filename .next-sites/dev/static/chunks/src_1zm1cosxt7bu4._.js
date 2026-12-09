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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$assistant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/assistant.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/bills.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$client$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/client.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/common.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$energy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/energy.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$exploitant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/exploitant.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$installateur$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/installateur.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/login.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/logs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$phone$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/phone.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$planning$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/planning.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$sites$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/sites.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$support$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/support.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$technicien$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/technicien.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$tickets$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/tickets.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/admin.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$assistant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/assistant.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/bills.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$client$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/client.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/common.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$energy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/energy.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$exploitant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/exploitant.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$installateur$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/installateur.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/login.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/logs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$phone$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/phone.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$planning$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/planning.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$sites$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/sites.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$support$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/support.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$technicien$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/technicien.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$tickets$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/en/tickets.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/admin.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$assistant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/assistant.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/bills.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$client$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/client.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/common.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$energy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/energy.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$exploitant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/exploitant.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$installateur$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/installateur.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/login.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/logs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$phone$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/phone.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$planning$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/planning.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$sites$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/sites.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$support$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/support.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$technicien$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/technicien.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$tickets$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/ar/tickets.json.[json].cjs [app-client] (ecmascript)");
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
const namespaces = [
    "admin",
    "assistant",
    "bills",
    "client",
    "common",
    "energy",
    "exploitant",
    "installateur",
    "login",
    "logs",
    "phone",
    "planning",
    "sites",
    "support",
    "technicien",
    "tickets"
];
const resources = {
    fr: {
        'admin': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'assistant': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$assistant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'bills': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'client': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$client$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'common': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'energy': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$energy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'exploitant': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$exploitant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'installateur': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$installateur$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'login': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'logs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'phone': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$phone$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'planning': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$planning$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'sites': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$sites$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'support': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$support$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'technicien': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$technicien$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'tickets': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$tickets$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    },
    en: {
        'admin': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'assistant': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$assistant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'bills': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'client': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$client$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'common': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'energy': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$energy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'exploitant': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$exploitant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'installateur': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$installateur$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'login': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'logs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'phone': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$phone$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'planning': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$planning$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'sites': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$sites$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'support': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$support$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'technicien': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$technicien$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'tickets': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$en$2f$tickets$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    },
    ar: {
        'admin': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$admin$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'assistant': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$assistant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'bills': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$bills$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'client': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$client$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'common': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'energy': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$energy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'exploitant': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$exploitant$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'installateur': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$installateur$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'login': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$login$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'logs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$logs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'phone': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$phone$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'planning': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$planning$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'sites': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$sites$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'support': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$support$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'technicien': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$technicien$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        'tickets': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$ar$2f$tickets$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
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
}),"[project]/src/locales/ar/assistant.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "مساعد STARK",
    "sub": "{{org}} · مواقعك الـ{{count}}",
    "status": "يجيب خلال ثوانٍ",
    "close": "إغلاق المساعد",
    "conversation": "المحادثة مع المساعد",
    "day": "اليوم، 21:36",
    "typing": "المساعد يكتب…",
    "inputLabel": "سؤالك",
    "inputPlaceholder": "اكتب سؤالك…",
    "send": "إرسال",
    "disclaimer": "لا ينفّذ المساعد أي إجراء نيابةً عنك ولا يرى سوى بيانات شركتك.",
    "refuse": "لا أرغب في استعمال المساعد",
    "refusedTitle": "تم تعطيل المساعد لحسابك",
    "refusedBody": "لا يُرسل أي سؤال إلى الذكاء الاصطناعي. يمكنك إعادة تفعيله في أي وقت، أو التحدث إلى شخص.",
    "reenable": "إعادة تفعيل المساعد",
    "refusedToast": "تم تعطيل المساعد: لن يُرسل أي سؤال إلى الذكاء الاصطناعي.",
    "enabledToast": "تمت إعادة تفعيل المساعد.",
    "seed": {
        "q1": "أي المواقع أنتجت أقل من المتوقع هذا الأسبوع؟",
        "q2": "أنشئ تذكرة لقربة.",
        "redacted": "[رسالة مخفية: كانت تتضمن اسمًا تقنيًا]"
    },
    "suggest": {
        "bills": "الفواتير المطلوب اعتمادها هذا الشهر؟",
        "tomorrow": "تدخّلات الغد"
    },
    "answers": {
        "underproduction": {
            "intro": "موقعان دون إنتاجهما المعتاد (30/11 – 06/12):",
            "korba": "إنذار حرج للعاكس منذ 12:33 (عطب عزل).",
            "missing": "بيانات ناقصة",
            "villa": "لا قياس منذ 11:35: الإنتاج الناقص لا يُحتسب.",
            "open": "فتح Villa Hammamet ›"
        },
        "ticket": {
            "text1": "لا أستطيع إنشاء تذكرة بنفسي. توجد تذكرة بالفعل:",
            "text2": "، حرجة، غير معيَّنة منذ ساعتين و14 دقيقة.",
            "see": "عرض التذكرة",
            "warn": "إشعار المشغّل",
            "warned": "تم إشعار المشغّل بالتذكرة TK-2026-1042."
        },
        "bills": {
            "text": "5 فواتير مقدَّرة لشهر نوفمبر جاهزة لاعتماد فريقك.",
            "open": "فتح الفواتير المطلوب اعتمادها ›"
        },
        "tomorrow": {
            "text": "لا يوجد تدخّل صيانة مبرمج غدًا (الثلاثاء 08/12). أقرب موعد في الجدول هو التشغيل التجريبي لـKiosque Soliman يوم الأربعاء 09/12.",
            "open": "فتح الجدول ›"
        },
        "status": {
            "text": "اليوم: {{ok}} قيد التشغيل، {{fault}} معطّل، {{offline}} غير متصل، {{commissioning}} قيد التشغيل التجريبي.",
            "open": "فتح قائمة المواقع ›"
        },
        "noAction": "لا أستطيع تنفيذ أي إجراء تقني ولا تعديل بياناتك: أستطيع فقط إعلامك. للتصرّف، استعمل شاشات STARK أو تحدّث إلى شخص.",
        "technical": "لا أعرض أبدًا أسماء قواعد البيانات أو الاستعلامات. اطرح سؤالك بلغة عادية.",
        "human": "للتحدث إلى فريق STARK، استعمل زر «التحدث إلى شخص» أعلى هذه النافذة.",
        "fallback": "ليست لدي معطيات موثوقة كافية للإجابة عن هذا السؤال. أعد صياغته، أو تحدّث إلى شخص."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/bills.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"الفواتير المقدّرة بانتظار المصادقة\",\"tag\":\"P2\",\"sub\":{\"admin\":\"تقديرات عملائكم. راجعوا التفاصيل ثم صادقوا أو ارفضوا.\",\"exploitant\":\"تقديرات المواقع ضمن نطاقكم. يمكنكم أيضًا إدخال REPORT لفائدة أحد العملاء.\",\"superAdmin\":\"تقديرات جميع المؤسسات على المنصّة.\"},\"filter\":{\"label\":\"تصفية التقديرات\",\"all\":\"الكل\",\"todo\":\"بانتظار المصادقة\",\"missing\":\"بيانات ناقصة\",\"done\":\"تمت المصادقة\"},\"table\":{\"caption\":\"الفواتير المقدّرة بانتظار المصادقة\",\"client\":\"العميل\",\"site\":\"الموقع\",\"org\":\"المؤسسة\",\"period\":\"الفترة\",\"amount\":\"المبلغ مع الأداءات\",\"status\":\"الحالة\",\"complete\":\"البيانات كاملة\",\"at\":\"تاريخ الاحتساب\",\"open\":\"فتح تقدير {{client}}، {{period}}\",\"emptyTitle\":\"لا توجد تقديرات لهذا المرشّح\",\"emptyHint\":\"جرّبوا «الكل» لعرض القائمة كاملة.\"},\"incomplete\":\"مبلغ غير مكتمل\",\"status\":{\"provisional\":\"◷ احتساب مؤقّت\",\"validated\":\"✓ تقدير مصادَق عليه\",\"compared\":\"⚖ تمت مقارنته بالفاتورة الفعلية\"},\"yes\":\"✓ نعم\",\"no\":\"⚠ لا\",\"footnote\":\"المبالغ محتسبة بشبكة المثال EX-2026.1 (تعريفات وهمية). التقدير الذي تنقصه قياسات لا مبلغ له ولا يمكن المصادقة عليه.\",\"drawer\":{\"aria\":\"تفاصيل التقدير\",\"readOnly\":\"للقراءة فقط\",\"missingBadge\":\"⚠ بيانات ناقصة\",\"estimation\":\"تقدير\",\"taxIncl\":\"جميع الأداءات محتسبة\",\"missingSub\":\"هناك قياسات ناقصة: لا يُحتسب أي مبلغ باستعمال أصفار.\",\"rejection\":\"رفضها {{by}} بتاريخ {{date}} : «{{reason}}»\",\"rejectionYou\":\"رفضتموها الآن : «{{reason}}»\",\"real\":\"الفاتورة الفعلية التي أدخلها العميل :\",\"kpi\":{\"import\":\"الطاقة المستوردة\",\"importSub\":\"مشتراة من الشبكة\",\"inject\":\"الطاقة المحقونة\",\"injectSub\":\"مرسلة إلى الشبكة\",\"partial\":\"جزئي : {{cov}}\",\"credit\":\"الرصيد المتاح\",\"creditSub\":\"REPORT {{rep}} + الحقن\",\"net\":\"الصافي القابل للفوترة\",\"netSub\":\"max(الاستيراد − الرصيد، 0)\",\"notComputed\":\"غير محتسب\",\"missingSub\":\"⚠ بيانات ناقصة\"},\"detail\":\"تفاصيل الاحتساب\",\"detailSub\":\"· شبكة {{grid}} (مثال وهمي) · سارية منذ {{since}}\",\"line\":{\"import\":\"الطاقة المستوردة\",\"report\":\"REPORT مصادَق عليه\",\"inject\":\"الطاقة المحقونة\",\"net\":\"الطاقة الصافية القابلة للفوترة\",\"netRule\":\"max(المستوردة − الرصيد، 0)\",\"tranche\":\"الشريحة {{n}} · من {{from}} إلى {{to}} kWh\",\"trancheLast\":\"الشريحة {{n}} · فوق {{from}} kWh\",\"trancheCalc\":\"{{kwh}} × {{price}} / kWh\",\"fixed\":\"معلوم قار (مثال)\",\"meter\":\"كراء العدّاد (مثال)\",\"tax\":\"أداء محلي (مثال) · {{rate}} / kWh\",\"subtotal\":\"المجموع الفرعي دون أداءات\",\"vat\":\"الأداء على القيمة المضافة (مثال) {{rate}} ٪\",\"total\":\"المجموع المقدّر مع الأداءات\",\"transfer\":\"REPORT للترحيل\",\"transferRule\":\"max(الرصيد − المستوردة، 0) · يُرحَّل إلى الفترة الموالية\"},\"notComputedTitle\":\"لم يُحتسب التفصيل : هناك قياسات ناقصة في هذه الفترة.\",\"gap\":\"دون قياس من {{from}} إلى {{to}}\",\"cov\":\"{{measured}} يومًا مقيسًا من أصل {{total}}\",\"reject\":\"⊘ رفض\",\"validate\":\"✓ المصادقة على التقدير\",\"cannotValidate\":\"تعذّرت المصادقة : هناك قياسات ناقصة في هذه الفترة.\",\"rejectLabel\":\"سبب الرفض (إجباري)\",\"rejectError\":\"اكتبوا سبب الرفض.\",\"cancel\":\"إلغاء\",\"confirmReject\":\"تأكيد الرفض\",\"validatedBy\":\"✓ صادق عليها {{by}}\",\"by\":\"{{name}} بتاريخ {{date}}\",\"byYou\":\"أنتم، الآن\"},\"rep\":{\"title\":\"سجلّ REPORT\",\"addForClient\":\"+ إدخال REPORT لفائدة العميل\",\"bill\":\"فاتورة من {{from}} إلى {{to}}\",\"version\":\"النسخة {{n}}\",\"none\":\"لا يوجد REPORT\",\"empty\":\"لا يوجد REPORT مسجَّل لهذا الموقع.\",\"st\":{\"pending\":\"◷ بانتظار المصادقة\",\"validated\":\"✓ مصادَق عليه\",\"rejected\":\"✕ مرفوض\",\"todo\":\"◷ يجب إدخاله\"},\"by\":{\"client\":\"أدخله {{name}} بتاريخ {{date}}\",\"clientProof\":\"أدخله {{name}} بتاريخ {{date}} · الوثيقة مرفقة\",\"exploitant\":\"أدخله المستغِلّ {{name}} بتاريخ {{date}} · «{{note}}»\",\"replaces\":\"النسخة {{v}} ({{kwh}}) استُبدلت بتاريخ {{date}} · محفوظة في السجلّ\",\"pending\":\"تصحيح أرسله {{name}} بتاريخ {{date}} · تبقى النسخة {{v}} ({{kwh}}) معتمدة إلى حين ذلك\",\"pendingFirst\":\"أرسله {{name}} بتاريخ {{date}} · لم يُحتسب بعد في الرصيد\",\"justNow\":\"تمت المصادقة الآن · يحلّ محلّ النسخة {{v}} ({{kwh}})\",\"justNowFirst\":\"تمت المصادقة الآن\",\"rejected\":\"رفضه {{by}} بتاريخ {{date}} : «{{reason}}»\",\"todoHint\":\"رصيد نوفمبر–ديسمبر لا يشمل إلا الحقن.\"},\"validate\":\"✓ المصادقة على هذا REPORT\",\"refuse\":\"رفض…\",\"refuseHint\":\"الرفض يتطلّب سببًا يُرسَل إلى العميل.\",\"refuseLabel\":\"سبب الرفض (إجباري)\",\"refuseError\":\"اكتبوا سبب الرفض.\",\"refuseCancel\":\"إلغاء\",\"refuseConfirm\":\"تأكيد الرفض\"},\"addModal\":{\"title\":\"إدخال REPORT لفائدة العميل\",\"hint\":\"يُصادَق على هذا REPORT فورًا ويُحتسب في رصيد الفترة الموالية. يرى العميل أنّ المستغِلّ أدخله مع سببكم.\",\"kwh\":\"قيمة REPORT (kWh)\",\"start\":\"بداية الفترة\",\"end\":\"نهاية الفترة\",\"note\":\"سبب الإدخال (إجباري)\",\"noteHint\":\"مثال : عميلة دون اتصال بالإنترنت، قُرئت الفاتورة عبر الهاتف.\"},\"toast\":{\"validated\":\"تمت المصادقة على التقدير · {{client}}، {{period}}\",\"rejected\":\"تم رفض التقدير · {{client}}، {{period}}\",\"reportValidated\":\"تمت المصادقة على REPORT · {{client}}، {{kwh}}\",\"reportRefused\":\"تم رفض REPORT · {{client}}، {{kwh}}. يُرسَل السبب إلى العميل.\",\"reportAdded\":\"تم تسجيل REPORT لفائدة {{client}} · {{kwh}}\"},\"form\":{\"required\":\"هذا الحقل إجباري\",\"requiredDot\":\"هذا الحقل إجباري.\",\"number\":\"أدخلوا رقمًا صحيحًا.\",\"positive\":\"يجب أن تكون القيمة أكبر من 0.\",\"date\":\"أدخلوا تاريخًا صحيحًا (يوم/شهر/سنة).\",\"datePlaceholder\":\"يوم/شهر/سنة\",\"order\":\"يجب أن تكون النهاية بعد البداية.\",\"fileSize\":\"يتجاوز هذا الملف 50 ميغابايت.\",\"fileType\":\"الصيغ المقبولة : صورة أو PDF أو فيديو.\",\"fileTypeReport\":\"الصيغ المقبولة : صورة أو PDF.\"},\"client\":{\"siteTag\":\"{{site}} · P2\",\"title\":\"فاتورتي من الستاغ\",\"lead\":\"ما يُتوقَّع أن تبلغه فاتورتكم القادمة.\",\"estimation\":\"تقدير\",\"amountLabel\":\"المبلغ المقدَّر · {{period}}\",\"amountMissingSub\":\"هناك قياسات ناقصة : لا نحتسب مبلغًا باستعمال أصفار.\",\"current\":\"الفترة الحالية · احتساب بتاريخ {{date}}\",\"simulation\":\"هذه الفاتورة محاكاة ولا تعوّض فاتورتكم الرسمية من الستاغ.\",\"periodNav\":\"فترة الفوترة\",\"prev\":\"الفترة السابقة\",\"next\":\"الفترة الموالية\",\"kpi\":{\"net\":\"الطاقة الصافية القابلة للفوترة\",\"netSub\":\"ما تبقّى للدفع\"},\"detail\":\"تفاصيل الاحتساب\",\"detailGrid\":\"الشبكة {{grid}} · سارية منذ {{since}}\",\"detailDisclaimer\":\"تعريفات مثال وهمية وليست التعريفات الرسمية للستاغ.\",\"trancheCalc\":\"{{kwh}} × {{price}}\",\"taxLabel\":\"أداء محلي (مثال)\",\"taxSub\":\"{{rate}} لكل kWh قابل للفوترة\",\"transferRule\":\"max(الرصيد − المستوردة، 0) · الفترة الموالية\",\"myReport\":\"REPORT الخاص بي\",\"add\":\"+ إضافة\",\"reportHelp\":\"REPORT هو الطاقة التي تدين بها لكم الستاغ، مكتوبة على فاتورتكم. أضيفوه ليُحتسب في رصيدكم.\",\"rv\":{\"version\":\"النسخة {{n}}\",\"validated\":\"✓ مصادَق عليه\",\"pending\":\"◷ بانتظار المصادقة\",\"rejected\":\"✕ مرفوض\",\"byExploitant\":\"⚙ أدخله المستغِلّ\",\"usedForCalc\":\"✓ مصادَق عليه · معتمدة في الاحتساب\",\"replaced\":\"⟲ استُبدلت بالنسخة {{n}}\",\"invoice\":\"رقم {{no}} · صادرة بتاريخ {{date}}\",\"proof\":\"الوثيقة : {{file}}\",\"enteredBy\":\"أدخله {{name}} بتاريخ {{date}}\",\"enteredOn\":\"أُدخل بتاريخ {{date}}\",\"keptHistory\":\"أُدخل بتاريخ {{date}} · محفوظة في السجلّ\",\"willBeReplaced\":\"أُدخل بتاريخ {{date}} · ستُستبدل إذا تمّت المصادقة على النسخة {{n}}\",\"sentToday\":\"تصحيح أُرسل اليوم على الساعة {{time}}\",\"sentOn\":\"تصحيح أُرسل بتاريخ {{date}} على الساعة {{time}}\",\"notCounted\":\"لم تُحتسب بعد : يعتمد رصيدكم النسخة {{v}} ({{kwh}}) إلى حين المصادقة.\",\"notCountedFirst\":\"لم تُحتسب بعد في رصيدكم : ستُحتسب بمجرّد المصادقة عليها.\",\"reason\":\"السبب : «{{reason}}»\",\"rejectedBy\":\"رفضه {{by}} بتاريخ {{date}}\",\"correct\":\"تصحيح\"},\"helpAria\":\"مساعدة\",\"help\":{\"title\":\"سؤال حول هذا التقدير ؟\",\"assistant\":\"اسألوا المساعد\",\"ai\":\"إجابات المساعد مولَّدة بالذكاء الاصطناعي ويجب التحقق منها قبل أي قرار.\"},\"human\":\"التحدّث إلى مختصّ\",\"assistant\":\"المساعد\",\"real\":{\"title\":\"فاتورتي الفعلية\",\"lead\":\"أدخلوا مبلغ فاتورتكم من الستاغ لمقارنته بالتقدير.\",\"compareTitle\":\"التقدير والفاتورة الفعلية\",\"estimation\":\"التقدير\",\"invoice\":\"الفاتورة الفعلية\",\"gap\":\"الفارق (الفعلي − التقدير) :\",\"proof\":\"الوثيقة : {{file}}\",\"balance\":\"حصيلة الربح / الخسارة\",\"reference\":\"المبلغ المرجعي (فاتورة الستاغ)\",\"loss\":\"↗ خسارة : دفعتم {{amount}} أكثر من التقدير\",\"gain\":\"↘ ربح : دفعتم {{amount}} أقلّ من التقدير\",\"even\":\"= لا فارق : الفاتورة الفعلية تطابق التقدير\",\"remaining\":\"REPORT المتبقّي\",\"remainingHint\":\"يُرحَّل إلى الفترة الموالية، إضافةً إلى هذه الحصيلة.\",\"amount\":\"مبلغ الفاتورة مع الأداءات\",\"start\":\"البداية\",\"end\":\"النهاية\",\"file\":\"+ صورة أو PDF أو فيديو\",\"fileMax\":\"50 ميغابايت كحدّ أقصى\",\"save\":\"حفظ ومقارنة\",\"saved\":\"تم حفظ الفاتورة الفعلية : تمت مقارنة التقدير.\",\"cannotCompare\":\"تعذّرت المقارنة : هناك قياسات ناقصة في هذه الفترة.\"},\"readOnlyBody\":\"انتهت فترة التجربة المجانية. يمكنكم الاطلاع على تقديراتكم وتصديرها، لكن لا يمكنكم إضافة أو تعديل أي شيء.\",\"readOnlyLink\":\"الاتصال بالدعم\",\"readOnlyInput\":\"الحساب للقراءة فقط : الإدخال معطَّل.\",\"toast\":{\"title\":\"تم تسجيل REPORT\",\"body\":\"بانتظار مصادقة المستغِلّ.\"},\"loadingLabel\":\"جارٍ تحميل تقديركم\",\"loadingText\":\"جارٍ احتساب تقديركم…\",\"errorTitle\":\"تعذّر عرض تقديركم\",\"errorBody\":\"الخدمة لا تستجيب حاليًا. بياناتكم لم تضِع.\",\"retry\":\"إعادة المحاولة\",\"errorCode\":\"رمز الخطأ : {{code}} · أعطوه للدعم عند الحاجة\",\"first\":{\"title\":\"تقديركم الأول قادم قريبًا\",\"body\":\"منشأتكم في الخدمة منذ {{date}}. نحتاج بضعة أيام من القياسات لاحتساب تقدير موثوق.\",\"period\":\"أول فترة فوترة\",\"measured\":\"{{measured}} أيام مقيسة من أصل {{total}}\",\"simulation\":\"هذه الفاتورة محاكاة ولن تعوّض فاتورتكم الرسمية من الستاغ.\",\"noReport\":\"لم تُدخلوا أي REPORT بعد.\",\"whereTitle\":\"أين تجدونه ؟\",\"whereBody1\":\"في آخر فاتورة من الستاغ، ابحثوا عن السطر\",\"whereReport\":\"«REPORT»\",\"whereBody2\":\" : هو الطاقة التي تدين بها لكم الستاغ. انقلوا قيمته بالـ kWh.\",\"example\":\"مثال فاتورة\",\"addFirst\":\"+ إضافة أول REPORT لي\",\"later\":\"لا فاتورة بين أيديكم ؟ يمكنكم إضافته لاحقًا.\",\"realLater\":\"يمكنكم مقارنتها بالتقدير عند انتهاء الفترة الأولى، بعد {{date}}.\"}},\"report\":{\"title\":\"إضافة REPORT\",\"lead\":\"انقلوا قيمة REPORT المكتوبة على فاتورتكم من الستاغ.\",\"kwh\":\"قيمة REPORT (kWh)\",\"start\":\"بداية الفترة\",\"end\":\"نهاية الفترة\",\"recommended\":\"موصى به\",\"invoiceNo\":\"رقم الفاتورة\",\"issuedAt\":\"تاريخ الإصدار\",\"proof\":\"وثيقة إثبات (صورة أو PDF)\",\"remove\":\"إزالة\",\"addProof\":\"+ إضافة وثيقة إثبات\",\"hint\":\"سيُحتسب REPORT في رصيدكم بعد المصادقة عليه. التصحيح ينشئ نسخة جديدة وتبقى القديمة ظاهرة.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/client.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"fab\":\"المساعد\",\"home\":{\"switcher\":\"تغيير المنشأة\",\"myInstallations\":\"منشآتي\",\"switched\":\"المنشأة المعروضة: {{name}}\",\"switcherSuffix_zero\":\"· {{count}} منشأة ▾\",\"switcherSuffix_one\":\"· {{count}} منشأة ▾\",\"switcherSuffix_two\":\"· منشأتان ▾\",\"switcherSuffix_few\":\"· {{count}} منشآت ▾\",\"switcherSuffix_many\":\"· {{count}} منشأة ▾\",\"switcherSuffix_other\":\"· {{count}} منشأة ▾\",\"greeting\":\"مرحبًا {{name}}،\",\"title1\":\"منشأتك\",\"title2\":\"تعمل بشكل جيد\",\"inService\":\"في الخدمة ·\",\"now\":\"حاليًا\",\"solarAria\":\"{{pct}} % من استهلاكك تغطيه الشمس اليوم\",\"solar\":\"شمسي\",\"share\":\"اليوم، تغطي الشمس {{pct}} % من استهلاكك.\",\"asOf\":\"على الساعة {{time}} · بعض القيم تقديرية\",\"tiles\":{\"produced\":\"أنتجته ألواحك\",\"direct\":\"استُعمل مباشرة في منزلك\",\"injected\":\"أُرسل إلى الشبكة\",\"bought\":\"اشتريته من الستاغ\"},\"bill\":\"فاتورة الستاغ التقديرية · نوفمبر–ديسمبر\",\"saving\":\"بفضل الشمس\",\"nextMaintenance\":\"الصيانة القادمة\"},\"alert\":{\"back\":\"الرئيسية\",\"badgeMinor\":\"تنبيه · طفيف\",\"badgeCritical\":\"تنبيه · حرج\",\"title\":\"منشأتك تنتج أقل من المعتاد\",\"lead\":\"منذ هذا الصباح، تنتج {{name}} حوالي 30 % أقل من يوم مشمس. الأمر ليس خطيرًا. جرّب هذه الخطوات البسيطة.\",\"meta\":\"{{date}} · {{time}} · الطلب رقم {{id}}\",\"todo\":\"ماذا أفعل؟\",\"steps\":{\"1\":{\"title\":\"انظر إلى السماء\",\"body\":\"الغيوم أو غبار الرمال يقلّلان الإنتاج. انتظر يومًا مشمسًا.\"},\"2\":{\"title\":\"تحقّق من شاشة العاكس\",\"body\":\"يجب أن يكون المؤشر أخضر. إذا كان أحمر، اختر «أحتاج إلى تقني».\"},\"3\":{\"title\":\"انظر إلى ألواحك من الأرض\",\"body\":\"قد يعيقها ظل جديد (هوائي، غسيل، شجرة). لا تصعد إلى السطح.\"},\"4\":{\"title\":\"عُد غدًا\",\"body\":\"إذا بقي الإنتاج منخفضًا يومين متتاليين، اطلب تقنيًا.\"}},\"caution\":\"لا تلمس الكابلات ولا العاكس المفتوح أبدًا.\",\"solved\":\"تم حل المشكلة\",\"needTech\":\"أحتاج إلى تقني\",\"footnote\":\"«تم حل المشكلة» يغلق طلبك. في حالة التنبيه الحرج لا يظهر هذا الزر: يتدخل تقني دائمًا.\",\"solvedToast\":\"تم حل الطلب {{id}}. شكرًا لك!\",\"techToast\":\"تم طلب تقني. سيردّ عليك المشغّل قريبًا.\",\"techAsked\":\"تم طلب تقني\",\"resolvedNotice\":\"تم حل طلبك {{id}}.\",\"seeRequests\":\"عرض طلباتي\",\"aiOff\":\"لقد عطّلت مساعد الذكاء الاصطناعي: يعالج أشخاص طلبك فقط. اطلب تقنيًا عند الحاجة.\"},\"assistant\":{\"back\":\"رجوع\",\"name\":\"مساعد STARK\",\"sub\":\"P2 · يجيب في ثوانٍ\",\"today\":\"اليوم، {{time}}\",\"suggest1\":\"هل إنتاجي طبيعي؟\",\"suggest2\":\"متى الصيانة القادمة؟\",\"question\":\"سؤالك\",\"placeholder\":\"اكتب سؤالك…\",\"send\":\"إرسال\",\"typing\":\"المساعد يكتب…\",\"log\":\"المحادثة مع المساعد\",\"suggestions\":\"أسئلة مقترحة\",\"links\":{\"facture\":\"عرض فاتورتي التقديرية\",\"maintenances\":\"عرض زيارات الصيانة\"},\"off\":\"لقد عطّلت مساعد الذكاء الاصطناعي. يعالج أشخاص طلباتك: استعمل «التحدث إلى شخص».\",\"offLink\":\"إعادة تفعيله من حسابي\",\"seed\":{\"q1\":\"لماذا انخفض إنتاجي يوم 4 ديسمبر؟\",\"a1\":\"يوم 4 ديسمبر أنتجت ألواحك <b>{{kwh}}</b>، مقابل نحو {{other}} kWh في الأيام الأخرى. كانت السماء غائمة جدًا في قليبية ذلك اليوم. لم يُسجَّل أي إنذار: اشتغلت منشأتك بشكل طبيعي.\",\"q2\":\"وفاتورتي، هل سترتفع؟\",\"a2\":\"لا، الأثر ضعيف جدًا: تبقى فاتورتك التقديرية لنوفمبر–ديسمبر في حدود <b>{{bill}}</b>.\"},\"answers\":{\"production\":\"اليوم أنتجت ألواحك <b>{{produced}}</b>. هذا طبيعي ليوم مشمس في ديسمبر. لا يوجد أي إنذار مفتوح على منشأتك.\",\"bill\":\"فاتورة الستاغ التقديرية لنوفمبر–ديسمبر هي <b>{{bill}}</b>. هذا تقدير: الفاتورة الرسمية للستاغ وحدها هي المعتمدة.\",\"maintenance\":\"صيانتك القادمة مبرمجة يوم <b>{{date}}</b>. يمكنك إضافتها إلى أجندتك أو تغيير التاريخ.\",\"noAction\":\"لا أستطيع التصرف في منشأتك: أجيب عن أسئلتك فقط. للتدخل، اطلب تقنيًا أو اضغط «التحدث إلى شخص».\",\"fallback\":\"ليست لدي إجابة عن هذا السؤال. اضغط «التحدث إلى شخص»: سيردّ عليك أحد أفراد الفريق.\"}},\"maint\":{\"sub\":\"{{name}} · P2\",\"title\":\"الصيانة\",\"next\":\"الصيانة القادمة\",\"annual\":\"صيانة سنوية\",\"preventive\":\"صيانة وقائية\",\"repair\":\"إصلاح\",\"annualDesc\":\"صيانة سنوية: تنظيف الألواح وفحص العاكس والكابلات. المدة حوالي {{duration}}.\",\"addAgenda\":\"إضافة إلى أجندتي\",\"changeDate\":\"تغيير التاريخ\",\"history\":\"السجل\",\"report\":\"التقرير\",\"notes\":{\"cleaned\":\"تم تنظيف الألواح، كل شيء طبيعي\",\"inverter\":\"أُعيد تشغيل العاكس بعد انقطاع التيار\",\"complete\":\"فحص كامل · لا توجد أي مشكلة\"},\"agendaToast\":\"تم تنزيل الموعد: افتح الملف لإضافته إلى أجندتك.\",\"dateToast\":\"تم حفظ التاريخ الجديد: {{date}}. تم إعلام المشغّل.\",\"dateHelp\":\"اختر تاريخًا ابتداءً من الغد. سيتم إعلام المشغّل.\",\"newDate\":\"التاريخ الجديد\",\"dateFuture\":\"اختر تاريخًا ابتداءً من الغد\",\"reportOf\":\"التقرير: {{title}} بتاريخ {{date}}\",\"reportTitle\":\"التقرير · {{title}}\",\"download\":\"تنزيل\",\"reportToast\":\"تم تنزيل التقرير.\",\"reports\":{\"preventive\":{\"summary\":\"تمت صيانة وقائية لمنشأتك. نُظّفت الألواح وكل شيء يعمل بشكل طبيعي.\",\"items\":[\"تنظيف الألواح\",\"فحص بصري للعاكس\",\"التحقق من الكابلات الظاهرة\",\"قراءة الإنتاج: طبيعية\"]},\"repair\":{\"summary\":\"إصلاح بعد انقطاع التيار: انطفأ العاكس وأُعيد تشغيله.\",\"items\":[\"إعادة تشغيل العاكس\",\"فحص المؤشر: أخضر\",\"عاد الإنتاج إلى وضعه الطبيعي\"]},\"annual\":{\"summary\":\"فحص كامل للمنشأة: لم تُلاحَظ أي مشكلة.\",\"items\":[\"تنظيف الألواح\",\"فحص العاكس والكابلات\",\"اختبار أجهزة الحماية\",\"قراءة الإنتاج: طبيعية\"]}}},\"requests\":{\"head\":\"{{name}} · P2\",\"title\":\"طلباتي\",\"new\":\"+ طلب جديد\",\"emptyTitle\":\"لا توجد طلبات\",\"emptyText\":\"أنشئ طلبًا للتواصل مع المشغّل.\",\"today\":\"اليوم\",\"previous\":\"الطلبات السابقة\",\"guide\":\"عرض الدليل مجددًا\",\"techRequested\":\"تم طلب تقني.\",\"status\":{\"new\":\"جديد\",\"inprogress\":\"قيد المعالجة\",\"resolved\":\"تم الحل\",\"closed\":\"مغلق\"},\"steps\":{\"new\":\"جديد\",\"guide\":\"تم إرسال الدليل\",\"assigned\":\"تم التعيين\",\"inprogress\":\"قيد المعالجة\",\"resolved\":\"تم الحل\",\"closed\":\"مغلق\"},\"notes\":{\"alertReceived\":\"تم استلام التنبيه\",\"guideSteps\":\"4 خطوات بسيطة\",\"techAssigned\":\"التقني: {{tech}}\",\"remoteAnalysis\":\"تحليل عن بُعد\",\"createdByYou\":\"أنشأتَ الطلب\",\"answered\":\"تم إرسال الرد\",\"closed\":\"تم إغلاق الطلب\",\"resolvedByYou\":\"حللتَه بنفسك\"},\"sub\":{\"answeredBy\":\"ردّ من {{org}}\",\"resolvedByYou\":\"حللتَه بنفسك\"},\"seed\":{\"production\":\"إنتاج أقل من المعتاد\",\"bill\":\"سؤال حول الفاتورة التقديرية\",\"inverter\":\"العاكس مطفأ بعد انقطاع التيار\"},\"humanTitle\":\"محادثة مع شخص\",\"stepDone\":\"منتهية\",\"stepCurrent\":\"الخطوة الحالية\",\"stepTodo\":\"قادمة\",\"created\":\"تم إنشاء الطلب {{id}}. سيتم إعلامك عند كل مرحلة.\",\"newTitle\":\"طلب جديد\",\"newHelp\":\"بخصوص {{name}}. صِف مشكلتك: سيردّ عليك شخص.\",\"category\":\"الموضوع\",\"description\":\"رسالتك\",\"descriptionPh\":\"اشرح ما تلاحظه…\",\"send\":\"إرسال الطلب\",\"categories\":{\"production\":\"إنتاج أقل من المعتاد\",\"inverter\":\"العاكس: المؤشر أو رسالة خطأ\",\"bill\":\"سؤال حول الفاتورة التقديرية\",\"other\":\"سؤال آخر\"}},\"account\":{\"language\":\"اللغة\",\"info\":\"معلوماتي\",\"password\":\"كلمة المرور\",\"sessions\":\"جلساتي\",\"download\":\"تنزيل بياناتي\",\"logout\":\"تسجيل الخروج\",\"installations_zero\":\"{{count}} منشأة\",\"installations_one\":\"{{count}} منشأة\",\"installations_two\":\"منشأتان\",\"installations_few\":\"{{count}} منشآت\",\"installations_many\":\"{{count}} منشأة\",\"installations_other\":\"{{count}} منشأة\",\"ai\":\"مساعد الذكاء الاصطناعي\",\"aiUse\":\"استخدام مساعد الذكاء الاصطناعي\",\"aiUseSub\":\"إجابات عن أسئلتك وأدلة عند حدوث تنبيه\",\"aiNote\":\"يقرأ المساعد قياسات منشأتك وطلباتك. لا يرى العملاء الآخرين. إذا عطّلته، يعالج أشخاص طلباتك فقط.\",\"aiMore\":\"المزيد عن الذكاء الاصطناعي وبياناتي\",\"aiMoreTitle\":\"الذكاء الاصطناعي وبياناتي\",\"aiFacts\":{\"1\":\"يقرأ قياسات منشأتك (الإنتاج والاستهلاك) وطلباتك.\",\"2\":\"لا يرى أبدًا بيانات العملاء الآخرين.\",\"3\":\"يجيب فقط: لا يتحكم في منشأتك ولا يغيّر فيها شيئًا.\",\"4\":\"كل إجابة تحمل عبارة «مُولَّد بالذكاء الاصطناعي» ويجب التحقق منها.\"},\"aiOnToast\":\"تم تفعيل مساعد الذكاء الاصطناعي.\",\"aiOffToast\":\"تم تعطيل مساعد الذكاء الاصطناعي: يعالج أشخاص طلباتك.\",\"notifications\":\"الإشعارات\",\"notifAlerts\":\"تنبيهات منشأتي\",\"notifBill\":\"الفاتورة التقديرية متاحة\",\"notifMonthly\":\"الحصيلة الشهرية بالبريد الإلكتروني\",\"nav\":\"حسابي\",\"exportHelp\":\"تتلقى ملفًا يحتوي البيانات التي تختارها أدناه. يمكنك طلبه في أي وقت.\",\"exportWhat\":\"البيانات المراد تضمينها\",\"exportParts\":{\"measures\":\"قياسات الطاقة الخاصة بي\",\"requests\":\"طلباتي\",\"profile\":\"معلومات حسابي\"},\"exportBtn\":\"تنزيل\",\"exportDone\":\"تم تنزيل بياناتك.\",\"exportAudit\":\"يُسجَّل كل تنزيل في سجل التدقيق.\"},\"sessions\":{\"places\":{\"kelibia\":\"قليبية\",\"nabeul\":\"نابل\",\"tunis\":\"تونس\"}},\"names\":{\"rania\":\"رانيا\",\"dar-kelibia\":\"دار قليبية\",\"atelier-kelibia\":\"ورشة قليبية\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/common.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"app\":{\"name\":\"STARK للطاقة المتجددة\",\"tagline\":\"طاقة متجددة\"},\"roles\":{\"superAdmin\":\"المشرف العام\",\"admin\":\"مسؤول العميل\",\"exploitant\":\"المستغِل\",\"installateur\":\"المُركِّب\",\"technicien\":\"التقني\",\"client\":\"الحريف\",\"platform\":\"المنصة\"},\"nav\":{\"super-admin\":{\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"organisations\":\"المؤسسات\",\"sources\":\"مصادر القياس\",\"bills\":\"الفواتير التقديرية\",\"referentials\":\"المراجع\",\"support\":\"الدعم من المستوى 2\",\"ai\":\"الذكاء الاصطناعي والمناولون\",\"access\":\"سجل الدخول\",\"audit\":\"سجل التدقيق\"},\"admin\":{\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"tickets\":\"التذاكر والإنذارات\",\"interventions\":\"التدخلات\",\"planning\":\"جدول التشغيل والصيانة\",\"bills\":\"فواتير للمصادقة\",\"reports\":\"التقارير\",\"support\":\"الدعم\",\"ai\":\"ذكاء مؤسستي الاصطناعي\",\"access\":\"سجل الدخول\",\"audit\":\"سجل التدقيق\",\"organisation\":\"مؤسستي\",\"explorer\":\"مستكشف البيانات\"},\"exploitant\":{\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"team\":\"فريقي\",\"tickets\":\"التذاكر والإنذارات\",\"interventions\":\"التدخلات\",\"planning\":\"جدول التشغيل والصيانة\",\"mesValidation\":\"المصادقة على التشغيل\",\"bills\":\"فواتير للمصادقة\",\"dataControl\":\"مراقبة البيانات\",\"reports\":\"التقارير\",\"access\":\"سجل الدخول\",\"support\":\"الدعم\"},\"installateur\":{\"dashboard\":\"لوحة القيادة\",\"clients\":\"حرفائي\",\"sites\":\"المواقع\",\"commissioning\":\"التشغيل\",\"tickets\":\"التذاكر\",\"planning\":\"الجدول\",\"energy\":\"الطاقة\",\"reports\":\"التقارير\",\"support\":\"الدعم\"},\"technicien\":{\"today\":\"اليوم\",\"alarms\":\"الإنذارات\",\"planning\":\"الجدول\",\"sites\":\"المواقع\",\"more\":\"المزيد\"},\"client\":{\"home\":\"الرئيسية\",\"energy\":\"الطاقة\",\"bill\":\"الفاتورة\",\"requests\":\"الطلبات\",\"account\":\"الحساب\"},\"mainMenu\":\"القائمة الرئيسية\",\"navigation\":\"التنقل\",\"skip\":\"انتقل إلى المحتوى\",\"expert\":{}},\"header\":{\"live\":\"مباشر\",\"expertMode\":\"الوضع المتقدم\",\"beta\":\"تجريبي\",\"expertEnable\":\"تفعيل الوضع المتقدم\",\"expertDisable\":\"الوضع المتقدم مفعّل. العودة إلى الوضع البسيط\",\"expertOnToast\":\"تم تفعيل الوضع المتقدم: مستكشف البيانات متاح.\",\"expertOffToast\":\"تمت العودة إلى الوضع البسيط.\",\"language\":\"اللغة: {{lang}}. تغيير اللغة\",\"languageMenu\":\"اختر اللغة\",\"languageSaved\":\"تم حفظ اللغة: {{lang}}\",\"languageRules\":\"قواعد اللغة واتجاه الكتابة\",\"notifications\":\"الإشعارات\",\"notificationsUnread_one\":\"الإشعارات، {{count}} غير مقروء\",\"notificationsUnread_other\":\"الإشعارات، {{count}} غير مقروءة\",\"notificationsNone\":\"الإشعارات، لا شيء غير مقروء\",\"markAllRead\":\"تعليم الكل كمقروء\",\"all\":\"الكل\",\"unread\":\"غير المقروءة ({{count}})\",\"seeAllAlerts\":\"عرض كل التنبيهات\",\"notificationSettings\":\"إعدادات الإشعارات\",\"noNotifications\":\"لا توجد إشعارات حاليًا.\",\"noUnread\":\"تمت قراءة كل شيء.\",\"account\":\"قائمة حساب {{name}}\",\"signOut\":\"تسجيل الخروج\",\"signedOut\":\"تم تسجيل خروجك.\",\"demoStates\":\"حالات الصفحة (عرض تجريبي)\",\"resetData\":\"إعادة تعيين البيانات التجريبية\",\"resetDone\":\"تمت إعادة تعيين البيانات التجريبية.\",\"allOrgs\":\"كل المؤسسات\",\"org\":\"المؤسسة\",\"orgPicker\":\"تغيير المؤسسة: {{org}}\",\"trial_one\":\"فترة تجريبية: يتبقى {{count}} يوم\",\"trial_other\":\"فترة تجريبية: تتبقى {{count}} أيام\",\"readOnlyBadge\":\"حساب للقراءة فقط\",\"dateAria\":\"تاريخ اليوم\",\"openMenu\":\"فتح القائمة\",\"assistant\":\"مساعد STARK\"},\"banner\":{\"lastDayTitle\":\"اليوم الأخير من الفترة التجريبية.\",\"lastDayBody\":\"بدون تفعيل، سيصبح حسابك للقراءة فقط غدًا.\",\"daysTitle\":\"فترة تجريبية مجانية.\",\"daysBody_one\":\"يتبقى {{count}} يوم قبل التحول إلى القراءة فقط.\",\"daysBody_other\":\"تتبقى {{count}} أيام قبل التحول إلى القراءة فقط.\",\"readOnlyTitle\":\"حساب للقراءة فقط.\",\"readOnlyBody\":\"يمكنك الاطلاع على بياناتك وتصديرها لكن لا يمكنك تعديل أي شيء. وحدها STARK تستطيع تغيير هذه الحالة؛ راسلوا الدعم.\",\"contact\":\"تواصل مع STARK ›\"},\"readOnly\":\"حساب للقراءة فقط\",\"actions\":{\"export\":\"تصدير\",\"cancel\":\"إلغاء\",\"save\":\"حفظ\",\"confirm\":\"تأكيد\",\"close\":\"إغلاق\",\"search\":\"بحث\",\"retry\":\"إعادة المحاولة\",\"back\":\"رجوع\",\"next\":\"التالي\",\"previous\":\"السابق\",\"apply\":\"تطبيق\",\"reset\":\"إعادة تعيين\",\"moreActions\":\"إجراءات {{name}}\",\"open\":\"فتح\",\"all\":\"الكل\",\"yes\":\"نعم\",\"no\":\"لا\",\"done\":\"تم.\",\"saved\":\"تم حفظ التعديلات.\",\"loading\":\"جارٍ التحميل…\"},\"export\":{\"csv\":\"CSV\",\"excel\":\"Excel (.xlsx)\",\"pdf\":\"PDF\",\"csvHint\":\"بيانات خام، الفاصل « ; »\",\"excelHint\":\"جدول منسّق\",\"pdfHint\":\"مستند جاهز للمشاركة\",\"note\":\"يتبع التصدير مرشحاتكم ونطاقكم. القياس المفقود يبقى خلية فارغة وليس 0. يُسجَّل التصدير في سجل التدقيق.\",\"csvDone\":\"تم تنزيل ملف CSV: {{file}}\",\"serverPrepared\":\"يُعدّ الخادم ملف {{format}}: سيصلكم الملف بمجرد أن يصبح جاهزًا.\"},\"table\":{\"rows\":\"{{from}}–{{to}} من {{total}}\",\"sortBy\":\"الترتيب حسب {{col}}\",\"prevPage\":\"الصفحة السابقة\",\"nextPage\":\"الصفحة التالية\",\"page\":\"الصفحة {{n}}\",\"empty\":\"لا توجد نتائج لهذا المرشح\",\"emptyHint\":\"جرّبوا «الكل» لعرض القائمة كاملة.\",\"search\":\"بحث\",\"missing\":\"بيانات مفقودة\"},\"form\":{\"required\":\"هذا الحقل إلزامي\",\"email\":\"أدخلوا عنوان بريد إلكتروني صالحًا\",\"minLength\":\"{{count}} أحرف على الأقل\",\"number\":\"أدخلوا رقمًا صالحًا\",\"positive\":\"يجب أن تكون القيمة أكبر من 0\",\"phone\":\"أدخلوا رقم هاتف صالحًا\",\"reason\":\"السبب إلزامي\",\"errorsSummary_one\":\"{{count}} حقل يحتاج إلى تصحيح\",\"errorsSummary_other\":\"{{count}} حقول تحتاج إلى تصحيح\"},\"ai\":{\"generated\":\"مُولَّد بالذكاء الاصطناعي\",\"verify\":\"يجب التحقق منه قبل أي قرار\",\"human\":\"التحدث إلى شخص\",\"humanDone\":\"تم تحويل طلبكم إلى فريق STARK. سيردّ عليكم شخص.\",\"noAction\":\"لا ينفّذ المساعد أي إجراء تقني نيابةً عنكم.\"},\"pwa\":{\"title\":\"تثبيت التطبيق\",\"body\":\"أضيفوا STARK إلى الشاشة الرئيسية لفتحه كتطبيق.\",\"install\":\"تثبيت التطبيق\",\"later\":\"لاحقًا\",\"ios\":\"على آيفون: اضغطوا مشاركة ثم «إضافة إلى الشاشة الرئيسية».\",\"installed\":\"تم تثبيت التطبيق.\"},\"offline\":{\"title\":\"أنتم غير متصلين\",\"body\":\"تبقى الصفحات المفتوحة سابقًا متاحة. لا يتم حفظ البيانات الشخصية دون اتصال: أعيدوا الاتصال لعرضها.\",\"retry\":\"إعادة المحاولة\",\"login\":\"الانتقال إلى تسجيل الدخول\"},\"notFound\":{\"title\":\"الصفحة غير موجودة\",\"body\":\"هذه الصفحة غير موجودة أو غير متاحة لدوركم.\",\"home\":\"العودة إلى تسجيل الدخول\"},\"states\":{\"default\":\"العرض العادي\",\"empty\":\"فارغ (أول مرة)\",\"loading\":\"جارٍ التحميل\",\"error\":\"خطأ\",\"readOnly\":\"حساب للقراءة فقط\",\"waiting\":\"في انتظار المصادقة\",\"compared\":\"مقارنة بالفاتورة الفعلية\",\"org\":\"اختيار المؤسسة\"},\"titles\":{\"newOrganisation\":\"إنشاء مؤسسة\",\"organisation\":\"ملف المؤسسة\",\"siteFile\":\"ملف الموقع\",\"newSite\":\"إنشاء موقع\",\"intervention\":\"التدخل\",\"explorer\":\"مستكشف البيانات\",\"expertRules\":\"الوضع المتقدم\",\"languages\":\"اللغات واتجاه الكتابة\",\"addReport\":\"إضافة رصيد مُرحَّل (REPORT)\",\"maintenances\":\"الصيانة\",\"alert\":\"تنبيه\",\"assistant\":\"المساعد\"},\"notif\":{\"critical\":{\"title\":\"إنذار حرج · Maison Korba\",\"text\":\"عطل عزل في العاكس. التذكرة غير مسندة.\",\"when\":\"منذ ساعتين و14 دقيقة\"},\"offline\":{\"title\":\"Villa Hammamet غير متصل\",\"text\":\"لا قياسات منذ 11:35. تدخل اليوم 14:00.\",\"when\":\"منذ 3 ساعات\"},\"bills\":{\"title\":\"5 فواتير للمصادقة\",\"text\":\"الفواتير التقديرية لشهر نوفمبر جاهزة.\",\"when\":\"اليوم، 06:00\"},\"mes\":{\"title\":\"تمت المصادقة على التشغيل\",\"text\":\"Atelier Menzel Temime، من طرف Med Trabelsi.\",\"when\":\"أمس، 11:15\"},\"support\":{\"title\":\"ردّ دعم STARK\",\"text\":\"تمت معالجة طلبكم SUP-2026-0185.\",\"when\":\"أمس، 17:30\"},\"trials\":{\"title\":\"فترات تجريبية للمتابعة\",\"text\":\"تنتهي الفترة التجريبية لـ4 مؤسسات خلال 5 أيام، منها Cap Bon Énergie غدًا.\",\"when\":\"اليوم، 08:00\"},\"source\":{\"title\":\"مصدر قياس معطّل\",\"text\":\"لم يستجب مصدر منذ 11:35 (Villa Hammamet).\",\"when\":\"منذ 3 ساعات\"},\"support2\":{\"title\":\"طلب دعم من المستوى 2\",\"text\":\"تم تصعيد طلب من طرف Cap Bon Énergie.\",\"when\":\"أمس، 17:30\"},\"clientBill\":{\"title\":\"تقديركم جاهز\",\"text\":\"فاتورة STEG التقديرية لنوفمبر–ديسمبر.\",\"when\":\"اليوم، 06:00\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/energy.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"series\":{\"production\":\"الإنتاج\",\"consumption\":\"الاستهلاك\",\"selfConsumption\":\"الاستهلاك الذاتي\",\"injection\":\"الضخّ في الشبكة\",\"stegSupplement\":\"تكملة الستاغ\",\"bilan\":\"الحصيلة\",\"bill\":\"الفاتورة التقديرية\",\"quality\":\"جودة البيانات\"},\"analysis\":{\"title\":\"الطاقة\",\"step1\":\"الإجراء\",\"step2\":\"التصفية\",\"step3\":\"الطور\",\"sites\":\"المواقع\",\"allSites\":\"كل مواقعي ({{count}})\",\"period\":\"الفترة\",\"timeStep\":\"الخطوة الزمنية\",\"step_day\":\"يوم\",\"step_week\":\"أسبوع\",\"allPhases\":\"كل الأطوار\",\"phase\":\"الطور {{n}}\"},\"kpi\":{\"complete\":\"فترة كاملة\",\"ofProduction\":\"{{pct}} % من الإنتاج\",\"toGrid\":\"نحو الشبكة\",\"fromGrid\":\"مُشترى من الشبكة\",\"incomplete_zero\":\"غير مكتمل: لا أيام ناقصة\",\"incomplete_one\":\"غير مكتمل: يوم واحد ناقص\",\"incomplete_two\":\"غير مكتمل: يومان ناقصان\",\"incomplete_few\":\"غير مكتمل: {{count}} أيام ناقصة\",\"incomplete_many\":\"غير مكتمل: {{count}} يومًا ناقصًا\",\"incomplete_other\":\"غير مكتمل: {{count}} يوم ناقص\",\"sites_zero\":\"لا مواقع\",\"sites_one\":\"موقع واحد\",\"sites_two\":\"موقعان\",\"sites_few\":\"{{count}} مواقع\",\"sites_many\":\"{{count}} موقعًا\",\"sites_other\":\"{{count}} موقع\"},\"chart\":{\"titleBilan\":\"الإنتاج والاستهلاك {{by}}\",\"titleSingle\":\"{{metric}} {{by}}\",\"by_hour\":\"في الساعة\",\"by_day\":\"في اليوم\",\"by_week\":\"في الأسبوع\",\"by_month\":\"في الشهر\",\"ariaRange\":\"، من {{from}} إلى {{to}}\",\"incomplete\":\"غير مكتمل\",\"missingDay\":\"بيانات ناقصة\",\"missingShort\":\"بيانات ناقصة\",\"legendNote\":\"العمود الأيسر: الإنتاج (استهلاك ذاتي + ضخّ). العمود الأيمن: الاستهلاك (استهلاك ذاتي + تكملة الستاغ).\",\"siteMissingPhase\":\"في {{date}}، لم يرسل {{site}} أي قياس للطور {{phase}}: مجموع اليوم غير مكتمل.\"},\"table\":{\"title\":\"حسب الموقع\",\"site\":\"الموقع\",\"data\":\"البيانات\"},\"status\":{\"complete\":\"كاملة\",\"missing\":\"بيانات ناقصة\",\"estimated\":\"تقديرية\",\"na\":\"طور غير موجود\"},\"csv\":{\"period\":\"الفترة\",\"status\":\"الحالة\",\"complete\":\"كاملة\",\"missing\":\"بيانات ناقصة\",\"incomplete\":\"غير مكتملة\",\"estimated\":\"تقديرية\"},\"export\":{\"excelHint\":\"جدول منسّق، ورقة لكل موقع\",\"pdfHint\":\"نسخة قابلة للطباعة\"},\"period\":{\"weekOf\":\"أسبوع {{from}} إلى {{to}}\",\"range\":\"من {{from}} إلى {{to}}\",\"ongoing\":\"(جارٍ)\",\"month01\":\"يناير {{year}}\",\"month02\":\"فبراير {{year}}\",\"month03\":\"مارس {{year}}\",\"month04\":\"أبريل {{year}}\",\"month05\":\"ماي {{year}}\",\"month06\":\"جوان {{year}}\",\"month07\":\"جويلية {{year}}\",\"month08\":\"أوت {{year}}\",\"month09\":\"سبتمبر {{year}}\",\"month10\":\"أكتوبر {{year}}\",\"month11\":\"نوفمبر {{year}}\",\"month12\":\"ديسمبر {{year}}\"},\"states\":{\"emptyTitle\":\"لا توجد قياسات للعرض\",\"emptyText\":\"لا يوجد أي موقع ضمن نطاقك حاليًا.\",\"errorTitle\":\"تعذّر تحميل بيانات الطاقة\",\"errorText\":\"أعد المحاولة بعد قليل. لم يتم تعديل أي بيانات.\",\"retry\":\"إعادة المحاولة\",\"loading\":\"جارٍ تحميل بيانات الطاقة\",\"noMeasureTitle\":\"لا توجد قياسات في هذه الفترة\",\"noMeasureText\":\"لا تُحتسب الفترات الخالية من القياسات صفرًا أبدًا.\",\"noMeasurePhase\":\"هذا الطور غير موجود في المواقع المحددة (تركيب أحادي الطور).\"},\"sa\":{\"title\":\"التحليل الطاقي\",\"step1\":\"ماذا تريد أن تحلّل؟\",\"step2\":\"لأي نطاق ولأي فترة؟\",\"org\":\"المؤسسة\",\"client\":\"الحريف\",\"site\":\"الموقع\",\"equipment\":\"المعدّة\",\"allClients\":\"كل الحرفاء\",\"allSites\":\"كل المواقع\",\"eq_all\":\"كل المعدّات\",\"eq_inverter\":\"العاكس\",\"eq_meter\":\"العدّاد\",\"kind_day\":\"يوم\",\"kind_week\":\"أسبوع\",\"kind_month\":\"شهر\",\"kind_year\":\"سنة\",\"kind_custom\":\"مخصّص\",\"periodKind\":\"نوع الفترة\",\"reset\":\"إعادة التعيين\",\"from\":\"من\",\"to\":\"إلى\",\"total\":\"المجموع\",\"tri\":\"(موقع ثلاثي الأطوار)\",\"mono\":\"(موقع أحادي الطور)\",\"manySites\":\"(عدة مواقع)\",\"prevPeriod\":\"الفترة السابقة\",\"nextPeriod\":\"الفترة التالية\",\"vs_day\":\"مقابل اليوم السابق\",\"vs_week\":\"مقابل الأسبوع السابق\",\"vs_month\":\"مقابل الشهر السابق\",\"vs_year\":\"مقابل السنة السابقة\",\"vs_period\":\"مقابل الفترة السابقة\",\"noDelta\":\"المقارنة غير متاحة\",\"partialCompare\":\"المقارنة على الأيام المقاسة\",\"selfRate\":\"نسبة الاستهلاك الذاتي {{pct}} %\",\"coverRate\":\"نسبة التغطية {{pct}} %\",\"injectionGrid\":\"الضخّ في الشبكة\",\"chartAria\":\"الطاقة، {{range}}\",\"chartNote\":\"الحصيلة: العمود الأيسر = الإنتاج (استهلاك ذاتي + ضخّ) · العمود الأيمن = الاستهلاك (استهلاك ذاتي + تكملة الستاغ). انقر على عنصر في المفتاح لإخفاء سلسلة.\",\"howTitle\":\"كيف تُحسب هذه القيم؟\",\"howText\":\"لكل موقع ولكل ربع ساعة: الاستهلاك الذاتي = الأصغر بين الإنتاج والاستهلاك · الضخّ = فائض الإنتاج · تكملة الستاغ = الاستهلاك غير المغطّى بالطاقة الشمسية. الفترات بلا قياس لا تُحتسب صفرًا أبدًا.\",\"billTitle\":\"الفاتورة التقديرية\",\"billText\":\"تتوفر الفاتورة التقديرية في «الفواتير التقديرية» (المرحلة P2).\",\"billOpen\":\"فتح الفواتير التقديرية\",\"noSiteTitle\":\"لا يوجد موقع في هذا النطاق\",\"noSiteText\":\"اختر مؤسسة أو حريفًا آخر.\",\"missingBadge_hour_zero\":\"⚠ بيانات ناقصة · لا شيء من {{total}}\",\"missingBadge_hour_one\":\"⚠ بيانات ناقصة · ساعة واحد من {{total}}\",\"missingBadge_hour_two\":\"⚠ بيانات ناقصة · ساعتان من {{total}}\",\"missingBadge_hour_few\":\"⚠ بيانات ناقصة · {{count}} ساعات من {{total}}\",\"missingBadge_hour_many\":\"⚠ بيانات ناقصة · {{count}} ساعة من {{total}}\",\"missingBadge_hour_other\":\"⚠ بيانات ناقصة · {{count}} ساعة من {{total}}\",\"missingBadge_day_zero\":\"⚠ بيانات ناقصة · لا شيء من {{total}}\",\"missingBadge_day_one\":\"⚠ بيانات ناقصة · يوم واحد من {{total}}\",\"missingBadge_day_two\":\"⚠ بيانات ناقصة · يومان من {{total}}\",\"missingBadge_day_few\":\"⚠ بيانات ناقصة · {{count}} أيام من {{total}}\",\"missingBadge_day_many\":\"⚠ بيانات ناقصة · {{count}} يومًا من {{total}}\",\"missingBadge_day_other\":\"⚠ بيانات ناقصة · {{count}} يوم من {{total}}\",\"missingBadge_month_zero\":\"⚠ بيانات ناقصة · لا شيء من {{total}}\",\"missingBadge_month_one\":\"⚠ بيانات ناقصة · شهر واحد من {{total}}\",\"missingBadge_month_two\":\"⚠ بيانات ناقصة · شهران من {{total}}\",\"missingBadge_month_few\":\"⚠ بيانات ناقصة · {{count}} أشهر من {{total}}\",\"missingBadge_month_many\":\"⚠ بيانات ناقصة · {{count}} شهرًا من {{total}}\",\"missingBadge_month_other\":\"⚠ بيانات ناقصة · {{count}} شهر من {{total}}\"},\"client\":{\"title\":\"طاقتي\",\"step1\":\"ماذا تريد أن ترى؟\",\"step2\":\"في أي فترة؟\",\"step3\":\"الطور\",\"action_production\":\"الإنتاج\",\"action_consumption\":\"الاستهلاك\",\"action_selfConsumption\":\"المستعمل في منزلك\",\"action_injection\":\"المرسل إلى الشبكة\",\"action_stegSupplement\":\"المشترى من الستاغ\",\"action_bilan\":\"الحصيلة\",\"action_bill\":\"الفاتورة التقديرية\",\"action_quality\":\"جودة البيانات\",\"hint_production\":\"ما أنتجته ألواحك.\",\"hint_consumption\":\"ما استعمله منزلك.\",\"hint_selfConsumption\":\"حصة الشمس المستعملة مباشرة في منزلك (استهلاك ذاتي).\",\"hint_injection\":\"الفائض الذي لم تستعمله، المرسل إلى شبكة الستاغ (ضخّ).\",\"hint_stegSupplement\":\"ما كان ينقص عندما لا تكفي الشمس (تكملة الستاغ).\",\"hint_bilan\":\"على اليسار ما أنتجته، وعلى اليمين ما استهلكته، ومن أين تأتي كل حصة.\",\"hint_bill\":\"فاتورتك من الستاغ مقدّرة مع الطاقة الشمسية.\",\"hint_quality\":\"الأيام التي تنقص فيها القياسات أو تكون مقدّرة.\",\"legend_production\":\"الإنتاج\",\"legend_consumption\":\"الاستهلاك\",\"legend_selfConsumption\":\"المستعمل في منزلك\",\"legend_injection\":\"المرسل إلى الشبكة\",\"legend_stegSupplement\":\"المشترى من الستاغ\",\"legend_quality\":\"القياسات المستلمة\",\"kind_day\":\"يوم\",\"kind_week\":\"أسبوع\",\"kind_month\":\"شهر\",\"kind_year\":\"سنة\",\"kind_custom\":\"أخرى\",\"from\":\"من\",\"to\":\"إلى\",\"mono\":\"التفصيل حسب الطور: غير متاح، تركيبك أحادي الطور.\",\"prev_day\":\"اليوم السابق\",\"prev_week\":\"الأسبوع السابق\",\"prev_month\":\"الشهر السابق\",\"prev_year\":\"السنة السابقة\",\"prev_custom\":\"الفترة السابقة\",\"next_day\":\"اليوم التالي\",\"next_week\":\"الأسبوع التالي\",\"next_month\":\"الشهر التالي\",\"next_year\":\"السنة التالية\",\"next_custom\":\"الفترة التالية\",\"vs_day\":\"مقابل أمس\",\"vs_week\":\"مقابل الأسبوع الماضي\",\"vs_month\":\"مقابل الشهر الماضي\",\"vs_year\":\"مقابل السنة الماضية\",\"vs_period\":\"مقابل الفترة الماضية\",\"ofProduction\":\"{{pct}} % من إنتاجك\",\"sunCover\":\"الشمس: {{pct}} % من احتياجاتك\",\"tileProduced\":\"المنتَج\",\"tileUsed\":\"المستعمل في منزلك\",\"tileSent\":\"المرسل إلى الشبكة\",\"tileBought\":\"المشترى من الستاغ\",\"estimated\":\"مقدّر\",\"produced\":\"منتَج\",\"consumed\":\"مستهلَك\",\"estimatedNote\":\"الخط المتقطع: قيم مقدّرة ({{days}})\",\"chartTitle\":\"رسم طاقتك\",\"chartAria\":\"طاقتك، {{range}}\",\"billTitle\":\"الفاتورة التقديرية\",\"billText\":\"فاتورتك من الستاغ مقدّرة مع الطاقة الشمسية.\",\"billOpen\":\"عرض فاتورتي\",\"assistant\":\"المساعد\",\"emptyTitle\":\"لا يوجد موقع مرتبط بحسابك\",\"emptyText\":\"اتصل بالمركّب لرؤية طاقتك.\"},\"explorer\":{\"title\":\"مستكشف البيانات\",\"titleShort\":\"المستكشف\",\"beta\":\"تجريبي\",\"lead\":\"اختر موقعًا وقياسات وفترة لعرض القيم التفصيلية للعدّادات.\",\"feedback\":\"إبداء رأيي في النسخة التجريبية\",\"feedbackToast\":\"شكرًا! سيصل رأيك إلى فريق STARK.\",\"build\":\"إنشاء العرض\",\"source\":\"المصدر\",\"site\":\"الموقع\",\"equipment\":\"المعدّة\",\"allEquipment\":\"كل المعدّات\",\"tri\":\"ثلاثي الأطوار\",\"mono\":\"أحادي الطور\",\"triShort\":\"ثلاثي الأطوار\",\"monoShort\":\"أحادي الطور\",\"measures\":\"القياسات\",\"limits\":\"{{curves}} منحنيات من {{maxCurves}} · {{units}} وحدات من {{maxUnits}}\",\"searchMeasure\":\"البحث عن قياس\",\"limitReached\":\"بلغتَ الحد: 6 منحنيات ووحدتان كحد أقصى\",\"phase\":\"الطور\",\"monoNote\":\"تركيب أحادي الطور: لا تفصيل حسب الطور.\",\"aggregation\":\"التجميع\",\"stepLabel\":\"الخطوة\",\"auto\":\"تلقائي\",\"function\":\"الدالة\",\"stepAdjusted\":\"الخطوة المطبّقة: {{step}}\",\"period\":\"الفترة\",\"prev\":\"الفترة السابقة\",\"next\":\"الفترة التالية\",\"display\":\"العرض\",\"chart\":\"رسم بياني\",\"table\":\"جدول\",\"compare\":\"المقارنة بالفترة السابقة\",\"compareNote\":\"المنحنيات الباهتة المنقّطة: الفترة السابقة.\",\"refresh\":\"التحديث\",\"live\":\"مباشر\",\"paused\":\"متوقف مؤقتًا\",\"myViews\":\"عروضي\",\"noViews\":\"لا يوجد عرض محفوظ\",\"copyLink\":\"نسخ الرابط\",\"saveView\":\"حفظ العرض\",\"saveTitle\":\"حفظ العرض\",\"saveSub\":\"ستجده لاحقًا في «عروضي».\",\"viewName\":\"اسم العرض\",\"nameRequired\":\"الاسم إلزامي\",\"cancel\":\"إلغاء\",\"viewSaved\":\"تم حفظ العرض «{{name}}»\",\"viewLoaded\":\"تم تحميل العرض «{{name}}»\",\"linkCopied\":\"تم نسخ الرابط\",\"csvTime\":\"التاريخ والوقت\",\"at\":\"في {{when}}\",\"noValue\":\"لا توجد قيمة في الفترة\",\"min\":\"الأدنى\",\"max\":\"الأقصى\",\"avg\":\"المتوسط\",\"missingPct\":\"الناقص: {{pct}} %\",\"missingBadge\":\"⚠ بيانات ناقصة\",\"resetZoom\":\"إعادة تعيين التكبير\",\"chartAria\":\"منحنيات {{site}}، {{range}}، وفترات البيانات الناقصة مظلّلة\",\"tableTitle\":\"القيم التفصيلية\",\"pickTitle\":\"اختر قياسًا واحدًا على الأقل\",\"pickText\":\"حدّد قياسات على اليمين لعرض المنحنيات.\",\"noSiteTitle\":\"لا يوجد موقع متاح\",\"noSiteText\":\"لا يوجد موقع من نطاقك متاح في المستكشف.\",\"settings\":\"الإعدادات\",\"cards\":\"آخر القيم\",\"close\":\"إغلاق\",\"onlyAssigned\":\"فقط المواقع المسندة إليك لدى {{org}}\",\"countOf\":\"{{n}} من {{max}}\",\"showResult\":\"عرض النتيجة\",\"step_1m\":\"دقيقة\",\"step_5m\":\"5 دقائق\",\"step_15m\":\"15 دقيقة\",\"step_1h\":\"ساعة\",\"step_4h\":\"4 ساعات\",\"step_1d\":\"يوم\",\"refresh_off\":\"معطّل\",\"refresh_30s\":\"30 ثانية\",\"refresh_1m\":\"دقيقة\",\"refresh_5m\":\"5 دقائق\",\"kind_hour\":\"آخر ساعة\",\"kind_24h\":\"24 ساعة\",\"kind_7d\":\"7 أيام\",\"kind_30d\":\"30 يومًا\",\"kind_12m\":\"12 شهرًا\",\"kind_custom\":\"مخصّص\",\"fn_default\":\"حسب القياس\",\"fn_avg\":\"المتوسط\",\"fn_min\":\"الأدنى\",\"fn_max\":\"الأقصى\",\"fn_sum\":\"المجموع\",\"fn_last\":\"آخر قيمة\",\"measure\":{\"acPower\":\"القدرة المتناوبة\",\"dayEnergy\":\"طاقة اليوم\",\"totalEnergy\":\"الطاقة الإجمالية\",\"activePower\":\"القدرة الفعّالة\",\"cumulatedEnergy\":\"الطاقة التراكمية\",\"voltage\":\"الجهد\",\"current\":\"التيار\",\"frequency\":\"التواتر\",\"powerFactor\":\"معامل القدرة\"},\"group\":{\"inverter\":\"العاكس\",\"meter\":\"العدّاد\"},\"groupHead\":{\"inverter\":\"العاكس · Growatt\",\"meter\":\"العدّاد · PZEM\"},\"curves_zero\":\"لا منحنيات\",\"curves_one\":\"منحنى واحد\",\"curves_two\":\"منحنيان\",\"curves_few\":\"{{count}} منحنيات\",\"curves_many\":\"{{count}} منحنى\",\"curves_other\":\"{{count}} منحنى\"},\"lead\":{\"admin_zero\":\"تحليل موقعك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"admin_one\":\"تحليل موقعك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"admin_two\":\"تحليل موقعيك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"admin_few\":\"تحليل مواقعك الـ{{count}}. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"admin_many\":\"تحليل مواقعك الـ{{count}}. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"admin_other\":\"تحليل مواقعك الـ{{count}}. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"exploitant_zero\":\"تحليل المواقع ضمن نطاقك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"exploitant_one\":\"تحليل الموقع ضمن نطاقك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"exploitant_two\":\"تحليل الموقعين ضمن نطاقك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"exploitant_few\":\"تحليل المواقع الـ{{count}} ضمن نطاقك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"exploitant_many\":\"تحليل المواقع الـ{{count}} ضمن نطاقك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"exploitant_other\":\"تحليل المواقع الـ{{count}} ضمن نطاقك. الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\",\"installateur\":\"إنتاج المواقع التي ركّبتها لفائدة {{org}} (للقراءة فقط). الفترات بلا قياس مظلّلة ولا تُحتسب صفرًا أبدًا.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/exploitant.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"phase\":{\"tri\":\"ثلاثي الأطوار\",\"mono\":\"أحادي الطور\"},\"dash\":{\"hello\":\"مرحبًا {{name}}،\",\"perimeter\":\"نطاقك: {{sites}} مواقع · {{techs}} فنيين · {{date}}\",\"assignTickets\":\"إسناد التذاكر ({{count}})\",\"kpi\":{\"inService\":\"مواقع قيد التشغيل\",\"inServiceSub\":\"{{fault}} معطل · {{off}} غير متصل · {{mes}} في MES\",\"tickets\":\"تذاكر للإسناد\",\"ticketsSub\":\"1 حرجة منذ 2 س 14 د\",\"interventions\":\"تدخلات اليوم\",\"interventionsSub_one\":\"{{count}} منتهٍ\",\"interventionsSub_other\":\"{{count}} منتهية\",\"mes\":\"MES للاعتماد\",\"mesNone\":\"لا شيء في الانتظار\",\"incomplete\":\"بيانات ناقصة\",\"incompleteValue_one\":\"{{count}} موقع\",\"incompleteValue_other\":\"{{count}} مواقع\",\"incompleteSub\":\"الاكتمال خلال 30 يومًا: {{pct}}\"},\"watch\":{\"title\":\"مواقع للمراقبة\",\"all\":\"كل المواقع\",\"badge\":{\"critical\":\"حرج\",\"offline\":\"غير متصل\",\"estimated\":\"مقدّرة\",\"commissioning\":\"قيد التشغيل التجريبي\"},\"why\":{\"isolation\":\"عطل عزل في العاكس · تذكرة غير مسندة\",\"noMeasure\":\"لا قياسات منذ 11:35 (4 مصادر)\",\"estimated\":\"6 % من القيم مقدّرة خلال 7 أيام\",\"checklist\":\"قائمة MES أرسلها {{who}}\"},\"action\":{\"assign\":\"إسناد\",\"check\":\"تحقق\",\"control\":\"مراجعة\",\"validate\":\"اعتماد MES\"}},\"today\":{\"title\":\"تدخلات اليوم\",\"link\":\"الجدول\",\"title_maintenance\":\"صيانة وقائية · {{site}}\",\"title_repair\":\"إصلاح · {{site}}\",\"title_meters\":\"فحص العدادات · {{site}}\",\"what_doneAt\":\"{{who}} · انتهت عند {{at}}\",\"what_enRoute\":\"{{who}} · في الطريق\",\"what_toAssign\":\"للإسناد\"},\"energy\":{\"title\":\"طاقة نطاقي · اليوم\",\"link\":\"الطاقة\",\"prod\":\"الإنتاج\",\"self\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة STEG\",\"ratio_vsYesterday\":\"▲ {{v}} % مقارنة بالأمس\",\"ratio_rate\":\"النسبة {{v}} %\",\"ratio_cover\":\"التغطية {{v}} %\",\"note\":\"{{site}} بلا قياسات منذ {{time}}: غير محتسب ولا يُستبدل بصفر أبدًا.\"},\"techs\":{\"title\":\"فنيّوني\",\"link\":\"فريقي\",\"load_one\":\"{{count}} تدخل اليوم\",\"load_other\":\"{{count}} تدخلات اليوم\",\"noLoad\":\"لا تدخلات\"}},\"team\":{\"title\":\"فريقي\",\"sub\":\"المركّبون والعملاء والفنيون التابعون لك.\",\"invite\":\"+ دعوة فني\",\"empty\":\"لا أحد في هذه القائمة حاليًا.\",\"multi\":\"يعمل أيضًا لدى شركة أخرى\",\"assign\":\"إسناد مواقع\",\"planning\":\"عرض الجدول\",\"sites\":\"عرض مواقعه\",\"contact\":\"تواصل\",\"loadInactive\":\"الحساب معطّل\",\"state\":{\"busy\":\"في تدخل\",\"free\":\"متاح\",\"inactive\":\"غير نشط\",\"invited\":\"تم إرسال الدعوة\",\"requested\":\"تم إرسال الطلب\",\"active\":\"نشط\"},\"stat\":{\"techs\":{\"sites\":\"مواقع مسندة\",\"week\":\"تدخلات الأسبوع\",\"open\":\"تذاكر مفتوحة\"},\"installers\":{\"sites\":\"مواقع مركّبة\",\"week\":\"MES جارية\",\"open\":\"تذاكر مفتوحة\"},\"clients\":{\"sites\":\"مواقع\",\"week\":\"تدخلات الأسبوع\",\"open\":\"تذاكر مفتوحة\"}}},\"tabs\":{\"installers\":\"المركّبون\",\"clients\":\"العملاء\",\"techs\":\"الفنيون\"},\"invite\":{\"title\":\"دعوة فني\",\"email\":\"البريد الإلكتروني للفني\",\"noSite\":\"لم يتم اختيار موقع\",\"already\":\"هذا الفني ضمن فريقك بالفعل.\",\"found\":\"✓ موجود\",\"existing\":\"حساب STARK موجود · فني\",\"newAccount\":\"حساب جديد\",\"newAccountHint\":\"لا يوجد حساب STARK بهذا العنوان\",\"new\":\"جديد\",\"existingText\":\"لهذا الفني حساب بالفعل. سيتلقى طلبًا للانضمام إلى {{org}} ويمكنه تبديل المؤسسة من تطبيقه. لن يرى إلا المواقع التي تسندها إليه.\",\"newText\":\"ستُرسل دعوة بالبريد الإلكتروني لإنشاء حسابه والانضمام إلى {{org}}. لن يرى إلا المواقع التي تسندها إليه.\",\"sites\":\"المواقع المراد إسنادها\",\"submit\":\"إرسال الدعوة\",\"sent\":\"تم إرسال الدعوة إلى {{email}}.\"},\"assign\":{\"title\":\"إسناد مواقع إلى {{name}}\",\"sub\":\"لن يرى إلا المواقع المحددة.\",\"sites\":\"المواقع\",\"save\":\"حفظ\",\"done_one\":\"{{name}}: تم إسناد {{count}} موقع.\",\"done_other\":\"{{name}}: تم إسناد {{count}} مواقع.\"},\"mes\":{\"title\":\"اعتماد MES\",\"sub\":\"يصرّح المركّبون بعمليات التشغيل؛ تتحقق منها قبل أن يدخل الموقع مرحلة الاستغلال.\",\"extension\":\"توسعة\",\"empty\":\"لا توجد عمليات تشغيل للعرض.\",\"kpi\":{\"toValidate\":\"للاعتماد\",\"toValidateSub_one\":\"منها {{count}} منذ أكثر من 24 س\",\"toValidateSub_other\":\"منها {{count}} منذ أكثر من 24 س\",\"rejected\":\"مرفوضة هذا الشهر\",\"rejectedSub\":\"يعيد المركّب العمل\",\"validated\":\"معتمدة هذا الشهر\",\"validatedSub\":\"متوسط المدة {{h}} س\"},\"col\":{\"site\":\"الموقع\",\"installer\":\"المركّب\",\"declared\":\"تاريخ التصريح\",\"checks\":\"الفحوصات\",\"status\":\"الحالة\"},\"status\":{\"toValidate\":\"للاعتماد\",\"validated\":\"معتمدة\",\"rejected\":\"مرفوضة\"}},\"panel\":{\"declared\":\"{{sub}} · صرّح بها {{who}} (مركّب) في {{date}} عند {{time}}\",\"item\":{\"equipment\":\"المعدات المصرّح بها\",\"meter\":\"العداد مربوط بالمنصة\",\"measures\":\"القياسات خلال 24 س\",\"photos\":\"صور التركيب\",\"pv\":\"محضر موقّع من العميل\",\"client\":\"العميل مربوط ومدعو\"},\"ok\":\"مطابق\",\"todo\":\"للتحقق\",\"detail\":{\"equipment\":\"{{model}}\",\"meter\":\"أول قياس وصل في {{date}} عند {{time}}\",\"measures24\":\"{{h}} ساعة قياسات من 24: للتأكيد صباح الغد\",\"measuresOk\":\"قياسات مستلمة خلال آخر 24 ساعة\",\"measuresDone\":\"قياسات مستلمة خلال 24 س\",\"photos\":\"{{n}} صور: الألواح، العاكس، اللوحة الكهربائية\",\"photosMissing\":\"{{n}} صور فقط: لوحة التيار المتناوب مفقودة\",\"photosDone\":\"صور الألواح والعاكس ولوحة التيار المتناوب\",\"pvFile\":\"{{file}}\",\"pvMissing\":\"المحضر غير موقّع\",\"pvDone\":\"المحضر الموقّع مرفق\",\"clientInvited\":\"{{client}} · تم قبول الدعوة\",\"clientLinked\":\"{{client}} · تم تفعيل وصول العميل\",\"clientDone\":\"{{client}} · مربوط ومدعو\",\"equipmentDone\":\"العاكس والأرقام التسلسلية مصرّح بها\",\"meterDone\":\"مصادر القياس مربوطة بالمنصة\"},\"comment\":\"تعليق (إلزامي عند الرفض)\",\"commentPh\":\"مثال: إعادة إحكام ربط موصل MC4\",\"reject\":\"رفض وإعادة إلى المركّب\",\"validate\":\"اعتماد التشغيل\",\"note\":\"اعتماد التشغيل يُدخل الموقع في الحصائل والفوترة التقديرية.\",\"reasonRequired\":\"السبب إلزامي للرفض.\",\"validatedToast\":\"تم اعتماد التشغيل: {{site}}.\",\"rejectedToast\":\"تم رفض التشغيل: أُعيد {{site}} إلى المركّب.\",\"decidedValidated\":\"اعتُمدت في {{date}} بواسطة {{who}}\",\"decidedRejected\":\"رُفضت في {{date}} بواسطة {{who}}\",\"noComment\":\"لا تعليق.\"},\"dq\":{\"title\":\"مراقبة البيانات\",\"sub\":\"القياسات المفقودة لا تُحتسب أبدًا كصفر: حدّدها هنا.\",\"period\":\"الفترة\",\"p24h\":\"24 س\",\"p7d\":\"7 أيام\",\"p30d\":\"30 يومًا\",\"kpi\":{\"mean\":\"متوسط الاكتمال\",\"full\":\"مواقع مكتملة\",\"late\":\"مصادر متأخرة\",\"est\":\"قيم مقدّرة\"},\"kpiSub\":{\"sources24h\":\"خلال 24 س، 22 مصدرًا\",\"sources7d\":\"خلال 7 أيام، 26 مصدرًا\",\"sources30d\":\"خلال 30 يومًا، 26 مصدرًا\",\"noGap\":\"لا فترات مفقودة\",\"noGap24\":\"لا فترات مفقودة\",\"allHammamet\":\"كلها في Villa Hammamet\",\"darKelibia\":\"غالبًا Dar Kélibia\"},\"dq24h\":\"الاكتمال لكل موقع · آخر 24 س (فترات من 4 س)\",\"dq7d\":\"الاكتمال لكل موقع · {{from}} – {{to}}/2026\",\"dq30d\":\"الاكتمال لكل موقع · {{from}} – {{to}}/2026 (30 يومًا)\",\"legend\":{\"complete\":\"مكتملة\",\"estimated\":\"مقدّرة\",\"missing\":\"بيانات مفقودة\"},\"col\":{\"site\":\"الموقع\",\"sources\":\"المصادر\",\"completeness\":\"الاكتمال\",\"state\":\"الحالة\",\"actions\":\"إجراءات\"},\"cell\":{\"complete\":\"مكتملة\",\"estimated\":\"مقدّرة\",\"missing\":\"بيانات مفقودة\",\"na\":\"لم يدخل الخدمة بعد\"},\"state\":{\"ok\":\"مكتملة\",\"est\":\"مقدّرة\",\"miss\":\"بيانات مفقودة\"},\"check\":\"تحقق\",\"checkSite\":\"التحقق من {{name}}\"},\"gaps\":{\"title\":\"فجوات القياس المطلوب معالجتها\",\"col\":{\"site\":\"الموقع\",\"source\":\"المصدر\",\"start\":\"البداية\",\"duration\":\"المدة\",\"cause\":\"السبب المحتمل\",\"action\":\"إجراء\"},\"allSources\":\"كل المصادر ({{count}})\",\"phase3\":\"PZEM-004T · الطور 3\",\"ongoing\":\"{{v}} (جارية)\",\"hours\":\"{{count}} س\",\"days_one\":\"{{count}} يوم\",\"days_other\":\"{{count}} أيام\",\"cause\":{\"gateway\":\"البوابة غير متصلة أو انقطاع الإنترنت\",\"meter\":\"العداد لا يستجيب\",\"mes\":\"التشغيل التجريبي جارٍ\"},\"action\":{\"ticket\":\"إنشاء تذكرة\",\"mes\":\"عرض MES\"}},\"check\":{\"kicker\":\"تحقق\",\"sub\":\"{{count}} مصادر · {{phase}}\",\"close\":\"إغلاق\",\"rerun\":\"إعادة التشغيل\",\"ticket\":\"إنشاء تذكرة\",\"none\":\"لم يتم اكتشاف أي مشكلة\",\"points_one\":\"{{count}} نقطة للمعالجة\",\"points_other\":\"{{count}} نقاط للمعالجة\",\"at\":\"تم التحقق عند {{time}}\",\"item\":{\"rx\":\"استقبال القياسات\",\"clock\":\"الختم الزمني\",\"index\":\"عداد الطاقة\",\"plausible\":\"قيم معقولة\",\"complete\":\"الاكتمال خلال 7 أيام\",\"phases\":\"الأطوار\"},\"detail\":{\"rxOk\":\"آخر قياس وصل قبل 4 دقائق.\",\"rxOff\":\"لا قياسات منذ {{since}}. تحقق من البوابة واتصال الإنترنت.\",\"clockOk\":\"وقت الجهاز متوافق مع المنصة (فارق أقل من ثانية).\",\"indexOk\":\"المؤشر في تزايد دائم، بلا إعادة ضبط.\",\"plausibleOk\":\"القدرة المقاسة بين 0 و{{max}}، متسقة مع التركيب.\",\"completeOk\":\"كل القياسات المتوقعة (100 %) موجودة.\",\"completeEst_one\":\"{{n}} يوم مكتمل بالتقدير. يبقى موسومًا «مقدّر».\",\"completeEst_other\":\"{{n}} أيام مكتملة بالتقدير. تبقى موسومة «مقدّرة».\",\"completeMiss\":\"الاكتمال: {{pct}}. هذه الفترات لا تُحتسب كصفر.\",\"phasesOk\":\"الأطوار الثلاثة موجودة.\"},\"readonly\":\"يقرأ الفحص القياسات المستلمة. لا يغيّر أي بيانات ولا يؤثر على المعدات.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/installateur.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "phase": {
        "tri": "ثلاثي الأطوار",
        "mono": "أحادي الطور"
    },
    "dash": {
        "hello": "مرحبًا {{name}}،",
        "sub_one": "{{clients}} عملاء · {{sites}} مواقع · {{count}} تشغيل جارٍ",
        "sub_other": "{{clients}} عملاء · {{sites}} مواقع · {{count}} عمليات تشغيل جارية",
        "newClient": "+ عميل جديد",
        "kpi": {
            "clients": "عملائي",
            "clientsSub_one": "{{count}} وصول عميل غير مفعّل",
            "clientsSub_other": "{{count}} وصولات عملاء غير مفعّلة",
            "sites": "مواقعي",
            "sitesSub": "{{ok}} قيد الخدمة · {{mes}} في MES",
            "mes": "MES جارية",
            "mesSub": "في انتظار المستغِل",
            "tickets": "تذاكر مفتوحة",
            "ticketsSub": "على مواقعي"
        },
        "mes": {
            "title": "التشغيل الجاري",
            "link": "عرض MES",
            "client": "العميل: {{client}} · {{phase}}",
            "status": "في انتظار الاعتماد",
            "waiting": "في الانتظار",
            "none": "لا يوجد تشغيل في انتظار الاعتماد.",
            "step": {
                "created": "تم إنشاء الموقع",
                "equipment": "تمت إضافة المعدات",
                "installed": "تم التركيب",
                "sent": "تم إرسال قائمة MES",
                "validation": "اعتماد المستغِل",
                "inService": "قيد الخدمة"
            }
        },
        "quick": {
            "title": "إجراءات سريعة",
            "access": "+ إنشاء وصول للعميل",
            "site": "+ إنشاء موقع ومعداته",
            "plan": "جدولة تشغيل"
        },
        "sites": {
            "title": "مواقعي",
            "link": "كل مواقعي",
            "today": "منتَجة اليوم",
            "status": {
                "inService": "قيد الخدمة",
                "fault": "معطل",
                "offline": "غير متصل",
                "mes": "في MES"
            }
        }
    },
    "clients": {
        "title": "عملائي",
        "sub": "يحصل كل عميل على وصول لمتابعة تركيبه. لا يرى إلا مواقعه.",
        "create": "+ إنشاء وصول للعميل",
        "searchLabel": "البحث عن عميل",
        "searchPh": "ابحث عن عميل أو مدينة…",
        "col": {
            "client": "العميل",
            "phone": "الهاتف",
            "sites": "المواقع",
            "access": "الوصول",
            "ai": "المساعد الذكي",
            "created": "تاريخ الإنشاء",
            "actions": "إجراءات",
            "mail": "البريد الإلكتروني"
        },
        "access": {
            "active": "نشط",
            "invited": "تم إرسال الدعوة"
        },
        "ai": {
            "uses": "يستخدم الذكاء الاصطناعي",
            "refused": "رفض الذكاء الاصطناعي",
            "none": "لم يختر بعد"
        },
        "view": "عرض",
        "resend": "إعادة الإرسال",
        "resent": "أُعيد إرسال الدعوة إلى {{email}}.",
        "noSite": "لا موقع حاليًا"
    },
    "create": {
        "title": "إنشاء وصول للعميل",
        "type": "نوع العميل",
        "type_person": "فرد",
        "type_pro": "مهني",
        "first": "الاسم الأول",
        "last": "اللقب",
        "mail": "البريد الإلكتروني",
        "mailInvalid": "عنوان بريد إلكتروني غير صالح.",
        "tel": "الهاتف",
        "city": "المدينة",
        "createSite": "إنشاء موقعه مباشرة بعد ذلك (يمكنك فعل ذلك لاحقًا أيضًا)",
        "note": "سيتلقى العميل دعوة بالبريد الإلكتروني. يمكنه اختيار استخدام المساعد الذكي أو عدمه من حسابه.",
        "submit": "إنشاء ودعوة",
        "done": "تم إنشاء الوصول لـ {{name}}: أُرسلت الدعوة إلى {{email}}."
    },
    "site": {
        "title": "إنشاء موقع",
        "back": "رجوع",
        "prev": "رجوع",
        "next": "متابعة",
        "create": "إنشاء الموقع",
        "created": "تم إنشاء الموقع: {{name}} (قيد التشغيل التجريبي).",
        "steps": {
            "client": "العميل والعنوان",
            "install": "التركيب",
            "equipment": "المعدات",
            "sources": "مصادر القياس",
            "recap": "الملخص"
        },
        "complete": "✓ مكتمل",
        "incomplete": "غير مكتمل",
        "s1": {
            "title": "العميل والعنوان",
            "sub": "اختر العميل وحدّد مكان التركيب.",
            "client": "العميل",
            "clientHint": "العميل غير موجود بعد؟",
            "newClient": "إنشاء وصول للعميل",
            "pick": "اختر عميلًا",
            "name": "اسم الموقع",
            "address": "العنوان",
            "city": "المدينة"
        },
        "s2": {
            "title": "التركيب",
            "sub": "قدرة الموقع ونوع التوصيل.",
            "kwc": "القدرة المركّبة (kWc)",
            "phase": "نوع التوصيل",
            "exploitant": "المستغِل",
            "exploitantHint": "تحدده مؤسستك."
        },
        "s3": {
            "title": "معدات الموقع",
            "subTri": "موقع ثلاثي الأطوار: يلزم عاكس وعداد استهلاك لكل طور.",
            "subMono": "موقع أحادي الطور: يلزم عاكس وعداد استهلاك.",
            "inverter": "العاكس · الإنتاج",
            "brand": "العلامة",
            "model": "الطراز",
            "serial": "الرقم التسلسلي",
            "power": "القدرة (kW)",
            "meter": "عداد الاستهلاك · الطور {{phase}}",
            "phase": "الطور",
            "phaseN": "الطور {{n}}",
            "add": "+ إضافة معدة",
            "remove": "إزالة هذه المعدة",
            "type": "النوع"
        },
        "extra": {
            "inverter": "عاكس إضافي",
            "meterProd": "عداد الإنتاج",
            "meterCons": "عداد الاستهلاك",
            "gateway": "بوابة"
        },
        "meterSerialRequired": "أدخل الرقم التسلسلي للعداد.",
        "s4": {
            "title": "مصادر القياس",
            "sub": "تصبح كل معدة مصدر قياس يجب ربطه.",
            "gateway": "الرقم التسلسلي للبوابة",
            "gatewayHint": "مكتوب على ملصق البوابة.",
            "toLink": "للربط"
        },
        "srcInverter": "العاكس {{model}}",
        "srcMeter": "عداد الطور {{phase}} · {{serial}}",
        "s5": {
            "title": "تحقق قبل الإنشاء",
            "sub": "يظهر الموقع بعد ذلك ضمن نطاقك.",
            "inverter": "العاكس"
        },
        "recap": {
            "title": "الملخص",
            "client": "العميل",
            "site": "الموقع",
            "address": "العنوان",
            "power": "القدرة",
            "phase": "التوصيل",
            "exploitant": "المستغِل",
            "status": "سيُنشأ الموقع بحالة «قيد التشغيل التجريبي». ستظهر القياسات بعد ربط المصادر.",
            "note": "سيُنشأ الموقع بحالة «قيد التشغيل التجريبي». ستظهر القياسات بعد ربط المصادر."
        }
    },
    "mes": {
        "title": "التشغيل التجريبي",
        "sub": "اجعل كل عملية تشغيل تتقدم. يعتمد المستغِل الخطوة الأخيرة.",
        "plan": "+ جدولة MES"
    },
    "col": {
        "planned": "مجدولة",
        "inProgress": "جارية",
        "toValidate": "بانتظار اعتماد المستغِل",
        "toFix": "للتصحيح",
        "empty": "لا عمليات تشغيل هنا."
    },
    "card": {
        "when": {
            "planned": "مقرّرة في {{date}}",
            "inProgress": "بدأت في {{date}}",
            "toValidate": "أُرسلت في {{date}}",
            "toFix": "أُعيدت في {{date}}"
        },
        "progress": "التقدم: {{done}} من {{total}}",
        "action": {
            "start": "بدء MES",
            "continue": "متابعة القائمة",
            "view": "عرض القائمة",
            "fix": "تصحيح وإعادة الإرسال"
        },
        "started": "بدأ التشغيل: {{site}}.",
        "korbousNote": "صورة لوحة التيار المتناوب مفقودة"
    },
    "check": {
        "title": "القائمة · {{site}}",
        "sub": "{{done}} / {{total}} · {{state}}",
        "section": {
            "equipment": "المعدات",
            "link": "الربط والقياسات",
            "proof": "الصور والمحضر",
            "client": "العميل"
        },
        "item": {
            "inverterDeclared": "العاكس مصرّح به",
            "inverterSerial": "تم تدوين الرقم التسلسلي للعاكس",
            "panelsDeclared": "الألواح مصرّح بها",
            "meterL1": "عداد الطور 1 مركّب",
            "meterL2": "عداد الطور 2 مركّب",
            "meterL3": "عداد الطور 3 مركّب",
            "gatewayInstalled": "البوابة مركّبة",
            "sourcesLinked": "المصادر مربوطة بالمنصة",
            "firstMeasure": "تم استلام أول قياس",
            "phasesPresent": "الأطوار الثلاثة موجودة",
            "measures24h": "قياسات مستلمة خلال 24 س",
            "photosPanels": "صور الألواح",
            "photoInverter": "صورة العاكس",
            "photoAcBoard": "صورة لوحة التيار المتناوب",
            "photoDcBoard": "صورة لوحة التيار المستمر",
            "pvSigned": "محضر موقّع من العميل",
            "clientLinked": "العميل مربوط بالموقع",
            "clientBriefed": "تم إعلام العميل بطريقة العمل"
        },
        "done": "تم",
        "todo": "للإنجاز",
        "missing": "مفقود: للتصحيح",
        "returned": "أعادها المستغِل",
        "waiting": "أُرسلت القائمة: يتحقق منها المستغِل.",
        "remaining_one": "بقيت {{count}} خطوة قبل الإرسال.",
        "remaining_other": "بقيت {{count}} خطوات قبل الإرسال.",
        "close": "إغلاق",
        "send": "إرسال إلى المستغِل",
        "resend": "إعادة الإرسال إلى المستغِل",
        "sent": "أُرسلت القائمة إلى المستغِل: {{site}}."
    },
    "plan": {
        "title": "جدولة تشغيل",
        "sub": "يُبلَّغ مستغِل {{org}} ثم يعتمد MES.",
        "site": "الموقع",
        "ext": "{{site}} · توسعة +{{kwc}} kWc",
        "extShort": "توسعة",
        "date": "التاريخ",
        "slot": "الفترة",
        "fullDay": "يوم كامل",
        "team": "الفريق في الموقع",
        "teamHelp": "Anis Bouzid + مساعد",
        "teamAlone": "Anis Bouzid وحده",
        "notify": "إبلاغ العميل",
        "notifyYes": "نعم، برسالة نصية وبريد إلكتروني",
        "notifyNo": "لا",
        "remarks": "ملاحظات للمستغِل",
        "remarksPh": "الوصول، المعدات المطلوبة…",
        "hint": "في يوم التنفيذ، اتبع الخطوات في «التشغيل التجريبي»: المعدات، العداد المربوط، الصور والمحضر الموقّع.",
        "submit": "جدولة",
        "done": "تمت جدولة التشغيل: {{site}} في {{date}}."
    }
};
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
}),"[project]/src/locales/ar/phone.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "close": "إغلاق",
    "suggestions": "أسئلة مقترحة",
    "question": "سؤالك",
    "placeholder": "اكتب سؤالك…",
    "send": "إرسال",
    "typing": "المساعد يكتب…",
    "log": "المحادثة مع المساعد",
    "language": {
        "title": "اللغة",
        "saved": "تم حفظ اللغة: {{lang}}"
    },
    "password": {
        "title": "كلمة المرور",
        "current": "كلمة المرور الحالية",
        "next": "كلمة المرور الجديدة",
        "confirm": "تأكيد كلمة المرور الجديدة",
        "mismatch": "كلمتا المرور غير متطابقتين",
        "done": "تم تغيير كلمة المرور."
    },
    "profile": {
        "title": "معلوماتي",
        "name": "الاسم",
        "email": "البريد الإلكتروني",
        "phone": "الهاتف",
        "changePassword": "تغيير كلمة المرور"
    },
    "sessions": {
        "title": "جلساتي",
        "current": "هذا الجهاز",
        "revoke": "تسجيل الخروج",
        "revokeAria": "تسجيل خروج {{device}}",
        "revoked": "تم إغلاق الجلسة: {{device}}",
        "revokeOthers": "تسجيل الخروج من كل الأجهزة عدا هذا",
        "revokedAll": "تم إغلاق الجلسات الأخرى."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/planning.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "تخطيط MES/MNT",
    "sub": {
        "admin": "عمليات التشغيل (MES) والصيانة (MNT) لمواقعكم. يبرمج المشغّل؛ وأنتم ترون كل شيء.",
        "exploitant": "عمليات التشغيل (MES) والصيانة (MNT) لمواقعكم. اسحبوا طلبًا من «للبرمجة» إلى يوم لإسناده إلى فنّي.",
        "installateur": "عمليات التشغيل القادمة وصيانة تركيباتكم."
    },
    "prevWeek": "الأسبوع السابق",
    "today": "اليوم",
    "nextWeek": "الأسبوع التالي",
    "week": "أسبوع {{from}} إلى {{to}}",
    "legend": {
        "mes": "تشغيل",
        "mnt": "صيانة"
    },
    "toPlan": "للبرمجة",
    "requests_one": "{{count}} طلب",
    "requests_other": "{{count}} طلبات",
    "col": {
        "site": "الموقع",
        "type": "النوع",
        "reason": "السبب",
        "before": "مطلوب قبل",
        "report": "التقرير",
        "period": "الفترة",
        "sites": "المواقع",
        "created": "تاريخ الإنشاء",
        "frequency": "التكرار",
        "recipients": "المستلمون",
        "state": "الحالة"
    },
    "noRequests": "لا توجد طلبات للبرمجة",
    "noRequestsHint": "ستظهر هنا طلبات الصيانة الجديدة.",
    "dragHint": "اسحبوا إلى يوم للبرمجة",
    "pendingValidation": "بانتظار مصادقة المشغّل",
    "days": {
        "short": [
            "إثن",
            "ثلا",
            "أرب",
            "خمي",
            "جمع",
            "سبت",
            "أحد"
        ],
        "long": [
            "الإثنين",
            "الثلاثاء",
            "الأربعاء",
            "الخميس",
            "الجمعة",
            "السبت",
            "الأحد"
        ]
    },
    "detail": {
        "type": "النوع",
        "when": "التاريخ والوقت",
        "tech": "الفنّي",
        "note": "ملاحظات",
        "status": "الحالة",
        "planned": "مبرمج",
        "cancel": "إلغاء هذه الفترة",
        "cancelled": "أُلغيت الفترة."
    },
    "plan": {
        "action": "برمجة…",
        "title": "برمجة الطلب",
        "date": "التاريخ",
        "time": "الوقت",
        "tech": "الفنّي",
        "techPlaceholder": "اختاروا فنّيًا",
        "submit": "برمجة",
        "before": "مطلوب قبل {{date}}.",
        "done": "تمت برمجة {{site}} مع {{name}}.",
        "errors": {
            "date": "اختاروا تاريخًا",
            "time": "أدخلوا الوقت",
            "tech": "اختاروا فنّيًا"
        }
    },
    "mes": {
        "button": "+ برمجة MES",
        "title": "برمجة عملية تشغيل",
        "sub": "يُبلَّغ مشغّل {{org}} ثم يصادق على MES.",
        "site": "الموقع",
        "date": "التاريخ",
        "slot": "الفترة",
        "fullDay": "يوم كامل",
        "team": "الفريق في الموقع",
        "teamHelp": "{{name}} + مساعد",
        "teamAlone": "{{name}} بمفرده",
        "notified": "إعلام العميل",
        "notifiedYes": "نعم، برسالة قصيرة وبريد إلكتروني",
        "notifiedNo": "لا",
        "remarks": "ملاحظات للمشغّل",
        "remarksPh": "الدخول، المعدات الواجب إحضارها…",
        "hint": "يوم التنفيذ، اتبعوا الخطوات في «التشغيل»: المعدات والعدّاد المربوط والصور والمحضر الموقّع.",
        "submit": "برمجة",
        "done": "تمت برمجة MES لـ {{site}}: أُبلغ المشغّل.",
        "targetNew": "{{name}} · {{kwc}} kWc · {{phase}}",
        "targetExt": "{{name}} · توسعة +{{ext}} kWc",
        "errors": {
            "site": "اختاروا موقعًا",
            "date": "اختاروا تاريخًا",
            "past": "يجب أن يكون التاريخ اليوم أو بعده"
        }
    },
    "phase": {
        "mono": "أحادي الطور",
        "tri": "ثلاثي الطور"
    },
    "addr": {
        "villa-hammamet": "الطريق السياحي، الحمامات",
        "maison-korba": "طريق منزل بوزلفة، قربة",
        "kiosque-soliman": "شارع الحبيب بورقيبة، سليمان",
        "dar-kelibia": "طريق الشاطئ، قليبية",
        "residence-nabeul-centre": "شارع فرحات حشاد، نابل",
        "ferme-grombalia": "طريق قرمبالية، قرمبالية",
        "atelier-menzel-temime": "المنطقة الحرفية، منزل تميم"
    },
    "dur": {
        "h": "{{h}} س",
        "hm": "{{h}} س {{m}}"
    },
    "tech": {
        "weekOf": "أسبوع {{from}} إلى {{to}}",
        "title": "جدولي",
        "days": "أيام الأسبوع",
        "count_one": "{{count}} تدخّل",
        "count_other": "{{count}} تدخّلات",
        "today": "اليوم · {{day}} {{date}}",
        "type": {
            "critical": "حرجة",
            "major": "كبرى",
            "maintenance": "صيانة",
            "mes": "تشغيل",
            "unavail": "غير متاح"
        },
        "openJob": "فتح التدخّل",
        "unavail": "التصريح بعدم التوفر",
        "unavailSub": "لن تُبرمجوا في هذه الفترة.",
        "unavailSubmit": "تصريح",
        "unavailDone": "تم تسجيل عدم التوفر.",
        "from": "البداية",
        "to": "النهاية",
        "reason": "السبب",
        "errors": {
            "order": "يجب أن تلي ساعة النهاية ساعة البداية"
        },
        "empty": "لا شيء مبرمج",
        "emptyHint": "لا توجد تدخّلات مبرمجة لهذه الفترة."
    },
    "fx": {
        "repair": "إصلاح",
        "annualCheck": "فحص سنوي",
        "phase3": "المرحلة 3",
        "endMes": "نهاية MES",
        "cleaning": "تنظيف",
        "extension": "توسعة 2 kWc",
        "isolation": "عطب في عزل المحوّل",
        "semestrial": "صيانة نصف سنوية",
        "repairIso": "إصلاح · عطب العزل",
        "offlineGateway": "الموقع غير متصل · البوابة",
        "endMesWith": "إنهاء التشغيل، مع {{who}}",
        "cleaningPanels": "تنظيف الألواح",
        "mes": "تشغيل",
        "monthly": "الحصيلة الشهرية",
        "availability": "توفّر المواقع",
        "dailyExport": "تصدير القياسات اليومية",
        "monthlyShort": "الحصيلة الشهرية",
        "availabilityShort": "التوفّر"
    },
    "reports": {
        "title": "التقارير",
        "sub": "تقارير مواقعكم، جاهزة للتنزيل أو تُرسل تلقائيًا.",
        "generated": "التقارير المُنشأة",
        "auto": "الإرسال التلقائي",
        "none": "لا توجد تقارير",
        "noneHint": "أنشئوا تقريرًا بواسطة النموذج.",
        "noAuto": "لا يوجد إرسال تلقائي",
        "noAutoHint": "فعّلوا «الإرسال التلقائي كل شهر» عند إنشاء تقرير."
    },
    "download": "تنزيل",
    "formatPages_one": "{{format}} · {{count}} صفحة",
    "formatPages_other": "{{format}} · {{count}} صفحات",
    "sitesCount_one": "{{count}} موقع",
    "sitesCount_other": "{{count}} مواقع",
    "freq": {
        "monthly1": "في الأول من كل شهر",
        "weekly1": "كل يوم إثنين"
    },
    "state": {
        "active": "نشط",
        "paused": "موقوف"
    },
    "auto": {
        "pause": "إيقاف الإرسال",
        "resume": "استئناف الإرسال",
        "remove": "حذف",
        "paused": "أُوقف الإرسال.",
        "resumed": "استؤنف الإرسال.",
        "removed": "حُذف الإرسال التلقائي."
    },
    "type": {
        "energy": "الحصيلة الطاقية",
        "availability": "توفّر المواقع",
        "tickets": "التذاكر والتدخّلات",
        "measures": "تصدير القياسات"
    },
    "create": {
        "title": "إنشاء تقرير",
        "type": "النوع",
        "sites": "المواقع",
        "allSites": "كل مواقعي ({{count}})",
        "period": "الفترة",
        "format": "الصيغة",
        "excel": "Excel (.xlsx)",
        "auto": "الإرسال التلقائي كل شهر",
        "submit": "إنشاء التقرير",
        "done": "تم إنشاء التقرير «{{name}}».",
        "autoOn": "تم تفعيل الإرسال الشهري التلقائي.",
        "errors": {
            "type": "اختاروا نوع التقرير",
            "sites": "اختاروا المواقع",
            "period": "اختاروا فترة",
            "measuresFormat": "تصدير القياسات متاح بصيغة CSV أو Excel."
        }
    },
    "csv": {
        "date": "التاريخ",
        "site": "الموقع",
        "production": "الإنتاج (kWh)"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/sites.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"status\":{\"ok\":\"قيد التشغيل\",\"fault\":\"معطّل\",\"offline\":\"غير متصل\",\"commissioning\":\"قيد التشغيل التجريبي\",\"disabled\":\"مُعطَّل الحساب\"},\"quality\":{\"complete\":\"مكتملة\",\"estimated\":\"مقدَّرة\",\"missing\":\"بيانات ناقصة\"},\"phase\":{\"single\":\"أحادي الطور\",\"three\":\"ثلاثي الطور\"},\"view\":{\"label\":\"العرض\",\"list\":\"قائمة\",\"map\":\"خريطة\"},\"filters\":{\"all\":\"الكل\",\"status\":\"الحالة\",\"client\":\"العميل\",\"phase\":\"الربط\",\"exploitant\":\"المشغّل\"},\"list\":{\"title\":\"المواقع\",\"add\":\"+ إضافة موقع\",\"create\":\"+ إنشاء موقع\",\"searchLabel\":\"البحث عن موقع\",\"searchPlaceholder\":\"ابحث عن موقع أو عميل أو مدينة…\",\"excelHint\":\"جدول منسّق، ورقة لكل موقع\",\"emptyTitle\":\"لا توجد مواقع بعد\",\"emptyHint\":\"ستظهر هنا مواقع نطاقك فور إنشائها.\",\"emptyInstaller\":\"أنشئ موقعك الأول لمتابعة معداته وتشغيله.\",\"error\":\"تعذّر تحميل المواقع. بياناتك بأمان: أعد المحاولة بعد لحظات.\",\"cols\":{\"site\":\"الموقع\",\"client\":\"العميل\",\"power\":\"القدرة\",\"phase\":\"الربط\",\"status\":\"الحالة\",\"prod\":\"إنتاج اليوم\",\"last\":\"آخر قياس\",\"quality\":\"البيانات\"}},\"csv\":{\"city\":\"المدينة\",\"kwc\":\"القدرة (kWc)\",\"prod\":\"إنتاج اليوم (kWh)\"},\"menu\":{\"open\":\"فتح بطاقة الموقع\",\"energy\":\"عرض الطاقة\",\"tickets\":\"تذاكر الموقع\",\"sources\":\"التحقق من المصادر\",\"edit\":\"تعديل الموقع\",\"editInfo\":\"تعديل المعلومات\",\"assignExploitant\":\"تعيين مشغّل\",\"assignTechnician\":\"تعيين فنّي\",\"requestIntervention\":\"طلب تدخّل\",\"disable\":\"تعطيل الموقع\",\"reactivate\":\"إعادة تفعيل الموقع\",\"reactivated\":\"تمت إعادة تفعيل {{name}}.\"},\"edit\":{\"title\":\"تعديل الموقع\",\"name\":\"اسم الموقع\",\"city\":\"المدينة\",\"kwc\":\"القدرة المركّبة (kWc)\",\"phase\":\"الربط\",\"client\":\"العميل المرتبط\",\"note\":\"تُعدَّل المعدات والعدّادات من بطاقة الموقع. يُسجَّل كل تعديل في سجل التدقيق.\",\"saved\":\"تم تحديث الموقع «{{name}}».\"},\"create\":{\"title\":\"إضافة موقع\",\"sub\":\"موقع جديد في مؤسستك\",\"note\":\"يُنشأ الموقع بحالة «قيد التشغيل التجريبي»: ثم يضيف المركِّب معداته. يُسجَّل الإنشاء في سجل التدقيق.\",\"submit\":\"إضافة الموقع\",\"done\":\"تمت إضافة الموقع «{{name}}».\"},\"assign\":{\"title\":{\"exploitant\":\"تعيين مشغّل\",\"technician\":\"تعيين فنّي\",\"request\":\"طلب تدخّل\"},\"opt\":{\"exploitant\":\"مشغّل · {{count}} مواقع قيد المتابعة\",\"exploitante\":\"مشغّلة · {{count}} مواقع قيد المتابعة\",\"current\":\" · المشغّل الحالي\",\"currentF\":\" · المشغّلة الحالية\",\"technician_zero\":\"فنّي · لا تدخّل هذا الأسبوع\",\"technician_one\":\"فنّي · {{count}} تدخّل هذا الأسبوع\",\"technician_two\":\"فنّي · تدخّلان هذا الأسبوع\",\"technician_few\":\"فنّي · {{count}} تدخّلات هذا الأسبوع\",\"technician_many\":\"فنّي · {{count}} تدخّلًا هذا الأسبوع\",\"technician_other\":\"فنّي · {{count}} تدخّل هذا الأسبوع\",\"assigned\":\" · معيَّن حاليًا\",\"subcontractor\":\"مقاول من الباطن · عقد حتى {{date}}\"},\"notify\":{\"exploitant\":\"إشعار المشغّل بالبريد الإلكتروني\",\"technician\":\"إشعار الفنّي عبر إشعار\",\"request\":\"إشعار المشغّل بالبريد الإلكتروني\"},\"hint\":{\"exploitant\":\"تنتقل التذاكر المفتوحة للموقع إلى المشغّل الجديد.\",\"technician\":\"يتلقى الفنّي الإنذارات الجديدة لهذا الموقع.\",\"request\":\"تنتقل التذاكر المفتوحة للموقع إلى المشغّل الجديد.\"},\"submit\":\"تعيين\",\"doneExploitant\":\"{{name}} هو الآن مشغّل {{site}}.\",\"doneTechnician\":\"تم تعيين {{name}} على {{site}}.\",\"doneRequest\":\"تم إرسال طلب التدخّل إلى {{name}} بخصوص {{site}}.\"},\"disable\":{\"title\":\"تعطيل الموقع؟\",\"warning\":\"لن يرسل الموقع إنذارات بعد الآن ولن يُحتسب في تقاريرك. تبقى بياناته متاحة للاطلاع ويمكن إعادة تفعيله.\",\"reason\":\"السبب\",\"reasons\":{\"ended\":\"انتهاء العقد\",\"dismantled\":\"تفكيك التركيب\",\"other\":\"أخرى\"},\"submit\":\"تعطيل الموقع\",\"done\":\"تم تعطيل {{name}}.\"},\"map\":{\"aria\":\"خريطة توضيحية للمواقع في الوطن القبلي\",\"caption\":\"خريطة توضيحية · مزوّد الخرائط يُحدَّد لاحقًا\",\"zoomIn\":\"تكبير\",\"zoomOut\":\"تصغير\",\"tunis\":\"تونس ←\",\"gulfTunis\":\"خليج تونس\",\"gulfHammamet\":\"خليج الحمامات\",\"capBon\":\"الوطن القبلي\",\"park\":\"حديقة\",\"sea\":{\"hammamet\":\"خليج الحمامات\",\"tunis\":\"خليج تونس\"},\"power\":\"القدرة\",\"prodToday\":\"إنتاج اليوم\",\"open\":\"فتح البطاقة\",\"energy\":\"عرض الطاقة\",\"listLabel\":\"قائمة المواقع على الخريطة\"},\"data\":{\"street\":{\"villa\":\"الطريق السياحية، الحمامات\",\"korba\":\"شارع الكورنيش، قربة\",\"residence\":\"شارع الحبيب بورقيبة، نابل\",\"ferme\":\"طريق قرمبالية، قرمبالية\",\"dar\":\"شارع الشاطئ، قليبية\",\"atelier\":\"المنطقة الحرفية، منزل تميم\",\"kiosque\":\"ساحة السوق، سليمان\"},\"access\":{\"villa\":\"بوابة جهة الطريق، المفتاح عند العميل\",\"korba\":\"بوابة برمز سري، الدخول من الخلف\",\"residence\":\"حارس عند المدخل، السطح عبر الدرج ب\",\"ferme\":\"مسلك ترابي، اتصل بالفلاح قبل الوصول\",\"dar\":\"المفتاح عند الحارس المجاور\",\"atelier\":\"الورشة مفتوحة من 8 صباحًا إلى 5 مساءً\",\"kiosque\":\"دخول حر خلال ساعات العمل\"}},\"file\":{\"client\":\"العميل\",\"exploitant\":\"المشغّل\",\"since\":\"منذ {{since}}\",\"edit\":\"تعديل\",\"checkAll\":\"التحقق من المصادر\",\"check\":\"تحقّق\",\"close\":\"إغلاق\",\"backToList\":\"العودة إلى قائمة المواقع\",\"notFoundTitle\":\"الموقع غير موجود\",\"notFoundHint\":\"هذا الموقع غير موجود.\",\"outOfScopeTitle\":\"موقع خارج نطاقك\",\"outOfScopeHint\":\"هذا الموقع غير مرتبط بحسابك. لا يُعرض شيء لحماية بيانات المؤسسات الأخرى.\",\"tabs\":{\"label\":\"أقسام بطاقة الموقع\",\"overview\":\"نظرة عامة\",\"equipment\":\"المعدات\",\"sources\":\"مصادر القياس\",\"docs\":\"صور ومستندات\",\"mes\":\"سجل التشغيل التجريبي\"},\"today\":\"اليوم · الإنتاج والاستهلاك\",\"gapSince\":\"⚠ بيانات ناقصة منذ {{time}}\",\"noMeasure\":\"لا قياس حتى الآن\",\"noMeasureTitle\":\"لم يُستلم أي قياس\",\"noMeasureHint\":\"ستظهر المنحنيات مع أول قياس يُعتمد عند التشغيل التجريبي. القياس الغائب لا يُحتسب أبدًا كصفر.\",\"missing\":\"بيانات ناقصة\",\"chartAria\":\"منحنى اليوم: الإنتاج والاستهلاك\",\"chartAriaGap\":\"منحنى اليوم: الإنتاج والاستهلاك حتى {{time}}، ثم بيانات ناقصة\",\"prod\":\"الإنتاج\",\"cons\":\"الاستهلاك\",\"auto\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن\",\"steg\":\"تكملة STEG\",\"totalsOk\":\"مجاميع اليوم، من 00:00 إلى {{time}}.\",\"totalsGap_zero\":\"مجاميع محسوبة دون الفترة الناقصة (منذ {{time}}): القياس الناقص لا يُحتسب أبدًا كصفر.\",\"totalsGap_one\":\"مجاميع محسوبة دون الفترة الناقصة (منذ {{time}}، {{count}} نقطة قياس غائبة): القياس الناقص لا يُحتسب أبدًا كصفر.\",\"totalsGap_two\":\"مجاميع محسوبة دون الفترة الناقصة (منذ {{time}}، نقطتا قياس غائبتان): القياس الناقص لا يُحتسب أبدًا كصفر.\",\"totalsGap_few\":\"مجاميع محسوبة دون الفترة الناقصة (منذ {{time}}، {{count}} نقاط قياس غائبة): القياس الناقص لا يُحتسب أبدًا كصفر.\",\"totalsGap_many\":\"مجاميع محسوبة دون الفترة الناقصة (منذ {{time}}، {{count}} نقطة قياس غائبة): القياس الناقص لا يُحتسب أبدًا كصفر.\",\"totalsGap_other\":\"مجاميع محسوبة دون الفترة الناقصة (منذ {{time}}، {{count}} نقطة قياس غائبة): القياس الناقص لا يُحتسب أبدًا كصفر.\",\"totalsNone\":\"لا قياس: المجاميع غير متاحة (—) ولا تُحتسب كصفر.\",\"info\":\"المعلومات\",\"linkedClient\":\"العميل المرتبط\",\"clientAccess\":\"وصول العميل مفعّل\",\"commissioning\":\"التشغيل التجريبي\",\"validatedBy\":\"اعتمده {{name}}\",\"scheduled\":\"مبرمج بتاريخ {{date}}\",\"installer\":\"المركِّب\",\"coords\":\"الإحداثيات\",\"nextMaintenance\":\"الصيانة القادمة\",\"location\":\"الموقع الجغرافي\",\"gov\":\"ولاية {{name}}\",\"street\":\"طريق\",\"copy\":\"نسخ\",\"copied\":\"تم نسخ الإحداثيات: {{coords}}\",\"orientation\":\"اتجاه الألواح\",\"orientValue\":\"{{dir}} · ميل {{tilt}}°\",\"dirs\":{\"south\":\"جنوب\",\"southEast\":\"جنوب شرق\"},\"access\":\"وصول الفنّي\",\"distance\":\"المسافة من المشغّل\",\"distanceValue\":\"{{km}} km · حوالي {{min}} دقيقة\",\"route\":\"المسار\",\"routeToast\":\"تم تجهيز المسار إلى {{name}}: حوالي {{min}} دقيقة من موقعك.\",\"allSites\":\"عرض كل مواقعي\",\"map\":{\"type\":\"نوع الخريطة\",\"plan\":\"مخطط\",\"satellite\":\"قمر صناعي\",\"full\":\"ملء الشاشة\",\"exitFull\":\"الخروج من ملء الشاشة\",\"ariaPlan\":\"خريطة: {{name}}، عرض المخطط\",\"ariaSat\":\"عرض القمر الصناعي: سطح {{name}} وألواحه\"},\"sources\":\"مصادر القياس\",\"noSources\":\"لا يوجد مصدر قياس\",\"noSourcesHint\":\"تظهر المصادر عندما يضيف المركِّب معدات الموقع.\",\"cols\":{\"equipment\":\"المعدّة\",\"serial\":\"الرقم التسلسلي\",\"measure\":\"القياس\",\"last\":\"آخر قياس\",\"completeness\":\"اكتمال 24 ساعة\",\"state\":\"الحالة\",\"actions\":\"إجراءات\",\"role\":\"الدور\",\"installed\":\"تاريخ التركيب\"},\"what\":{\"production\":\"الإنتاج\",\"consumption\":\"الاستهلاك\",\"consumptionPhase\":\"الاستهلاك · الطور {{n}}\"},\"src\":{\"offline\":\"غير متصل\",\"late\":\"متأخر\",\"ok\":\"متصل\",\"fault\":\"معطّل\",\"pending\":\"قيد الانتظار\"},\"equipment\":\"المعدات\",\"equipmentSub\":\"العاكس والعدّادات المرتبطة بالموقع.\",\"noEquipment\":\"لا توجد معدات\",\"noEquipmentHint\":\"يضيف المركِّب المعدات عند إنشاء الموقع.\",\"role\":{\"inverter\":\"عاكس\",\"meter\":\"عدّاد طاقة\",\"meterPhase\":\"عدّاد طاقة · الطور {{n}}\"},\"docs\":\"صور ومستندات\",\"docsSub_zero\":\"لا ملف مرفق بالموقع\",\"docsSub_one\":\"{{count}} ملف مرفق بالموقع\",\"docsSub_two\":\"ملفان مرفقان بالموقع\",\"docsSub_few\":\"{{count}} ملفات مرفقة بالموقع\",\"docsSub_many\":\"{{count}} ملفًا مرفقًا بالموقع\",\"docsSub_other\":\"{{count}} ملف مرفق بالموقع\",\"noDocs\":\"لا توجد مستندات\",\"noDocsHint\":\"ستظهر هنا صور ومستندات الموقع.\",\"openDoc\":\"فتح\",\"download\":\"تنزيل\",\"downloadToast\":\"تم تجهيز تنزيل «{{name}}» من الخادم.\",\"type\":{\"photo\":\"صورة\",\"doc\":\"مستند\"},\"doc\":{\"photoRoof\":\"صورة · السطح، نظرة عامة\",\"photoPanels\":\"صورة · الألواح\",\"photoInverter\":\"صورة · العاكس\",\"photoMeters\":\"صورة · العدّادات\",\"photoAccess\":\"صورة · مدخل الموقع\",\"docDiagram\":\"المخطط الكهربائي\",\"docDatasheet\":\"الأوراق التقنية للمعدات\",\"docCommissioning\":\"محضر التشغيل التجريبي\",\"docClientForm\":\"بطاقة العميل الموقّعة\"},\"mes\":\"سجل التشغيل التجريبي\",\"mesSub\":\"من الأحدث إلى الأقدم.\",\"noMes\":\"لا توجد مراحل تشغيل\",\"noMesHint\":\"يمتلئ السجل بمجرد طلب التشغيل التجريبي.\",\"mesKind\":{\"requested\":\"تم طلب التشغيل التجريبي\",\"checked\":\"تمت المعاينة في الموقع\",\"validated\":\"تم اعتماد التشغيل التجريبي\",\"scheduled\":\"تمت برمجة التشغيل التجريبي\"},\"by\":\"بواسطة {{name}}\"},\"check\":{\"eyebrow\":\"التحقق\",\"subAll\":\"كل المصادر ({{count}}) · {{kwc}} kWc · {{phase}}\",\"at\":\"تم التحقق في {{time}}\",\"none\":\"لم يُكتشف أي مشكل\",\"points_zero\":\"لا نقطة للمعالجة\",\"points_one\":\"{{count}} نقطة للمعالجة\",\"points_two\":\"نقطتان للمعالجة\",\"points_few\":\"{{count}} نقاط للمعالجة\",\"points_many\":\"{{count}} نقطة للمعالجة\",\"points_other\":\"{{count}} نقطة للمعالجة\",\"readOnlyNote\":\"يقرأ التحقق القياسات المستلمة. لا يعدّل أي بيانات ولا يؤثر على المعدّة.\",\"rerun\":\"إعادة التشغيل\",\"createTicket\":\"إنشاء تذكرة\",\"labels\":{\"rx\":\"استلام القياسات\",\"ts\":\"الختم الزمني\",\"counter\":\"عدّاد الطاقة\",\"plausible\":\"قيم معقولة\",\"cp\":\"الاكتمال خلال 7 أيام\",\"phases\":\"الأطوار\",\"inverter\":\"حالة العاكس\"},\"rx\":{\"off\":\"لا قياس منذ {{since}}. تحقق من البوابة ومن اتصال الإنترنت.\",\"late\":\"آخر قياس في {{since}}: تأخر يتجاوز 30 دقيقة.\",\"ok\":\"آخر قياس استُلم قبل 4 دقائق.\",\"none\":\"لم يُستلم أي قياس بعد: المصدر ينتظر التشغيل التجريبي.\"},\"ts\":\"توقيت المعدّة متوافق مع المنصة (فارق أقل من ثانية).\",\"counter\":\"المؤشر في تزايد دائم، دون إعادة ضبط على الصفر.\",\"plausible\":\"القدرة المقيسة بين 0 و{{max}}، متوافقة مع التركيب.\",\"cp\":{\"count_zero\":\"لا فجوة قياس: {{list}}.\",\"count_one\":\"{{count}} فجوة قياس: {{list}}.\",\"count_two\":\"فجوتا قياس: {{list}}.\",\"count_few\":\"{{count}} فجوات قياس: {{list}}.\",\"count_many\":\"{{count}} فجوة قياس: {{list}}.\",\"count_other\":\"{{count}} فجوة قياس: {{list}}.\",\"source\":\"اكتمال 24 ساعة: {{pct}}.\",\"missing\":\"هذه الفترات لا تُحتسب كصفر.\",\"estimated\":\"تبقى مُعلَّمة «مقدَّرة».\",\"ok\":\"100٪ من القياسات المنتظرة موجودة.\",\"none\":\"لا قياس معتمد بعد: لم يُحسب الاكتمال.\"},\"gap\":{\"since\":\"منذ {{time}} اليوم\",\"phase\":\"الطور {{n}} يوم {{date}}\",\"day\":\"يوم {{date}}\"},\"gapJoin\":\"{{a}}، و{{b}}\",\"phases\":\"الأطوار الثلاثة موجودة.\",\"inverterFault\":\"عطب عزل مُبلَّغ عنه منذ 12:33. توجد تذكرة حرجة مفتوحة.\"},\"tech\":{\"title\":\"مواقعي\",\"kicker\":\"{{org}} · {{count}} مواقع\",\"mapAria\":\"خريطة مواقعي في الوطن القبلي\",\"you\":\"أنت\",\"searchLabel\":\"البحث عن موقع\",\"searchPlaceholder\":\"ابحث عن موقع أو مدينة\",\"km\":\"على بعد {{km}} km\",\"intervention\":\"تدخّل {{time}}\",\"mes\":\"MES {{date}}\",\"statusLine\":\"{{status}} · آخر قياس {{time}}\",\"route\":\"المسار\",\"file\":\"بطاقة الموقع\",\"routeToast\":\"تم فتح المسار إلى {{name}} في تطبيق الخرائط.\",\"emptyTitle\":\"لا موقع معيَّن\",\"emptyHint\":\"ليس لديك أي موقع معيَّن في «{{org}}». غيّر المؤسسة من تبويب المزيد.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/support.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"الدعم\",\"sub\":\"سؤال عن المنصة؟ يجيبك فريق STARK. يبقى الدعم متاحًا في وضع القراءة فقط.\",\"ticketsNote\":\"مشكلة في تركيب (عطل، إنذار، انخفاض الإنتاج)؟ تُعالج عبر تذكرة وليس عبر الدعم.\",\"ticketsLink\":\"الذهاب إلى التذاكر\",\"human\":{\"text\":\"محادثة مباشرة مع مستشار STARK. من الاثنين إلى السبت، 08:00 – 18:00.\",\"available\":\"مستشاران متاحان · الانتظار المقدّر 5 دقائق\",\"start\":\"بدء المحادثة\"},\"write\":{\"title\":\"كتابة طلب\",\"text\":\"رد كتابي خلال يوم عمل واحد. تابعه في «طلباتي».\",\"new\":\"+ طلب جديد\"},\"ai\":{\"title\":\"المساعد الذكي\",\"text\":\"إجابة فورية عن بياناتك. لا يحل محل المستشار.\",\"ask\":\"اطرح سؤالًا\",\"sub\":\"يجيب ويقترح روابط. لا يتصرف نيابة عنك في أي شيء.\",\"close\":\"إغلاق\",\"send\":\"إرسال\",\"suggest\":{\"missing\":\"لماذا «بيانات مفقودة»؟\",\"trial\":\"ماذا يحدث عند انتهاء التجربة؟\",\"action\":\"هل تستطيع التصرف نيابة عني؟\"},\"answer\":{\"missing\":\"عندما يتوقف العداد عن إرسال القياسات، لا تُحتسب الفترة أبدًا كصفر. تظهر مخططة وتشير المجاميع إلى أنها ناقصة.\",\"trial\":\"عند انتهاء التجربة (15 يومًا) يصبح الحساب للقراءة فقط: تطّلع على بياناتك وتصدّرها لكن لا يمكن تعديل شيء. وحدها STARK تغيّر هذه الحالة؛ راسل الدعم.\",\"action\":\"لا. أجيب وأقترح روابط، لكنني لا أنشئ ولا أعدّل ولا أغلق أي شيء.\",\"invite\":\"تُرسل الدعوة بالبريد الإلكتروني. إن لم تصل، تحقق من العنوان ومن البريد غير المرغوب فيه ثم راسل الدعم.\",\"fallback\":\"لا أملك معلومات كافية للإجابة بيقين. لمشكلة في تركيب افتح تذكرة؛ وإلا تحدّث إلى إنسان.\"},\"ticketsLink\":\"الذهاب إلى التذاكر\",\"noAction\":\"لا ينفّذ المساعد أي إجراء تقني نيابة عنك.\"},\"chat\":{\"title\":\"التحدث إلى إنسان\",\"sub\":\"محادثة مباشرة مع مستشار STARK\",\"end\":\"إنهاء المحادثة\",\"connecting\":\"جارٍ الاتصال بمستشار…\",\"joined\":\"انضمت Sana K. إلى المحادثة\",\"hello\":\"مرحبًا، أنا مستشارة في STARK. كيف أساعدك؟\",\"reply\":\"شكرًا على رسالتك، أنظر في الأمر حالًا.\",\"adviser\":\"Sana K. · دعم STARK\",\"write\":\"اكتب رسالة…\",\"send\":\"إرسال\"},\"list\":{\"title\":\"طلباتي\",\"count_enterprise_one\":\"{{count}} طلب · كل شركتك\",\"count_enterprise_other\":\"{{count}} طلبات · كل شركتك\",\"count_team_one\":\"{{count}} طلب · طلباتك وطلبات فريقك\",\"count_team_other\":\"{{count}} طلبات · طلباتك وطلبات فريقك\",\"count_mine_one\":\"{{count}} طلب · طلباتك\",\"count_mine_other\":\"{{count}} طلبات · طلباتك\",\"empty\":\"لا طلبات حاليًا\",\"emptyHint\":\"اكتب طلبًا أو تحدّث إلى إنسان.\",\"col\":{\"request\":\"الطلب\",\"status\":\"الحالة\",\"last\":\"آخر نشاط\"}},\"category\":{\"account\":\"الحساب والوصول\",\"data\":\"البيانات والقياسات\",\"reports\":\"التقارير والتصدير\",\"bills\":\"الفواتير التقديرية\",\"other\":\"سؤال آخر\"},\"status\":{\"waitStark\":\"بانتظار STARK\",\"answered\":\"تم استلام رد\",\"inProgress\":\"قيد المعالجة\",\"resolved\":\"تم الحل\"},\"when\":{\"today\":\"اليوم، {{time}}\",\"yesterday\":\"أمس، {{time}}\"},\"thread\":{\"opened\":\"{{id}} · فُتح في {{date}} عند {{time}}\",\"adviser\":\"{{name}} · دعم STARK\",\"attachment\":\"مرفق: {{name}}\",\"replyLabel\":\"رد\",\"replyPh\":\"الرد على الدعم…\",\"send\":\"إرسال\",\"sent\":\"تم إرسال الرسالة إلى الدعم.\"},\"form\":{\"title\":\"طلب جديد\",\"category\":\"الفئة\",\"site\":\"الموقع المعني\",\"optional\":\"(اختياري)\",\"noSite\":\"لا موقع محدد\",\"subject\":\"الموضوع\",\"subjectPh\":\"مثال: مستخدم لا يتلقى بريده الإلكتروني\",\"description\":\"الوصف\",\"descriptionPh\":\"صف ما يحدث ومنذ متى.\",\"attach\":\"+ إضافة لقطة شاشة\",\"removeFile\":\"إزالة اللقطة\",\"submit\":\"إرسال الطلب\",\"copy\":\"تم إرسال نسخة إلى {{email}}\",\"sent\":\"تم إرسال الطلب {{id}} إلى فريق STARK.\"},\"faq\":{\"title\":\"الأسئلة الشائعة\",\"missing\":{\"q\":\"لماذا تعرض بعض القيم «بيانات مفقودة»؟\",\"a\":\"عندما يتوقف العداد عن إرسال القياسات، لا تُحتسب الفترة أبدًا كصفر. تظهر مخططة وتشير المجاميع إلى أنها ناقصة.\"},\"trial\":{\"q\":\"ماذا يحدث عند انتهاء التجربة (15 يومًا)؟\",\"a\":\"يصبح الحساب للقراءة فقط: تطّلع على بياناتك وتصدّرها لكن لا يمكنك تعديل أي شيء. وحدها STARK تغيّر هذه الحالة؛ راسل الدعم.\"},\"ai\":{\"q\":\"هل يستطيع المساعد الذكي التصرف نيابة عني؟\",\"a\":\"لا. يجيب ويقترح روابط لكنه لا ينشئ ولا يعدّل ولا يغلق أي شيء. يجب التحقق من إجاباته.\"},\"meter\":{\"q\":\"كيف أربط عدادًا بموقع جديد؟\",\"a\":\"في التشغيل التجريبي، خطوة «العداد»، اختر العداد المقترح. تصل أولى القياسات خلال 15 دقيقة.\"}},\"seed\":{\"r0185\":{\"subject\":\"تمديد التجربة المجانية 15 يومًا\",\"m1\":\"تنتهي تجربتنا غدًا. نحتاج بضعة أيام إضافية لإنهاء التشغيل التجريبي.\",\"m2\":\"تم الاستلام. أُحيل طلبك إلى مسؤول STARK الذي يستطيع تمديد التجربة. الرد خلال 24 س.\"},\"r0179\":{\"subject\":\"مستخدم لا يتلقى بريد الدعوة\",\"m1\":\"فني دُعي أمس لا يتلقى بريد الدعوة. هل يمكنكم التحقق من العنوان؟\",\"m2\":\"أعدنا إرسال الدعوة. تذكّر التحقق من البريد غير المرغوب فيه.\"},\"r0158\":{\"subject\":\"فارق بين الفاتورة التقديرية وفاتورة STEG\",\"m1\":\"الفاتورة التقديرية لشهر أكتوبر أعلى بـ 4 % من فاتورة STEG المستلمة.\",\"m2\":\"يعود الفارق إلى REPORT غير معتمد. تم تصحيحه وإعادة حساب الفاتورة التقديرية.\"},\"r0188\":{\"subject\":\"فني لا يرى مهامه\",\"m1\":\"Rami (فني) لا يرى أي مهمة منذ هذا الصباح رغم أنني أسندت إليه مهمتين.\",\"m2\":\"كان وصوله مقتصرًا على موقع واحد. تم الإصلاح من جانب STARK: يرى الآن مهمتيه. هل يمكنك التأكيد؟\"},\"r0181\":{\"subject\":\"تصدير CSV ناقص لـ Maison Korba\",\"m1\":\"يتوقف تصدير CSV لـ Maison Korba عند 03/12. تنقص الأيام الثلاثة الأخيرة.\",\"m2\":\"نراجع التصدير. تبقى الأيام المفقودة فارغة وليست صفرًا. نعود إليك غدًا.\"},\"r0163\":{\"subject\":\"رمز عطل غير معروف في عاكس\",\"m1\":\"يعرض عاكس Ferme Grombalia رمز عطل لا أجده في المرجع.\",\"m2\":\"أُضيف الرمز إلى المرجع مع وصفه. يظهر الآن في التذاكر.\"},\"r0190\":{\"subject\":\"عداد موقع Kélibia لا يظهر\",\"m1\":\"أنهيت التشغيل التجريبي في Kélibia لكن لا قياسات تصل منذ يومين.\",\"m2\":\"العداد مصرّح به بشكل صحيح. نتحقق من ربطه بمصدر البيانات ونعود إليك اليوم.\"},\"r0176\":{\"subject\":\"دعوة عميل نهائي بالبريد الإلكتروني\",\"m1\":\"كيف أدعو عميلًا نهائيًا ليس لديه بريد إلكتروني بعد؟\",\"m2\":\"يحتاج العميل إلى بريد إلكتروني ليتلقى وصوله. يمكنك إدخاله في «عملائي».\"}},\"l2\":{\"title\":\"الدعم من المستوى 2\",\"sub\":\"الطلبات التي ترفعها المؤسسات إلى STARK.\",\"kpi\":{\"open\":\"مفتوحة\",\"openSub_one\":\"منها {{count}} عالية\",\"openSub_other\":\"منها {{count}} عالية\",\"waiting\":\"بانتظار المؤسسة\",\"waitingSub\":\"تذكير بعد 48 س\",\"first\":\"أول رد\",\"firstSub\":\"متوسط المدة\",\"resolved\":\"محلولة خلال 30 يومًا\"},\"filterLabel\":\"التصفية حسب الحالة\",\"filter\":{\"all\":\"الكل\",\"new\":\"جديدة\",\"inProgress\":\"قيد المعالجة\",\"waiting\":\"في الانتظار\",\"resolved\":\"محلولة\"},\"empty\":\"لا طلبات في هذا العرض\",\"col\":{\"id\":\"الرقم\",\"subject\":\"الموضوع\",\"org\":\"المؤسسة\",\"requester\":\"الطالب\",\"category\":\"الفئة\",\"priority\":\"الأولوية\",\"status\":\"الحالة\",\"assignee\":\"المكلّف\",\"age\":\"العمر\"},\"requester\":{\"admin\":\"مدير العميل\",\"exploitant\":\"المستغِل\",\"installateur\":\"المركّب\"},\"category\":{\"data\":\"البيانات\",\"account\":\"الحساب\",\"bills\":\"فاتورة تقديرية\",\"ai\":\"الذكاء الاصطناعي\"},\"priority\":{\"high\":\"عالية\",\"normal\":\"عادية\",\"low\":\"منخفضة\"},\"status\":{\"new\":\"جديدة\",\"inProgress\":\"قيد المعالجة\",\"waiting\":\"في الانتظار\",\"escalated\":\"مُصعَّدة\",\"resolved\":\"محلولة\"},\"ageNow\":\"< 1 س\",\"ageH\":\"{{count}} س\",\"ageD\":\"{{count}} ي\",\"member\":\"عضو\",\"internalNote\":\"ملاحظة داخلية\",\"attachment\":\"مرفق: {{name}}\",\"reply\":\"رد\",\"replyRequired\":\"اكتب رسالة قبل الإرسال.\",\"internal\":\"ملاحظة داخلية (غير مرئية للمؤسسة)\",\"changeStatus\":\"تغيير الحالة\",\"send\":\"رد\",\"addNote\":\"إضافة الملاحظة\",\"context\":\"السياق\",\"noteSaved\":\"تم حفظ الملاحظة الداخلية.\",\"replySent\":\"تم إرسال الرد إلى {{org}}.\",\"statusChanged\":\"{{id}}: الحالة «{{status}}».\"},\"l2seed\":{\"l0142\":{\"subject\":\"فارق إنتاج Growatt مقابل العداد\",\"m1\":\"في Villa Hammamet، الإنتاج المقروء على العاكس يتجاوز إنتاج العداد بـ 8 % منذ الاثنين. لقطة مرفقة.\",\"m2\":\"التحقق من نسبة محوّل التيار على PZ-0192.\",\"m3\":\"شكرًا. نحلل قياسات الأسبوع ونعود إليكم غدًا.\"},\"l0141\":{\"subject\":\"العميل لا يتلقى الدعوة\",\"m1\":\"لم يتلقَّ عميلنا أي بريد دعوة منذ ساعتين.\"},\"l0139\":{\"subject\":\"الفاتورة التقديرية مرتفعة جدًا\",\"m1\":\"تبدو الفاتورة التقديرية لنوفمبر مرتفعة جدًا مقارنة بالشهر الماضي.\",\"m2\":\"هل يمكنكم إخبارنا بتاريخ آخر فاتورة STEG فعلية؟\"},\"l0137\":{\"subject\":\"المساعد يجيب بالإنجليزية\",\"m1\":\"يجيب المساعد بالإنجليزية رغم أن لغة المؤسسة هي الفرنسية.\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/technicien.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "header": {
        "changeOrg": "تغيير المؤسسة، الحالية: {{name}}"
    },
    "tasks": {
        "title": "مهامي اليوم",
        "stats": {
            "interventions_zero": "تدخل",
            "interventions_one": "تدخل",
            "interventions_two": "تدخلان",
            "interventions_few": "تدخلات",
            "interventions_many": "تدخلًا",
            "interventions_other": "تدخل",
            "done_zero": "منتهية",
            "done_one": "منتهٍ",
            "done_two": "منتهيان",
            "done_few": "منتهية",
            "done_many": "منتهيًا",
            "done_other": "منتهية",
            "critical_zero": "حرجة",
            "critical_one": "حرج",
            "critical_two": "حرجان",
            "critical_few": "حرجة",
            "critical_many": "حرجًا",
            "critical_other": "حرجة"
        },
        "severity": {
            "critical": "حرج",
            "major": "مهم",
            "done": "منتهٍ"
        },
        "titles": {
            "isolation": "إصلاح · عطل في العزل",
            "meters": "فحص العدادات · موقع غير متصل",
            "mnt": "صيانة وقائية (MNT)",
            "inverterCheck": "فحص العاكس",
            "meterReading": "قراءة العداد"
        },
        "addresses": {
            "korba": "طريق منزل بوزلفة، قربة",
            "hammamet": "الطريق السياحي، الحمامات",
            "kelibia": "شارع الشاطئ، قليبية"
        },
        "doneAt": "انتهى على الساعة {{time}} · تم إرسال قائمة المراجعة",
        "start": "بدء التدخل",
        "resume": "استئناف التدخل",
        "route": "المسار",
        "routeToast": "تم فتح المسار إلى {{site}} ({{address}}) في تطبيق الخرائط.",
        "emptyTitle": "لا توجد مهام اليوم",
        "emptyText": "لا شيء مبرمج لك لدى {{org}} اليوم."
    },
    "more": {
        "kicker": "الحساب والإعدادات",
        "title": "المزيد",
        "work": "العمل",
        "myOrg": "مؤسستي",
        "change": "تغيير",
        "done": "التدخلات المنتهية",
        "doneSub": "{{count}} هذا الشهر",
        "doneMore": "آخر {{shown}} تدخلات من أصل {{count}} هذا الشهر.",
        "availability": "أوقات توفري",
        "absent": "غائب يوم {{date}}",
        "noAbsence": "لا توجد غيابات مبرمجة",
        "docs": "الوثائق التقنية",
        "docsSub": "بطاقات العواكس، المخططات",
        "app": "التطبيق",
        "notifications": "الإشعارات",
        "notificationsSub": "الإنذارات الحرجة والمهام الجديدة",
        "language": "اللغة",
        "offline": "وضع عدم الاتصال",
        "offlineSub": "تم تنزيل مهام اليوم على الساعة {{time}}",
        "help": "المساعدة",
        "assistant": "مساعد الذكاء الاصطناعي",
        "assistantSub": "مُولَّد بالذكاء الاصطناعي · يجب التحقق منه",
        "human": "التحدث إلى شخص",
        "humanSub": "دعم STARK، 08:00 – 18:00",
        "privacy": "الخصوصية",
        "logout": "تسجيل الخروج",
        "version": "STARK للتقني · الإصدار {{version}}"
    },
    "org": {
        "title": "تغيير المؤسسة",
        "lead": "تتغير مهامك وإنذاراتك ومواقعك بحسب المؤسسة المختارة.",
        "sub_zero": "تقني · {{count}} مؤسسة",
        "sub_one": "تقني · {{count}} مؤسسة",
        "sub_two": "تقني · مؤسستان",
        "sub_few": "تقني · {{count}} مؤسسات",
        "sub_many": "تقني · {{count}} مؤسسة",
        "sub_other": "تقني · {{count}} مؤسسة",
        "exploitant": "المشغّل",
        "today_zero": "{{count}} تدخل اليوم",
        "today_one": "{{count}} تدخل اليوم",
        "today_two": "تدخلان اليوم",
        "today_few": "{{count}} تدخلات اليوم",
        "today_many": "{{count}} تدخلًا اليوم",
        "today_other": "{{count}} تدخل اليوم",
        "noTask": "لا توجد مهام اليوم",
        "critical_zero": "{{count}} حرجة",
        "critical_one": "{{count}} حرج",
        "critical_two": "{{count}} حرجان",
        "critical_few": "{{count}} حرجة",
        "critical_many": "{{count}} حرجًا",
        "critical_other": "{{count}} حرجة",
        "invite": "طلب جديد: تدعوك <b>{{name}}</b> إلى الانضمام إلى فريقها.",
        "refuse": "رفض",
        "accept": "قبول",
        "account": "حسابي",
        "sessions": "جلساتي",
        "nav": "حسابي",
        "back": "الرجوع إلى المزيد",
        "switched": "المؤسسة النشطة: {{name}}",
        "joined": "لقد انضممت إلى {{name}}.",
        "declined": "تم رفض دعوة {{name}}."
    },
    "availability": {
        "reasons": {
            "leave": "عطلة",
            "training": "تدريب",
            "other": "أخرى"
        },
        "none": "لا توجد غيابات مبرمجة",
        "date": "تاريخ الغياب",
        "reason": "السبب",
        "add": "إضافة الغياب",
        "added": "تمت إضافة الغياب يوم {{date}}.",
        "removed": "تم حذف الغياب.",
        "remove": "حذف",
        "removeAria": "حذف غياب يوم {{date}}",
        "past": "اختر تاريخًا ابتداءً من اليوم"
    },
    "docs": {
        "inverters": "بطاقات العواكس",
        "diagrams": "المخططات الكهربائية",
        "checklist": "قائمة مراجعة الصيانة",
        "download": "تنزيل",
        "downloaded": "تم تنزيل {{name}}.",
        "placeholder": "وثيقة تجريبية (محتوى وهمي)."
    },
    "notif": {
        "critical": {
            "title": "الإنذارات الحرجة",
            "sub": "فوريًا، حتى دون اتصال"
        },
        "tasks": {
            "title": "المهام الجديدة",
            "sub": "بمجرد إسناد تدخل إليك"
        }
    },
    "assistant": {
        "suggest1": "ماذا يعني عطل العزل؟",
        "suggest2": "ماذا أتحقق في العاكس؟",
        "question": "سؤالك",
        "placeholder": "اكتب سؤالك…",
        "send": "إرسال",
        "typing": "المساعد يكتب…",
        "log": "المحادثة مع المساعد",
        "suggestions": "أسئلة مقترحة",
        "answers": {
            "isolation": "عطل العزل يعني تسرب تيار نحو الأرض. اقطع الإنتاج في الجانب المستمر (DC) قبل أي تدخل وقِس مقاومة العزل لكل سلسلة.",
            "inverter": "في العاكس، تحقق من المؤشر ورمز العطل المعروض وجهد السلاسل. دوّنها في قائمة المراجعة قبل إعادة تشغيل أي شيء.",
            "noAction": "لا أستطيع التحكم في المنشأة ولا تغيير أي شيء فيها: أجيب فقط. للمساعدة البشرية، اضغط «التحدث إلى شخص».",
            "fallback": "ليست لدي إجابة عن هذا السؤال. اضغط «التحدث إلى شخص»: سيردّ عليك دعم STARK."
        }
    },
    "privacy": {
        "p1": "يعرض STARK فقط مواقع مؤسستك النشطة ونطاقك.",
        "p2": "تُسجَّل مواقعك وإجراءاتك في سجل التدقيق الخاص بمؤسستك.",
        "p3": "لا يرى مساعد الذكاء الاصطناعي بيانات المؤسسات الأخرى ولا ينفّذ أي إجراء تقني."
    },
    "sessions": {
        "places": {
            "korba": "قربة",
            "nabeul": "نابل"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/ar/tickets.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"التذاكر والإنذارات\",\"sub\":{\"admin\":\"كل إنذار يفتح تذكرة. يسندها المشغّل إلى فنّي؛ وأنتم تتابعون وتعلّقون.\",\"installateur\":\"التذاكر المتعلقة بتركيباتكم: تحفّظات التشغيل والضمان وطلبات المشغّل.\",\"exploitant\":\"كل إنذار يفتح تذكرة. أسندوها إلى فنّي من فريقكم.\"},\"excelHint\":\"جدول منسّق، ورقة لكل موقع\",\"reportBtn\":\"+ الإبلاغ عن مشكلة\",\"openBtn\":\"+ فتح تذكرة\",\"kpi\":{\"open\":\"مفتوحة\",\"openSub_one\":\"منها {{count}} حرجة\",\"openSub_other\":\"منها {{count}} حرجة\",\"unassigned\":\"غير مسندة\",\"since\":\"منذ {{age}}\",\"none\":\"لا شيء\",\"inField\":\"قيد التدخل\",\"inFieldSub\":\"فنّي في الموقع أو مبرمج\",\"resolved\":\"حُلّت هذا الشهر\",\"avg\":\"متوسط المدة {{duration}}\"},\"tab\":{\"open\":\"مفتوحة\",\"unassigned\":\"غير مسندة\",\"inProgress\":\"قيد التنفيذ\",\"resolved\":\"محلولة\",\"all\":\"الكل\"},\"tabEx\":{\"toAssign\":\"للإسناد\",\"assigned\":\"مسندة\",\"inProgress\":\"قيد التنفيذ\",\"waiting\":\"قيد الانتظار\",\"resolved\":\"محلولة 7 أيام\"},\"tabsLabel\":\"تصفية التذاكر\",\"search\":\"ابحث عن تذكرة أو موقع\",\"filter\":{\"site\":\"الموقع\",\"severity\":\"الخطورة\",\"exploitant\":\"المشغّل\",\"allSites\":\"كل المواقع\",\"allSeverities\":\"كل درجات الخطورة\",\"allExploitants\":\"كل المشغّلين\"},\"col\":{\"severity\":\"الخطورة\",\"ticket\":\"التذكرة\",\"site\":\"الموقع\",\"opened\":\"تاريخ الفتح\",\"status\":\"الحالة\",\"assignee\":\"مسندة إلى\",\"age\":\"العمر\",\"technician\":\"الفنّي\",\"date\":\"التاريخ\",\"reason\":\"السبب\"},\"openLink\":\"فتح ›\",\"ago\":\"منذ {{age}}\",\"toAssignLabel\":\"للإسناد\",\"aiRule\":\"لا يمكن لمساعد الذكاء الاصطناعي إنشاء تذكرة حرجة ولا إغلاقها.\",\"warranty\":\"(ضمان؟)\",\"severity\":{\"critical\":\"حرجة\",\"major\":\"كبرى\",\"minor\":\"صغرى\",\"info\":\"معلومة\"},\"status\":{\"new\":\"غير مسندة\",\"assigned\":\"مسندة\",\"in_progress\":\"قيد التنفيذ\",\"waiting\":\"قيد الانتظار\",\"planned\":\"تدخّل مبرمج\",\"closed\":\"محلولة\"},\"statusEx\":{\"new\":\"جديدة\",\"assigned\":\"مسندة\",\"in_progress\":\"قيد التنفيذ\",\"waiting\":\"قيد الانتظار\",\"planned\":\"مبرمجة\",\"closed\":\"محلولة\"},\"kind\":{\"autoAlarm\":\"إنذار تلقائي\",\"noData\":\"لا قياسات\",\"meter\":\"عدّاد\",\"request\":\"طلب\",\"dataCheck\":\"مراقبة البيانات\",\"client\":\"عميل\",\"manual\":\"إبلاغ\"},\"kindEx\":{\"autoAlarm\":\"إنذار\",\"noData\":\"إنذار\",\"meter\":\"عدّاد\",\"request\":\"طلب\",\"dataCheck\":\"مراقبة البيانات\",\"client\":\"عميل\",\"manual\":\"إبلاغ\"},\"empty\":{\"title\":\"لا توجد تذاكر\",\"hint\":\"غيّروا المرشحات أو التبويب لعرض تذاكر أخرى.\"},\"csv\":{\"title\":\"الموضوع\"},\"detail\":{\"label\":\"تفاصيل التذكرة\",\"drawerTitle\":\"تفاصيل التذكرة\",\"none\":\"اختاروا تذكرة\",\"criticalRule\":\"لا يمكن للعميل إغلاق هذه التذكرة بنفسه (حرجة).\",\"closedOn\":\"أُغلقت التذكرة في {{date}}.\"},\"tl\":{\"alarm\":\"تم استلام الإنذار\",\"opened\":\"فُتحت التذكرة\",\"openedAuto\":\"فُتحت التذكرة تلقائيًا\",\"openedBy\":\"فتح التذكرة {{name}}\",\"assigned\":\"أُسندت إلى {{name}}\",\"started\":\"تولّاها {{name}}\",\"planned\":\"تم برمجة التدخّل\",\"plannedFor\":\"التدخّل مبرمج في {{date}}\",\"waiting\":\"وُضعت قيد الانتظار\",\"closed\":\"أُغلقت التذكرة\",\"unassigned\":\"غير مسندة\",\"since\":\"منذ {{age}}\"},\"assign\":{\"to\":\"إسناد إلى\",\"note\":\"ملاحظة للفنّي\",\"submit\":\"إسناد التذكرة\",\"reassign\":\"إعادة إسناد التذكرة\",\"placeholder\":\"اختاروا فنّيًا\",\"error\":\"اختاروا فنّيًا\",\"busy\":\"في تدخّل، متاح في {{time}}\",\"free\":\"متاح\",\"done\":\"تم إسناد التذكرة {{ref}} إلى {{name}}.\"},\"hold\":{\"button\":\"وضع قيد الانتظار\",\"reason\":\"في انتظار قطعة أو إذن دخول\",\"done\":\"وُضعت التذكرة {{ref}} قيد الانتظار.\"},\"close\":{\"button\":\"إغلاق التذكرة\",\"title\":\"إغلاق التذكرة\",\"resolution\":\"الحل\",\"error\":\"صِفوا الحل قبل الإغلاق\",\"submit\":\"إغلاق\",\"done\":\"أُغلقت التذكرة {{ref}}.\",\"criticalNote\":\"تذكرة حرجة: يُسجَّل الإغلاق في سجل التدقيق.\"},\"comment\":{\"title\":\"التعليقات\",\"none\":\"لا توجد تعليقات حاليًا.\",\"label\":\"إضافة تعليق\",\"placeholder\":\"اكتبوا تعليقًا…\",\"submit\":\"تعليق\",\"error\":\"اكتبوا تعليقًا\",\"done\":\"تمت إضافة التعليق.\"},\"create\":{\"titleReport\":\"الإبلاغ عن مشكلة\",\"titleOpen\":\"فتح تذكرة\",\"sub\":\"يُنشئ التذكرة شخص؛ لا يمكن لمساعد الذكاء الاصطناعي فعل ذلك.\",\"site\":\"الموقع\",\"sitePlaceholder\":\"اختاروا موقعًا\",\"severity\":\"الخطورة\",\"subject\":\"الموضوع\",\"description\":\"الوصف\",\"descriptionHint\":\"ما تلاحظونه ومنذ متى وتأثيره.\",\"submitReport\":\"إبلاغ\",\"submitOpen\":\"فتح التذكرة\",\"done\":\"تم إنشاء التذكرة {{ref}}.\",\"errors\":{\"site\":\"اختاروا موقعًا\",\"severity\":\"اختاروا درجة الخطورة\",\"title\":\"أدخلوا موضوع التذكرة\",\"description\":\"صِفوا المشكلة\"}},\"intTitle\":\"التدخّلات\",\"intSub\":{\"admin\":\"تدخّلات الفنيين في مواقعكم: المبرمجة والجارية والمنتهية.\",\"exploitant\":\"تدخّلات فريقكم: تبرمجونها وتتابعون عمل الفنيين.\"},\"intTab\":{\"upcoming\":\"القادمة\",\"ongoing\":\"الجارية\",\"done\":\"المنتهية\"},\"today\":\"اليوم\",\"toConfirm\":\"للتأكيد\",\"unassigned\":\"غير مسند\",\"intStatus\":{\"enroute\":\"في الطريق\",\"planned\":\"مبرمجة\",\"toPlan\":\"للبرمجة\",\"done\":\"منتهية\"},\"intEmpty\":\"لا توجد تدخّلات\",\"intEmptyHint\":\"لا شيء في هذا التبويب حاليًا.\",\"report\":{\"title\":\"تقرير التدخّل\",\"detail\":\"تفاصيل التدخّل\",\"motif\":\"السبب\",\"finding\":\"المعاينة\",\"duration\":\"المدة في الموقع\",\"result\":\"النتيجة\",\"slot\":\"الفترة\",\"noReportYet\":\"التقرير\",\"noReportHint\":\"متاح عند إغلاق التدخّل.\",\"photos\":\"عرض الصور ({{count}})\",\"pdf\":\"تنزيل ملف PDF\",\"photosTitle\":\"صور التدخّل\",\"photoAlt\":\"الصورة {{n}}\"},\"plan\":{\"plan\":\"برمجة…\",\"replan\":\"إعادة البرمجة…\",\"seeReport\":\"عرض التفاصيل\",\"title\":\"برمجة التدخّل\",\"date\":\"التاريخ\",\"from\":\"البداية\",\"to\":\"النهاية\",\"submit\":\"برمجة\",\"done\":\"تمت برمجة التدخّل {{ref}}.\",\"errors\":{\"date\":\"اختاروا تاريخًا\",\"time\":\"أدخلوا الوقت\",\"order\":\"يجب أن تلي ساعة النهاية ساعة البداية\"}},\"tech\":{\"alarmsTitle\":\"الإنذارات والتذاكر\",\"all\":\"الكل\",\"sev\":{\"critical\":\"حرجة\",\"major\":\"كبرى\",\"minor\":\"صغرى\"},\"filter\":\"التصفية حسب الخطورة\",\"sorted\":\"مرتبة حسب الخطورة ثم الأقدمية · المواقع المسندة إليكم\",\"empty\":\"لا يوجد إنذار للمعالجة\",\"emptyHint\":\"تظهر هنا الإنذارات الجديدة لمواقعكم.\",\"take\":\"تولّي المهمة\",\"taken\":\"تم تولّي التذكرة {{ref}}.\",\"openJob\":\"فتح التدخّل ›\",\"orgPicker\":\"تغيير المؤسسة: {{org}}\"},\"techStatus\":{\"mine\":\"مسندة إليكم\",\"unassigned\":\"غير مسندة\",\"new\":\"غير مسندة\",\"assigned\":\"مسندة\",\"in_progress\":\"قيد التنفيذ\",\"waiting\":\"قيد الانتظار\",\"planned\":\"مبرمجة\",\"closed\":\"مغلقة\"},\"job\":{\"back\":\"مهامي\",\"state\":{\"planned\":\"مبرمجة\",\"in_progress\":\"قيد التنفيذ\",\"closed\":\"منتهية\"},\"duration\":\"المدة\",\"status\":\"الحالة\",\"maintenance\":\"صيانة\",\"maintenanceTitle\":\"صيانة وقائية\",\"checklist\":\"قائمة التحقق الإلزامية\",\"required\":\"إلزامي\",\"doneAt\":\"أُنجز في {{time}}\",\"photos\":\"الصور\",\"photosCount\":\"{{n}} من {{min}} على الأقل\",\"addPhoto\":\"+ صورة\",\"parts\":\"القطع المستعملة\",\"noParts\":\"لم تُستعمل أي قطعة.\",\"addPart\":\"+ إضافة قطعة\",\"less\":\"أقل: {{part}}\",\"more\":\"أكثر: {{part}}\",\"partAdded\":\"تمت إضافة {{part}}.\",\"report\":\"التقرير\",\"errors\":{\"report\":\"اكتبوا التقرير قبل الإغلاق\"},\"reassign\":\"طلب إعادة الإسناد\",\"reassignSub\":\"يُبلَّغ المشغّل ويختار فنّيًا آخر.\",\"reassignReason\":\"السبب\",\"reassignSubmit\":\"إرسال الطلب\",\"reassignDone\":\"أُرسل طلب إعادة الإسناد إلى المشغّل.\",\"reassignSent\":\"تم طلب إعادة الإسناد: أُبلغ المشغّل.\",\"close\":\"إغلاق التدخّل\",\"hintChecklist_one\":\"أكملوا قائمة التحقق (بقيت {{count}} نقطة) للإغلاق.\",\"hintChecklist_other\":\"أكملوا قائمة التحقق (بقيت {{count}} نقاط) للإغلاق.\",\"hintPhotos_one\":\"أضيفوا {{count}} صورة للإغلاق.\",\"hintPhotos_other\":\"أضيفوا {{count}} صور للإغلاق.\",\"hintReady\":\"كل شيء جاهز: يمكنكم الإغلاق.\",\"start\":\"بدء التدخّل\",\"started\":\"بدأ التدخّل.\",\"closedToast\":\"أُغلق التدخّل وحُلّت التذكرة.\",\"closedAt\":\"أُغلق التدخّل في {{time}}.\",\"notFound\":\"التدخّل غير موجود\",\"durationFmt\":\"{{h}} س {{m}}\"},\"age\":{\"dh\":\"{{d}} ي {{h}} س\",\"d\":\"{{d}} ي\",\"hm\":\"{{h}} س {{m}}\",\"m\":\"{{m}} د\"},\"fx\":{\"isolation\":\"عطب في عزل المحوّل\",\"offline\":\"الموقع غير متصل\",\"highVoltage\":\"جهد الشبكة مرتفع\",\"estimatedRepeated\":\"قيم مقدّرة متكرّرة\",\"estimatedBill\":\"سؤال حول الفاتورة المقدّرة\",\"phase3\":\"المرحلة 3 لا تستجيب\",\"commissioning\":\"تشغيل يجب إنهاؤه\",\"lowProduction\":\"انخفاض الإنتاج\",\"meterOffline\":\"العدّاد غير متصل\",\"inverterRestart\":\"إعادة تشغيل المحوّل\",\"cleaning\":\"تنظيف الألواح\",\"safetyStop\":\"المحوّل في إيقاف أمان\",\"noMeasure\":\"لا قياسات واردة\",\"gridHigh\":\"جهد الشبكة فوق العتبة\",\"waitingPart\":\"في انتظار قطعة\",\"resolved\":\"تم حل المشكلة\",\"gateway\":\"البوابة\",\"meter\":\"العدّاد\",\"fourSources\":\"4 مصادر\",\"megohmmeter\":\"تذكّروا جهاز قياس العزل.\",\"maintenance\":\"صيانة\",\"photoNew\":\"صورة مضافة\",\"photoPanels\":\"صورة الألواح\",\"photoInverter\":\"صورة المحوّل\",\"offlineGateway\":\"الموقع غير متصل · البوابة\",\"endCommissioning\":\"إنهاء التشغيل\",\"cleaningCheck\":\"تنظيف الألواح وفحص الموصّلات\",\"dustConnectors\":\"غبار كثيف، شدّ موصّلين MC4\",\"prodUp\":\"الإنتاج +6٪ في اليوم التالي\",\"gatewayReset\":\"إعادة تشغيل البوابة\",\"gatewayFound\":\"البوابة متوقفة، أُعيدت الطاقة\",\"dataBack\":\"عادت القياسات في أقل من ساعة\",\"meterReplace\":\"استبدال العدّاد\",\"meterFound\":\"عدّاد معطّل\",\"readingsOk\":\"القراءات مطابقة\",\"inverterCheck\":\"فحص المحوّل\",\"inverterFound\":\"تم تنظيف المروحة المسدودة\",\"noFault\":\"لا عطب بعد الفحص\",\"c\":{\"cutInverter\":\"فصل المحوّل ومفتاح العزل DC\",\"measureIso\":\"قياس عزل كل سلسلة\",\"chain2\":\"السلسلة 2: 0٫3 MΩ\",\"inspect\":\"فحص الموصّلات والكابلات\",\"defectFound\":\"تم العثور على العطب\",\"replace\":\"استبدال القطعة المعطّلة\",\"mc4\":\"موصّل MC4\",\"remeasure\":\"القياس مجددًا (≥ 1 MΩ)\",\"restart\":\"إعادة التشغيل والتحقق من الإنتاج\",\"powerGateway\":\"التحقق من تغذية البوابة\",\"checkRouter\":\"فحص الموجّه والاتصال\",\"restartGateway\":\"إعادة تشغيل البوابة\",\"checkUplink\":\"التحقق من عودة القياسات\",\"confirmData\":\"تأكيد الاستئناف مع المشغّل\",\"visual\":\"فحص بصري للألواح\",\"clean\":\"تنظيف الألواح\",\"torque\":\"فحص إحكام الموصّلات\",\"logs\":\"قراءة سجلات المحوّل\"},\"p\":{\"mc4\":\"موصّل MC4 (زوج)\",\"fuse\":\"مصهر 10 A\",\"cable\":\"كابل شمسي 6 mm² (م)\",\"spd\":\"مانعة صواعق DC\",\"breaker\":\"قاطع DC\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/admin.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"head\":{\"p1\":\"P1\",\"w7\":\"W7\",\"p2\":\"P2\"},\"dash\":{\"greeting\":\"Hello {{name}},\",\"sub\":\"Here is the performance of your {{count}} installations today.\",\"kpi\":{\"prod\":\"Production today\",\"auto\":\"Self-consumption\",\"inj\":\"Grid injection\",\"steg\":\"STEG supplement\"},\"vsYesterday\":\"{{arrow}} {{pct}} % vs yesterday\",\"atTime\":\"at {{time}}\",\"autoRate\":\"Self-consumption rate {{pct}} %\",\"surplus\":\"surplus sent to the grid\",\"coverRate\":\"Coverage rate {{pct}} %\",\"evolution\":\"Energy trend\",\"periodsLabel\":\"Chart period\",\"periods\":{\"day\":\"Day\",\"week\":\"Week\",\"month\":\"Month\",\"year\":\"Year\",\"custom\":\"Custom\"},\"from\":\"From\",\"to\":\"To\",\"seriesProd\":\"Production\",\"seriesCons\":\"Consumption\",\"seriesAuto\":\"Self-consumption\",\"chartAria\":{\"day\":\"Daily curve per quarter hour up to 14:45, all sites\",\"week\":\"Curve of the last 7 days, all sites\",\"month\":\"Curve of the last 30 days, all sites\",\"year\":\"Curve of the last 12 months, all sites\",\"custom\":\"Curve of the chosen period, all sites\"},\"now\":\"now\",\"chartNote\":{\"day\":\"kWh per quarter hour · 7 sites · Villa Hammamet without measurement since 11:35 (not counted)\",\"days\":\"kWh per day · 7 sites · Villa Hammamet without measurement since 11:35 (not counted)\",\"months\":\"kWh per month · 7 sites · Villa Hammamet without measurement since 11:35 (not counted)\"},\"cover\":{\"title\":\"Consumption coverage\",\"center\":\"coverage\",\"aria\":\"{{solar}} % of consumption covered by solar, {{steg}} % by STEG\"},\"alerts\":{\"title\":\"Recent alerts\",\"seeAll\":\"See all →\",\"missing\":\"Missing data\",\"missingSub\":\"Villa Hammamet · since 11:35\",\"attention\":\"Warning\",\"critical\":\"Critical inverter alarm\",\"criticalSub\":\"Maison Korba · insulation fault\",\"criticalBadge\":\"Critical\",\"commissioning\":\"Commissioning in progress\",\"commissioningSub\":\"Kiosque Soliman · partial measurements\",\"info\":\"Info\"},\"sites\":{\"title\":\"My sites\",\"seeAll\":\"See all →\",\"ok\":\"In service\",\"fault\":\"Faulty\",\"detail\":\"{{kwc}} kWc · {{kwh}} kWh\"},\"quality\":{\"title\":\"Data quality\",\"of30\":\"of measurements received over 30 days\",\"detail\":\"1 site with missing data · 1 site with estimated values\"},\"assistant\":{\"title\":\"AI assistant\",\"sub\":\"Ask questions about your sites, tickets or estimated bills.\",\"cta\":\"▸ Chat now\",\"footer\":\"✦ AI-generated · To be checked before any decision\"}},\"users\":{\"invite\":\"+ Invite a user\",\"searchLabel\":\"Search for a user\",\"searchPlaceholder\":\"Search for a name or an e-mail…\",\"filtersLabel\":\"Filter by role\",\"chips\":{\"all\":\"All\",\"exploitant\":\"Operators\",\"installateur\":\"Installers\",\"technicien\":\"Technicians\",\"client\":\"Clients\",\"invited\":\"Invitations\"},\"col\":{\"user\":\"User\",\"role\":\"Role\",\"attached\":\"Attached to\",\"state\":\"Status\",\"lastLogin\":\"Last login\",\"actions\":\"Actions\"},\"status\":{\"active\":\"Active\",\"invited\":\"Invitation pending\",\"disabled\":\"Disabled\"},\"justNow\":\"just now\",\"never\":\"never\",\"act\":{\"disable\":\"Disable\",\"enable\":\"Reactivate\",\"resend\":\"Resend\",\"remove\":\"Remove\",\"none\":\"—\",\"for\":\"{{action}}: {{name}}\"},\"toast\":{\"invited\":\"Invitation sent to {{email}}.\",\"invitedExisting\":\"Invitation sent to {{email}}: this technician keeps their existing account.\",\"resent\":\"Invitation resent to {{email}}.\",\"disabled\":\"Access of {{name}} disabled.\",\"enabled\":\"Access of {{name}} reactivated.\",\"removed\":\"{{name}} has been removed from your company.\"},\"confirm\":{\"disableTitle\":\"Disable {{name}}?\",\"disableBody\":\"{{name}} will no longer be able to sign in. You can reactivate access at any time.\",\"removeTitle\":\"Remove {{name}}?\",\"removeBody\":\"{{name}} will be removed from your company. Their history stays in the audit log.\"},\"drawer\":{\"title\":\"Invite a user\",\"email\":\"E-mail address\",\"knownElsewhere\":\"This technician already works for another company. They will receive an invitation to join Cap Bon Énergie, without creating a new account.\",\"firstName\":\"First name\",\"lastName\":\"Last name\",\"role\":\"Role\",\"attached\":\"Attached to\",\"cancel\":\"Cancel\",\"send\":\"Send the invitation\",\"alreadyMember\":\"This address already belongs to a user of your company.\",\"attachedRequired\":\"Choose who this user is attached to\",\"adminSelf\":\"Sana Ferchichi (Client admin)\"},\"roleNames\":{\"exploitant\":\"Operator\",\"installateur\":\"Installer\",\"technicien\":\"Technician\",\"client\":\"Client\",\"admin\":\"Client admin\"},\"attachedOption\":\"{{name}} ({{role}})\",\"audit\":{\"invite\":\"Invitation sent to {{email}} ({{role}})\",\"disable\":\"Access disabled\",\"enable\":\"Access reactivated\",\"remove\":\"User removed\",\"resend\":\"Invitation resent to {{email}}\",\"objUser\":\"User\"}},\"ai\":{\"sub\":\"Configure the AI assistant for your company. Some rules are set by STARK and cannot be changed.\",\"stats\":{\"questions\":\"Questions this month\",\"questionsSub\":\"by {{count}} users\",\"handed\":\"Handed over to a human\",\"handedSub\":\"{{pct}} % of conversations\",\"refused\":\"Clients who declined AI\",\"refusedSub\":\"out of {{count}} clients\"},\"access\":{\"title\":\"Access to the assistant\",\"enabled\":\"Assistant enabled\",\"enabledSub\":\"For the whole organisation\",\"admin\":\"Client admin\",\"adminSub\":\"You\",\"exploitant\":\"Operators\",\"exploitantSub\":\"Med Trabelsi, Ines Gharsalli\",\"technicien\":\"Technicians\",\"technicienSub\":\"In the mobile app\",\"installateur\":\"Installers\",\"installateurSub\":\"Anis Bouzid\",\"client\":\"End clients\",\"clientSub\":\"Each client can decline AI in their account\",\"disabledHint\":\"Enable the assistant to set access by role.\"},\"fixed\":{\"title\":\"Fixed rules\",\"imposed\":\"Imposed by STARK\",\"generated\":\"Mention « AI-generated » on every answer\",\"verify\":\"Reminder « To be checked before any decision »\",\"human\":\"Button « Talk to a human » always visible\",\"noAction\":\"No technical action by the AI\",\"noActionSub\":\"It does not create, modify or close anything\"},\"reads\":{\"title\":\"What the AI can read\",\"only\":\"Only the data of Cap Bon Énergie\",\"i1\":\"Measurements and summaries of your 7 sites\",\"i2\":\"Tickets, interventions and planning\",\"i3\":\"Estimated bills\",\"i4\":\"Never the data of another company\",\"recent\":\"See recent conversations\"},\"lang\":{\"title\":\"Language of the answers\",\"group\":\"Language of the AI answers\",\"hint\":\"By default, the AI answers in the user’s language.\"},\"toast\":{\"on\":\"« {{label}} » enabled.\",\"off\":\"« {{label}} » disabled.\",\"lang\":\"Answer language: {{lang}}.\"},\"audit\":{\"object\":\"AI of my organisation\",\"toggle\":\"{{label}}: {{from}} → {{to}}\",\"on\":\"enabled\",\"off\":\"disabled\",\"lang\":\"Answer language: {{lang}}\"},\"drawer\":{\"title\":\"Recent conversations\",\"sub\":\"Questions asked to the assistant by your users.\",\"handed\":\"Handed over to a human\",\"by\":\"{{name}} · {{when}}\",\"empty\":\"No recent conversation.\",\"conv\":{\"c1q\":\"What is the production of Résidence Nabeul Centre today?\",\"c1a\":\"Résidence Nabeul Centre produced 58.2 kWh at 14:47, 6 % more than yesterday.\",\"c2q\":\"Why has Villa Hammamet stopped sending measurements?\",\"c2a\":\"No measurement has been received since 11:35. An intervention is planned today at 14:00.\",\"c3q\":\"Can you close the Maison Korba ticket?\",\"c3a\":\"I cannot perform any technical action. A human from the STARK team will answer you.\",\"c4q\":\"What is my estimated STEG bill for November?\",\"c4a\":\"Your estimated November bill is ready in « Bills to validate ».\"}}},\"org\":{\"trialBadge\":\"Free trial\",\"activeBadge\":\"Active account\",\"readOnlyBadge\":\"Read-only\",\"suspendedBadge\":\"Suspended account\",\"daysLeft_one\":\"day left\",\"daysLeft_other\":\"days left\",\"daysLeft_zero\":\"day left\",\"elapsed\":\"{{done}} days elapsed out of {{total}}\",\"heroTrialDay\":\"Your trial ends tomorrow, on {{date}}\",\"heroTrialToday\":\"Your trial ends today, on {{date}}\",\"heroTrialDays\":\"Your trial ends in {{count}} days, on {{date}}\",\"heroTrialBody\":\"To keep creating and editing, ask STARK to activate your account. Activation is done by the STARK team; no payment is made on the platform.\",\"heroReadOnly\":\"Your account is read-only\",\"heroReadOnlyBody\":\"Your 15-day trial is over. You can view and export your data but can no longer change anything. Only STARK can change this status: write to the STARK team to request activation.\",\"heroActive\":\"Your account is active\",\"heroActiveBody\":\"All features are available. Only the STARK team can change the status of your organisation.\",\"heroSuspended\":\"Your company’s access is suspended\",\"heroSuspendedBody\":\"Contact STARK to find out the reason and reactivate your access. Only the STARK team can change this status.\",\"how\":{\"title\":\"How do I activate my account?\",\"s1\":\"Contact the STARK team by e-mail or phone.\",\"s2\":\"STARK tells you the terms and confirms your activation.\",\"s3\":\"Your status changes to « Active »: all features remain available.\",\"write\":\"Write to STARK\",\"phone\":\"+216 71 000 000\",\"hours\":\"support@stark.tn · Monday to Friday, 8:30 – 17:30\",\"toConfirm\":\"(contact details to be confirmed)\",\"active\":\"Your account is already active: nothing to do. For any question, contact the STARK team.\"},\"after\":{\"title\":\"What if the trial ends?\",\"pre\":\"Your account switches to\",\"bold\":\"read-only\",\"post\":\": your sites, measurements and histories stay visible, but the create, edit and delete buttons are disabled.\",\"example\":\"Example:\",\"addSite\":\"+ Add a site\"},\"company\":{\"title\":\"My company\",\"legal\":\"Company name\",\"legalValue\":\"Cap Bon Énergie SARL · B2B\",\"taxId\":\"Tax ID\",\"address\":\"Address\",\"addressValue\":\"Rue Habib Bourguiba, Nabeul\",\"trial\":\"Trial\",\"trialValue\":\"from {{from}} to {{to}}\",\"usage\":\"Usage\",\"usageValue\":\"{{sites}} sites · {{users}} users\",\"status\":\"Status\"}},\"lang\":{\"title\":\"Languages and writing direction\",\"intro\":\"Three languages: French (default), العربية (right to left) and English. Each user chooses their language; the whole screen switches without reloading the page.\",\"switcher\":\"Language selector ·\",\"desktopBar\":\"Top bar (desktop)\",\"listLabel\":\"Language\",\"arabicRtl\":\"Arabic · RTL\",\"english\":\"English\",\"mobileLogin\":\"Login page and mobile\",\"ownLanguage\":\"Each language is written in its own language so that the user recognises it. The choice is saved in « My account ». On the first visit, the browser language is suggested.\",\"previewLabel\":\"Arabic preview (right to left)\",\"rulesTitle\":\"Rules for the front-end team\",\"rules\":{\"r1\":{\"t\":\"No hard-coded text\",\"d\":\"All labels come from translation files (fr, ar, en) by key, including error messages, toasts and e-mails.\"},\"r2\":{\"t\":\"Reading direction\",\"d\":\"In Arabic, the page switches to dir=\\\"rtl\\\": menu on the right, columns and buttons reversed. Use logical properties (margin-inline, inset-inline-end).\"},\"r3\":{\"t\":\"Icons\",\"d\":\"Arrows, chevrons and « Previous / next period » are mirrored in RTL. The logo, status icons and charts are not.\"},\"r4\":{\"t\":\"Charts\",\"d\":\"The time axis stays left to right in every language; only titles, legends and tooltips are translated.\"},\"r5\":{\"t\":\"Numbers and units\",\"d\":\"Digits 0-9 in all three languages. Format 1 234,5 kWh in French and Arabic, 1,234.5 kWh in English. Values with a unit stay isolated in LTR.\"},\"r6\":{\"t\":\"Dates and times\",\"d\":\"DD/MM/YYYY format in French and Arabic, Africa/Tunis time zone. Day and month names translated.\"},\"r7\":{\"t\":\"Fonts\",\"d\":\"Inter for French and English, Noto Sans Arabic for Arabic. Allow for texts 30 % longer (English/Arabic) without cutting the buttons.\"},\"r8\":{\"t\":\"AI assistant\",\"d\":\"The assistant answers in the chosen language. The « AI-generated » and « To be checked before any decision » badges are translated.\"}},\"preview\":{\"nav\":\"القائمة\",\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"org\":\"مؤسستي\",\"hello\":\"مرحبًا سناء،\",\"langName\":\"العربية ▾\",\"prod\":\"الإنتاج\",\"self\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة الستاغ\",\"chartTitle\":\"الإنتاج والاستهلاك · 7 أيام\",\"chartLink\":\"‹ الطاقة\"},\"pick\":\"Language chosen: {{lang}}\"},\"expert\":{\"title\":\"Expert mode\",\"intro\":\"A switch in the top bar, like the OVHcloud beta. Simple mode remains the default; the choice is kept for each user. Expert mode only adds elements, it removes none.\",\"s1\":\"1 · « Expert mode » switch\",\"off\":\"Disabled (default)\",\"on\":\"Enabled\",\"onLabel\":\"Expert mode enabled\",\"phone\":\"Phone: in the avatar menu\",\"feedbackLink\":\"Give my feedback on the beta\",\"violetLine\":\"In expert mode, a thin purple line under the header reminds you of the mode, with the feedback link. The end Client never sees the switch.\",\"s2\":\"2 · First activation\",\"dlgBody1\":\"Expert mode adds the Data explorer and technical details on the energy pages: raw values, voltage and current per phase, time of the last measurement.\",\"dlgBody2\":\"Nothing changes in your data or settings, and you can return to simple mode at any time.\",\"stay\":\"Stay in simple mode\",\"enable\":\"Enable expert mode\",\"s3\":\"3 · Beta feedback\",\"fbTitle\":\"Your feedback on expert mode\",\"fbLabel\":\"What helps you or bothers you?\",\"fbSample\":\"Being able to compare two phases on the same curve is very useful.\",\"fbCancel\":\"Cancel\",\"fbSend\":\"Send\",\"fbThanks\":\"✓ Thank you for your feedback\",\"fbEmpty\":\"Write a few words before sending.\",\"s4\":\"4 · Additions on the energy pages\",\"techDetails\":\"Technical details\",\"openExplorer\":\"∿ Open in the explorer\",\"lastMeasure\":\"Last measurement: 07/12/2026 11:35 · Villa Hammamet\",\"pProduced\":\"Power produced\",\"pConsumed\":\"Power consumed\",\"thPhase\":\"Phase\",\"thVoltage\":\"Voltage\",\"thCurrent\":\"Current\",\"thActive\":\"Active power\",\"thPf\":\"Power factor\",\"phase\":\"Phase {{n}}\",\"s5\":\"5 · New menu entry\",\"menuOrg\":\"My organisation\",\"menuExplorer\":\"Data explorer\",\"menuNote\":\"Visible only in expert mode, for Super Admin, Client admin, Operator, Installer and Technician.\",\"rulesTitle\":\"Explorer rules\",\"rules\":{\"r1\":{\"t\":\"The browser never reads the database\",\"d\":\"No InfluxDB client or Flux query in the application: everything goes through the backend energy service, read-only.\"},\"r2\":{\"t\":\"Business names only\",\"d\":\"The screen shows power, energy, voltage, current… never the technical names of measurements or fields.\"},\"r3\":{\"t\":\"No free query box\",\"d\":\"The user chooses from lists limited to their scope: a company never reads another company’s data.\"},\"r4\":{\"t\":\"6 curves, 2 units\",\"d\":\"Beyond that, the checkboxes are disabled with an explanation. Two Y axes at most (for example kW and V).\"},\"r5\":{\"t\":\"Gaps stay visible\",\"d\":\"A missing measurement is never replaced by zero: hatched area and « Missing data » badge beyond 5 %.\"},\"r6\":{\"t\":\"Shareable link\",\"d\":\"All choices are in the address: « Copy the link » reopens exactly the same view.\"},\"r7\":{\"t\":\"Read-only\",\"d\":\"« Export CSV » remains possible; « Save the view » is disabled with « Read-only account ».\"},\"r8\":{\"t\":\"Back to simple mode\",\"d\":\"From the explorer, the user returns to their dashboard; no data or setting changes.\"}}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/assistant.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "STARK Assistant",
    "sub": "{{org}} · your {{count}} sites",
    "status": "Replies in a few seconds",
    "close": "Close the assistant",
    "conversation": "Conversation with the assistant",
    "day": "Today, 21:36",
    "typing": "The assistant is writing…",
    "inputLabel": "Your question",
    "inputPlaceholder": "Write your question…",
    "send": "Send",
    "disclaimer": "The assistant takes no action on your behalf and only sees your company’s data.",
    "refuse": "I do not want to use the assistant",
    "refusedTitle": "Assistant disabled for your account",
    "refusedBody": "No question is sent to the AI. You can re-enable it at any time, or talk to a human.",
    "reenable": "Re-enable the assistant",
    "refusedToast": "Assistant disabled: no question is sent to the AI any more.",
    "enabledToast": "Assistant re-enabled.",
    "seed": {
        "q1": "Which sites produced less than expected this week?",
        "q2": "Create a ticket for Korba.",
        "redacted": "[message hidden: it contained a technical name]"
    },
    "suggest": {
        "bills": "Bills to validate this month?",
        "tomorrow": "Tomorrow’s interventions"
    },
    "answers": {
        "underproduction": {
            "intro": "Two sites are below their usual production (30/11 – 06/12):",
            "korba": "Critical inverter alarm since 12:33 (insulation fault).",
            "missing": "Missing data",
            "villa": "No measurement since 11:35: the missing production is not counted.",
            "open": "Open Villa Hammamet ›"
        },
        "ticket": {
            "text1": "I cannot create a ticket myself. A ticket already exists:",
            "text2": ", critical, unassigned for 2 h 14.",
            "see": "See the ticket",
            "warn": "Notify the operator",
            "warned": "The operator is notified of ticket TK-2026-1042."
        },
        "bills": {
            "text": "5 estimated bills for November are ready to be validated by your team.",
            "open": "Open the bills to validate ›"
        },
        "tomorrow": {
            "text": "No maintenance intervention is planned tomorrow (Tue 08/12). The next date in the schedule is the commissioning of Kiosque Soliman, on Wednesday 09/12.",
            "open": "Open the schedule ›"
        },
        "status": {
            "text": "Today: {{ok}} in service, {{fault}} faulty, {{offline}} offline, {{commissioning}} being commissioned.",
            "open": "Open the sites list ›"
        },
        "noAction": "I cannot perform any technical action or change your data: I can only inform you. To act, use the STARK screens or talk to a human.",
        "technical": "I never show database names or queries. Ask your question in plain language.",
        "human": "To talk to the STARK team, use the “Talk to a human” button at the top of this window.",
        "fallback": "I do not have enough reliable information to answer this question. Rephrase it, or talk to a human."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/bills.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"Estimated bills to validate\",\"tag\":\"P2\",\"sub\":{\"admin\":\"Estimates for your customers. Check the details, then validate or reject.\",\"exploitant\":\"Estimates for the sites in your perimeter. You can also enter a REPORT for a customer.\",\"superAdmin\":\"Estimates for every organisation on the platform.\"},\"filter\":{\"label\":\"Filter the estimates\",\"all\":\"All\",\"todo\":\"To validate\",\"missing\":\"Missing data\",\"done\":\"Validated\"},\"table\":{\"caption\":\"Estimated bills to validate\",\"client\":\"Customer\",\"site\":\"Site\",\"org\":\"Organisation\",\"period\":\"Period\",\"amount\":\"Amount incl. tax\",\"status\":\"Status\",\"complete\":\"Complete data\",\"at\":\"Calculated on\",\"open\":\"Open the estimate of {{client}}, {{period}}\",\"emptyTitle\":\"No estimate for this filter\",\"emptyHint\":\"Try “All” to see the whole list again.\"},\"incomplete\":\"Incomplete amount\",\"status\":{\"provisional\":\"◷ Provisional calculation\",\"validated\":\"✓ Estimate validated\",\"compared\":\"⚖ Compared with the real bill\"},\"yes\":\"✓ Yes\",\"no\":\"⚠ No\",\"footnote\":\"Amounts calculated with the example grid EX-2026.1 (fictitious tariffs). An estimate with missing measurements has no amount and cannot be validated.\",\"drawer\":{\"aria\":\"Estimate details\",\"readOnly\":\"Read-only\",\"missingBadge\":\"⚠ Missing data\",\"estimation\":\"ESTIMATE\",\"taxIncl\":\"All taxes included\",\"missingSub\":\"Measurements are missing: no amount is calculated with zeros.\",\"rejection\":\"Rejected by {{by}} on {{date}}: “{{reason}}”\",\"rejectionYou\":\"Rejected by you, just now: “{{reason}}”\",\"real\":\"Real bill entered by the customer:\",\"kpi\":{\"import\":\"Imported energy\",\"importSub\":\"Bought from the grid\",\"inject\":\"Injected energy\",\"injectSub\":\"Sent to the grid\",\"partial\":\"Partial: {{cov}}\",\"credit\":\"Available credit\",\"creditSub\":\"REPORT {{rep}} + injection\",\"net\":\"Net billable\",\"netSub\":\"max(import − credit, 0)\",\"notComputed\":\"Not calculated\",\"missingSub\":\"⚠ Missing data\"},\"detail\":\"Calculation details\",\"detailSub\":\"· grid {{grid}} (fictitious example) · in force since {{since}}\",\"line\":{\"import\":\"Imported energy\",\"report\":\"Validated REPORT\",\"inject\":\"Injected energy\",\"net\":\"Net billable energy\",\"netRule\":\"max(imported − credit, 0)\",\"tranche\":\"Band {{n}} · from {{from}} to {{to}} kWh\",\"trancheLast\":\"Band {{n}} · above {{from}} kWh\",\"trancheCalc\":\"{{kwh}} × {{price}} / kWh\",\"fixed\":\"Fixed fee (example)\",\"meter\":\"Meter rental (example)\",\"tax\":\"Local tax (example) · {{rate}} / kWh\",\"subtotal\":\"Subtotal excluding tax\",\"vat\":\"VAT (example) {{rate}} %\",\"total\":\"Estimated total incl. tax\",\"transfer\":\"REPORT to carry over\",\"transferRule\":\"max(credit − imported, 0) · carried over to the next period\"},\"notComputedTitle\":\"The details are not calculated: measurements are missing for this period.\",\"gap\":\"No measurement from {{from}} to {{to}}\",\"cov\":\"{{measured}} days measured out of {{total}}\",\"reject\":\"⊘ Reject\",\"validate\":\"✓ Validate the estimate\",\"cannotValidate\":\"Validation impossible: measurements are missing for this period.\",\"rejectLabel\":\"Reason for rejection (required)\",\"rejectError\":\"Write the reason for the rejection.\",\"cancel\":\"Cancel\",\"confirmReject\":\"Confirm the rejection\",\"validatedBy\":\"✓ Validated by {{by}}\",\"by\":\"{{name}} on {{date}}\",\"byYou\":\"you, just now\"},\"rep\":{\"title\":\"REPORT history\",\"addForClient\":\"+ Enter a REPORT for the customer\",\"bill\":\"Bill from {{from}} to {{to}}\",\"version\":\"Version {{n}}\",\"none\":\"No REPORT\",\"empty\":\"No REPORT recorded for this site.\",\"st\":{\"pending\":\"◷ Awaiting validation\",\"validated\":\"✓ Validated\",\"rejected\":\"✕ Refused\",\"todo\":\"◷ To enter\"},\"by\":{\"client\":\"Entered by {{name}} on {{date}}\",\"clientProof\":\"Entered by {{name}} on {{date}} · proof attached\",\"exploitant\":\"Entered by operator {{name}} on {{date}} · “{{note}}”\",\"replaces\":\"Version {{v}} ({{kwh}}) replaced on {{date}} · kept in the history\",\"pending\":\"Correction sent by {{name}} on {{date}} · version {{v}} ({{kwh}}) stays in use meanwhile\",\"pendingFirst\":\"Sent by {{name}} on {{date}} · not yet counted in the credit\",\"justNow\":\"Validated just now · replaces version {{v}} ({{kwh}})\",\"justNowFirst\":\"Validated just now\",\"rejected\":\"Refused by {{by}} on {{date}}: “{{reason}}”\",\"todoHint\":\"The Nov.–Dec. credit only counts the injection.\"},\"validate\":\"✓ Validate this REPORT\",\"refuse\":\"Refuse…\",\"refuseHint\":\"A refusal requires a reason, which is sent to the customer.\",\"refuseLabel\":\"Reason for refusal (required)\",\"refuseError\":\"Write the reason for the refusal.\",\"refuseCancel\":\"Cancel\",\"refuseConfirm\":\"Confirm the refusal\"},\"addModal\":{\"title\":\"Enter a REPORT for the customer\",\"hint\":\"This REPORT is validated immediately and counted in the credit of the next period. The customer sees it was entered by the operator, with your reason.\",\"kwh\":\"REPORT value (kWh)\",\"start\":\"Start of the period\",\"end\":\"End of the period\",\"note\":\"Reason for the entry (required)\",\"noteHint\":\"Example: customer without internet access, bill read over the phone.\"},\"toast\":{\"validated\":\"Estimate validated · {{client}}, {{period}}\",\"rejected\":\"Estimate rejected · {{client}}, {{period}}\",\"reportValidated\":\"REPORT validated · {{client}}, {{kwh}}\",\"reportRefused\":\"REPORT refused · {{client}}, {{kwh}}. The reason is sent to the customer.\",\"reportAdded\":\"REPORT saved for {{client}} · {{kwh}}\"},\"form\":{\"required\":\"This field is required\",\"requiredDot\":\"This field is required.\",\"number\":\"Enter a valid number.\",\"positive\":\"The value must be greater than 0.\",\"date\":\"Enter a valid date (dd/mm/yyyy).\",\"datePlaceholder\":\"dd/mm/yyyy\",\"order\":\"The end must be after the start.\",\"fileSize\":\"This file is larger than 50 MB.\",\"fileType\":\"Accepted formats: photo, PDF or video.\",\"fileTypeReport\":\"Accepted formats: photo or PDF.\"},\"client\":{\"siteTag\":\"{{site}} · P2\",\"title\":\"My STEG bill\",\"lead\":\"What your next bill should cost.\",\"estimation\":\"ESTIMATE\",\"amountLabel\":\"Estimated amount · {{period}}\",\"amountMissingSub\":\"Measurements are missing: we do not calculate an amount with zeros.\",\"current\":\"Current period · calculated on {{date}}\",\"simulation\":\"This bill is a simulation; it does not replace your official STEG bill.\",\"periodNav\":\"Billing period\",\"prev\":\"Previous period\",\"next\":\"Next period\",\"kpi\":{\"net\":\"Net billable energy\",\"netSub\":\"What is left to pay\"},\"detail\":\"Calculation details\",\"detailGrid\":\"Grid {{grid}} · in force since {{since}}\",\"detailDisclaimer\":\"Fictitious example tariffs, not the official STEG tariffs.\",\"trancheCalc\":\"{{kwh}} × {{price}}\",\"taxLabel\":\"Local tax (example)\",\"taxSub\":\"{{rate}} per billable kWh\",\"transferRule\":\"max(credit − imported, 0) · next period\",\"myReport\":\"My REPORT\",\"add\":\"+ Add\",\"reportHelp\":\"The REPORT is the energy STEG owes you, written on your bill. Add it so that it counts in your credit.\",\"rv\":{\"version\":\"Version {{n}}\",\"validated\":\"✓ Validated\",\"pending\":\"◷ Awaiting validation\",\"rejected\":\"✕ Refused\",\"byExploitant\":\"⚙ Entered by the operator\",\"usedForCalc\":\"✓ Validated · used for the calculation\",\"replaced\":\"⟲ Replaced by version {{n}}\",\"invoice\":\"No. {{no}} · issued on {{date}}\",\"proof\":\"proof: {{file}}\",\"enteredBy\":\"Entered by {{name}} on {{date}}\",\"enteredOn\":\"Entered on {{date}}\",\"keptHistory\":\"Entered on {{date}} · kept in the history\",\"willBeReplaced\":\"Entered on {{date}} · will be replaced if version {{n}} is validated\",\"sentToday\":\"Correction sent today at {{time}}\",\"sentOn\":\"Correction sent on {{date}} at {{time}}\",\"notCounted\":\"Not counted yet: your credit uses version {{v}} ({{kwh}}) until it is validated.\",\"notCountedFirst\":\"Not counted in your credit yet: it will be once validated.\",\"reason\":\"Reason: “{{reason}}”\",\"rejectedBy\":\"Refused by {{by}} on {{date}}\",\"correct\":\"Correct\"},\"helpAria\":\"Help\",\"help\":{\"title\":\"A question about this estimate?\",\"assistant\":\"Ask the assistant\",\"ai\":\"The assistant’s answers are AI-generated and must be checked before any decision.\"},\"human\":\"Talk to a human\",\"assistant\":\"Assistant\",\"real\":{\"title\":\"My real bill\",\"lead\":\"Enter the amount of your STEG bill to compare it with the estimate.\",\"compareTitle\":\"Estimate and real bill\",\"estimation\":\"Estimate\",\"invoice\":\"Real bill\",\"gap\":\"Difference (real − estimate):\",\"proof\":\"Proof: {{file}}\",\"balance\":\"Gain / loss summary\",\"reference\":\"Reference amount (STEG bill)\",\"loss\":\"↗ Loss: you paid {{amount}} more than the estimate\",\"gain\":\"↘ Gain: you paid {{amount}} less than the estimate\",\"even\":\"= No difference: the real bill matches the estimate\",\"remaining\":\"REPORT remaining\",\"remainingHint\":\"Carried over to the next period, on top of this summary.\",\"amount\":\"Bill amount incl. tax\",\"start\":\"Start\",\"end\":\"End\",\"file\":\"+ Photo, PDF or video\",\"fileMax\":\"50 MB maximum\",\"save\":\"Save and compare\",\"saved\":\"Real bill saved: the estimate is compared.\",\"cannotCompare\":\"Comparison impossible: measurements are missing for this period.\"},\"readOnlyBody\":\"The free trial is over. You can view and export your estimates, but no longer add or change anything.\",\"readOnlyLink\":\"Contact support\",\"readOnlyInput\":\"Read-only account: entry is disabled.\",\"toast\":{\"title\":\"REPORT saved\",\"body\":\"Awaiting validation by your operator.\"},\"loadingLabel\":\"Loading your estimate\",\"loadingText\":\"Calculating your estimate…\",\"errorTitle\":\"Your estimate cannot be displayed\",\"errorBody\":\"The service is not responding at the moment. Your data is not lost.\",\"retry\":\"Try again\",\"errorCode\":\"Error code: {{code}} · give it to support if needed\",\"first\":{\"title\":\"Your first estimate is coming soon\",\"body\":\"Your installation has been in service since {{date}}. We need a few days of measurements to calculate a reliable estimate.\",\"period\":\"First billing period\",\"measured\":\"{{measured}} days measured out of {{total}}\",\"simulation\":\"This bill is a simulation; it will not replace your official STEG bill.\",\"noReport\":\"You have not entered a REPORT yet.\",\"whereTitle\":\"Where to find it?\",\"whereBody1\":\"On your latest STEG bill, look for the line\",\"whereReport\":\"“REPORT”\",\"whereBody2\":\": it is the energy STEG owes you. Copy its value in kWh.\",\"example\":\"Example bill\",\"addFirst\":\"+ Add my first REPORT\",\"later\":\"No bill at hand? You can add it later.\",\"realLater\":\"You will be able to compare it with the estimate once the first period is over, after {{date}}.\"}},\"report\":{\"title\":\"Add a REPORT\",\"lead\":\"Copy the REPORT value written on your STEG bill.\",\"kwh\":\"REPORT value (kWh)\",\"start\":\"Start of the period\",\"end\":\"End of the period\",\"recommended\":\"RECOMMENDED\",\"invoiceNo\":\"Bill number\",\"issuedAt\":\"Issue date\",\"proof\":\"Proof (photo or PDF)\",\"remove\":\"Remove\",\"addProof\":\"+ Add a proof\",\"hint\":\"The REPORT will be counted in your credit once validated. A correction creates a new version; the old one stays visible.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/client.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "fab": "Assistant",
    "home": {
        "switcher": "Change installation",
        "myInstallations": "My installations",
        "switched": "Installation shown: {{name}}",
        "switcherSuffix_one": "· {{count}} installation ▾",
        "switcherSuffix_other": "· {{count}} installations ▾",
        "greeting": "Hello {{name}},",
        "title1": "Your installation",
        "title2": "is working well",
        "inService": "In service ·",
        "now": "right now",
        "solarAria": "{{pct}} % of your consumption covered by the sun today",
        "solar": "solar",
        "share": "Today, the sun covers {{pct}} % of what you consume.",
        "asOf": "at {{time}} · some values are estimated",
        "tiles": {
            "produced": "Produced by your panels",
            "direct": "Used directly at home",
            "injected": "Sent to the grid",
            "bought": "Bought from STEG"
        },
        "bill": "Estimated STEG bill · Nov.–Dec.",
        "saving": "thanks to the sun",
        "nextMaintenance": "Next maintenance"
    },
    "alert": {
        "back": "Home",
        "badgeMinor": "ALERT · MINOR",
        "badgeCritical": "ALERT · CRITICAL",
        "title": "Your installation is producing less than usual",
        "lead": "Since this morning, {{name}} has been producing about 30 % less than on a sunny day. It is not serious. Try these simple steps.",
        "meta": "{{date}} · {{time}} · request no. {{id}}",
        "todo": "What to do?",
        "steps": {
            "1": {
                "title": "Look at the sky",
                "body": "Clouds or sand dust reduce production. Wait for a sunny day."
            },
            "2": {
                "title": "Check the inverter screen",
                "body": "The light should be green. If it is red, choose “I need a technician”."
            },
            "3": {
                "title": "Look at your panels from the ground",
                "body": "A new shadow (antenna, laundry, tree) can get in the way. Do not climb on the roof."
            },
            "4": {
                "title": "Come back tomorrow",
                "body": "If production stays low for 2 days in a row, ask for a technician."
            }
        },
        "caution": "Never touch the cables or the open inverter.",
        "solved": "Problem solved",
        "needTech": "I need a technician",
        "footnote": "“Problem solved” closes your request. For a critical alert this button does not appear: a technician always steps in.",
        "solvedToast": "Request {{id}} resolved. Thank you!",
        "techToast": "A technician has been requested. Your operator will reply shortly.",
        "techAsked": "Technician requested",
        "resolvedNotice": "Your request {{id}} is resolved.",
        "seeRequests": "See my requests",
        "aiOff": "You turned off the AI assistant: your request is handled by people only. Ask for a technician if needed."
    },
    "assistant": {
        "back": "Back",
        "name": "STARK Assistant",
        "sub": "P2 · answers in a few seconds",
        "today": "Today, {{time}}",
        "suggest1": "Is my production normal?",
        "suggest2": "When is the next maintenance?",
        "question": "Your question",
        "placeholder": "Type your question…",
        "send": "Send",
        "typing": "The assistant is typing…",
        "log": "Conversation with the assistant",
        "suggestions": "Suggested questions",
        "links": {
            "facture": "See my estimated bill",
            "maintenances": "See my maintenance visits"
        },
        "off": "You turned off the AI assistant. Your requests are handled by people: use “Talk to a human”.",
        "offLink": "Turn it back on in My account",
        "seed": {
            "q1": "Why did my production drop on 4 December?",
            "a1": "On 4 December, your panels produced <b>{{kwh}}</b>, compared with about {{other}} kWh on other days. The sky was very cloudy in Kélibia that day. No alarm was recorded: your installation worked normally.",
            "q2": "And my bill, will it go up?",
            "a2": "No, the effect is very small: your estimated bill for November–December stays at <b>{{bill}}</b>."
        },
        "answers": {
            "production": "Today your panels produced <b>{{produced}}</b>. That is normal for a sunny day in December. No alarm is open on your installation.",
            "bill": "Your estimated STEG bill for November–December is <b>{{bill}}</b>. It is an estimate: only the official STEG bill counts.",
            "maintenance": "Your next maintenance is planned for <b>{{date}}</b>. You can add it to your calendar or change the date.",
            "noAction": "I cannot act on your installation: I only answer your questions. For an intervention, ask for a technician or tap “Talk to a human”.",
            "fallback": "I do not have the answer to this question. Tap “Talk to a human”: someone from the team will reply."
        }
    },
    "maint": {
        "sub": "{{name}} · P2",
        "title": "Maintenance",
        "next": "Next maintenance",
        "annual": "Annual maintenance",
        "preventive": "Preventive maintenance",
        "repair": "Repair",
        "annualDesc": "Annual maintenance: panel cleaning, inverter and cable checks. Duration about {{duration}}.",
        "addAgenda": "Add to my calendar",
        "changeDate": "Change the date",
        "history": "History",
        "report": "Report",
        "notes": {
            "cleaned": "panels cleaned, everything is normal",
            "inverter": "Inverter restarted after a power cut",
            "complete": "Full check · no anomaly"
        },
        "agendaToast": "Appointment downloaded: open the file to add it to your calendar.",
        "dateToast": "New date saved: {{date}}. Your operator has been informed.",
        "dateHelp": "Choose a date from tomorrow onwards. Your operator will be notified.",
        "newDate": "New date",
        "dateFuture": "Choose a date from tomorrow onwards",
        "reportOf": "Report: {{title}} of {{date}}",
        "reportTitle": "Report · {{title}}",
        "download": "Download",
        "reportToast": "Report downloaded.",
        "reports": {
            "preventive": {
                "summary": "Preventive maintenance carried out on your installation. The panels were cleaned and everything works normally.",
                "items": [
                    "Panel cleaning",
                    "Visual check of the inverter",
                    "Check of visible cables",
                    "Production reading: normal"
                ]
            },
            "repair": {
                "summary": "Repair after a power cut: the inverter had switched off and was restarted.",
                "items": [
                    "Inverter restart",
                    "Indicator light check: green",
                    "Production back to normal"
                ]
            },
            "annual": {
                "summary": "Full check of the installation: no anomaly found.",
                "items": [
                    "Panel cleaning",
                    "Inverter and cable check",
                    "Protection test",
                    "Production reading: normal"
                ]
            }
        }
    },
    "requests": {
        "head": "{{name}} · P2",
        "title": "My requests",
        "new": "+ New request",
        "emptyTitle": "No requests",
        "emptyText": "Create a request to reach your operator.",
        "today": "today",
        "previous": "Previous requests",
        "guide": "See the guide again",
        "techRequested": "A technician has been requested.",
        "status": {
            "new": "New",
            "inprogress": "In progress",
            "resolved": "Resolved",
            "closed": "Closed"
        },
        "steps": {
            "new": "New",
            "guide": "Guide sent",
            "assigned": "Assigned",
            "inprogress": "In progress",
            "resolved": "Resolved",
            "closed": "Closed"
        },
        "notes": {
            "alertReceived": "alert received",
            "guideSteps": "4 simple steps",
            "techAssigned": "technician: {{tech}}",
            "remoteAnalysis": "remote analysis",
            "createdByYou": "request created by you",
            "answered": "answer sent",
            "closed": "request closed",
            "resolvedByYou": "solved by you"
        },
        "sub": {
            "answeredBy": "answer from {{org}}",
            "resolvedByYou": "solved by you"
        },
        "seed": {
            "production": "Production lower than usual",
            "bill": "Question about the estimated bill",
            "inverter": "Inverter off after a power cut"
        },
        "humanTitle": "Conversation with a person",
        "stepDone": "done",
        "stepCurrent": "current step",
        "stepTodo": "upcoming",
        "created": "Request {{id}} created. You will be notified at each step.",
        "newTitle": "New request",
        "newHelp": "For {{name}}. Describe your problem: a person will reply.",
        "category": "Subject",
        "description": "Your message",
        "descriptionPh": "Explain what you are seeing…",
        "send": "Send the request",
        "categories": {
            "production": "Production lower than usual",
            "inverter": "Inverter: indicator light or error message",
            "bill": "Question about the estimated bill",
            "other": "Other question"
        }
    },
    "account": {
        "language": "Language",
        "info": "My information",
        "password": "Password",
        "sessions": "My sessions",
        "download": "Download my data",
        "logout": "Sign out",
        "installations_one": "{{count}} installation",
        "installations_other": "{{count}} installations",
        "ai": "The AI assistant",
        "aiUse": "Use the AI assistant",
        "aiUseSub": "Answers to your questions and guides when an alert occurs",
        "aiNote": "The assistant reads your installation's measurements and your requests. It cannot see other customers. If you turn it off, your requests are handled by people only.",
        "aiMore": "Learn more about AI and my data",
        "aiMoreTitle": "AI and my data",
        "aiFacts": {
            "1": "It reads your installation's measurements (production, consumption) and your requests.",
            "2": "It never sees other customers' data.",
            "3": "It only answers: it does not command or change anything on your installation.",
            "4": "Every answer is marked “Generated by AI” and must be checked."
        },
        "aiOnToast": "AI assistant turned on.",
        "aiOffToast": "AI assistant turned off: your requests are handled by people.",
        "notifications": "Notifications",
        "notifAlerts": "Alerts about my installation",
        "notifBill": "Estimated bill available",
        "notifMonthly": "Monthly summary by e-mail",
        "nav": "My account",
        "exportHelp": "You receive a file with the data you choose below. You can request it at any time.",
        "exportWhat": "Data to include",
        "exportParts": {
            "measures": "My energy measurements",
            "requests": "My requests",
            "profile": "My account information"
        },
        "exportBtn": "Download",
        "exportDone": "Your data has been downloaded.",
        "exportAudit": "Each download is recorded in the audit log."
    },
    "sessions": {
        "places": {
            "kelibia": "Kélibia",
            "nabeul": "Nabeul",
            "tunis": "Tunis"
        }
    },
    "names": {
        "rania": "Rania",
        "dar-kelibia": "Dar Kélibia",
        "atelier-kelibia": "Atelier Kélibia"
    }
};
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
}),"[project]/src/locales/en/energy.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"series\":{\"production\":\"Production\",\"consumption\":\"Consumption\",\"selfConsumption\":\"Self-consumption\",\"injection\":\"Injection\",\"stegSupplement\":\"STEG top-up\",\"bilan\":\"Balance\",\"bill\":\"Estimated bill\",\"quality\":\"Data quality\"},\"analysis\":{\"title\":\"Energy\",\"step1\":\"Action\",\"step2\":\"Filter\",\"step3\":\"Phase\",\"sites\":\"Sites\",\"allSites\":\"All my sites ({{count}})\",\"period\":\"Period\",\"timeStep\":\"Time step\",\"step_day\":\"Day\",\"step_week\":\"Week\",\"allPhases\":\"All phases\",\"phase\":\"Phase {{n}}\"},\"lead\":{\"admin_one\":\"Balance of your site. Periods without measurements are hatched and never counted as zero.\",\"admin_other\":\"Balance of your {{count}} sites. Periods without measurements are hatched and never counted as zero.\",\"exploitant_one\":\"Balance of the site in your scope. Periods without measurements are hatched and never counted as zero.\",\"exploitant_other\":\"Balance of the {{count}} sites in your scope. Periods without measurements are hatched and never counted as zero.\",\"installateur\":\"Production of the sites you installed for {{org}} (read-only). Periods without measurements are hatched and never counted as zero.\"},\"kpi\":{\"complete\":\"Complete period\",\"incomplete_one\":\"Incomplete: {{count}} day missing\",\"incomplete_other\":\"Incomplete: {{count}} days missing\",\"sites_one\":\"{{count}} site\",\"sites_other\":\"{{count}} sites\",\"ofProduction\":\"{{pct}} % of production\",\"toGrid\":\"to the grid\",\"fromGrid\":\"bought from the grid\"},\"chart\":{\"titleBilan\":\"Production and consumption {{by}}\",\"titleSingle\":\"{{metric}} {{by}}\",\"by_hour\":\"per hour\",\"by_day\":\"per day\",\"by_week\":\"per week\",\"by_month\":\"per month\",\"ariaRange\":\", from {{from}} to {{to}}\",\"incomplete\":\"Incomplete\",\"missingDay\":\"Missing data\",\"missingShort\":\"Missing data\",\"legendNote\":\"Left bar: production (self-consumption + injection). Right bar: consumption (self-consumption + STEG top-up).\",\"siteMissingPhase\":\"On {{date}}, {{site}} sent no phase {{phase}} measurement: the day total is incomplete.\"},\"table\":{\"title\":\"By site\",\"site\":\"Site\",\"data\":\"Data\"},\"status\":{\"complete\":\"Complete\",\"missing\":\"Missing data\",\"estimated\":\"Estimated\",\"na\":\"Phase absent\"},\"csv\":{\"period\":\"Period\",\"status\":\"Status\",\"complete\":\"Complete\",\"missing\":\"Missing data\",\"incomplete\":\"Incomplete\",\"estimated\":\"Estimated\"},\"export\":{\"excelHint\":\"Formatted table, one sheet per site\",\"pdfHint\":\"Printable version\"},\"period\":{\"weekOf\":\"Week of {{from}} to {{to}}\",\"range\":\"From {{from}} to {{to}}\",\"ongoing\":\"(ongoing)\",\"month01\":\"January {{year}}\",\"month02\":\"February {{year}}\",\"month03\":\"March {{year}}\",\"month04\":\"April {{year}}\",\"month05\":\"May {{year}}\",\"month06\":\"June {{year}}\",\"month07\":\"July {{year}}\",\"month08\":\"August {{year}}\",\"month09\":\"September {{year}}\",\"month10\":\"October {{year}}\",\"month11\":\"November {{year}}\",\"month12\":\"December {{year}}\"},\"states\":{\"emptyTitle\":\"No measurements to show\",\"emptyText\":\"No site matches your scope for now.\",\"errorTitle\":\"Energy data could not be loaded\",\"errorText\":\"Try again in a moment. No data was changed.\",\"retry\":\"Try again\",\"loading\":\"Loading energy data\",\"noMeasureTitle\":\"No measurements in this period\",\"noMeasureText\":\"Periods without measurements are never counted as zero.\",\"noMeasurePhase\":\"This phase does not exist on the selected sites (single-phase installation).\"},\"sa\":{\"title\":\"Energy analysis\",\"step1\":\"What do you want to analyse?\",\"step2\":\"For which scope and period?\",\"org\":\"Organisation\",\"client\":\"Client\",\"site\":\"Site\",\"equipment\":\"Equipment\",\"allClients\":\"All clients\",\"allSites\":\"All sites\",\"eq_all\":\"All equipment\",\"eq_inverter\":\"Inverter\",\"eq_meter\":\"Meter\",\"kind_day\":\"Day\",\"kind_week\":\"Week\",\"kind_month\":\"Month\",\"kind_year\":\"Year\",\"kind_custom\":\"Custom\",\"periodKind\":\"Period type\",\"reset\":\"Reset\",\"from\":\"From\",\"to\":\"To\",\"total\":\"Total\",\"tri\":\"(three-phase site)\",\"mono\":\"(single-phase site)\",\"manySites\":\"(several sites)\",\"prevPeriod\":\"Previous period\",\"nextPeriod\":\"Next period\",\"missingBadge_hour_one\":\"⚠ Missing data · {{count}} hour out of {{total}}\",\"missingBadge_hour_other\":\"⚠ Missing data · {{count}} hours out of {{total}}\",\"missingBadge_day_one\":\"⚠ Missing data · {{count}} day out of {{total}}\",\"missingBadge_day_other\":\"⚠ Missing data · {{count}} days out of {{total}}\",\"missingBadge_month_one\":\"⚠ Missing data · {{count}} month out of {{total}}\",\"missingBadge_month_other\":\"⚠ Missing data · {{count}} months out of {{total}}\",\"vs_day\":\"vs previous day\",\"vs_week\":\"vs previous week\",\"vs_month\":\"vs previous month\",\"vs_year\":\"vs previous year\",\"vs_period\":\"vs previous period\",\"noDelta\":\"Comparison unavailable\",\"partialCompare\":\"Comparison made on the measured days\",\"selfRate\":\"Self-consumption rate {{pct}} %\",\"coverRate\":\"Coverage rate {{pct}} %\",\"injectionGrid\":\"Grid injection\",\"chartAria\":\"Energy, {{range}}\",\"chartNote\":\"Balance: left bar = Production (Self-consumption + Injection) · right bar = Consumption (Self-consumption + STEG top-up). Click a legend entry to hide a series.\",\"howTitle\":\"How are these values calculated?\",\"howText\":\"For each site and each quarter-hour: Self-consumption = the smaller of production and consumption · Injection = production surplus · STEG top-up = consumption not covered by solar. Intervals without a measurement are never counted as zero.\",\"billTitle\":\"Estimated bill\",\"billText\":\"The estimated bill is available in « Estimated bills » (phase P2).\",\"billOpen\":\"Open estimated bills\",\"noSiteTitle\":\"No site in this scope\",\"noSiteText\":\"Choose another organisation or client.\"},\"client\":{\"title\":\"My energy\",\"step1\":\"What do you want to see?\",\"step2\":\"Over which period?\",\"step3\":\"Phase\",\"action_production\":\"Production\",\"action_consumption\":\"Consumption\",\"action_selfConsumption\":\"Used at home\",\"action_injection\":\"Sent to the grid\",\"action_stegSupplement\":\"Bought from STEG\",\"action_bilan\":\"Balance\",\"action_bill\":\"Estimated bill\",\"action_quality\":\"Data quality\",\"hint_production\":\"What your panels produced.\",\"hint_consumption\":\"What your home used.\",\"hint_selfConsumption\":\"The share of solar used directly at home (self-consumption).\",\"hint_injection\":\"The surplus you did not use, sent to the STEG grid (injection).\",\"hint_stegSupplement\":\"What was missing when the sun was not enough (STEG top-up).\",\"hint_bilan\":\"On the left what you produced, on the right what you consumed, and where each part comes from.\",\"hint_bill\":\"Your STEG bill estimated with solar.\",\"hint_quality\":\"The days when measurements are missing or estimated.\",\"legend_production\":\"Production\",\"legend_consumption\":\"Consumption\",\"legend_selfConsumption\":\"Used at home\",\"legend_injection\":\"Sent to the grid\",\"legend_stegSupplement\":\"Bought from STEG\",\"legend_quality\":\"Measurements received\",\"kind_day\":\"Day\",\"kind_week\":\"Week\",\"kind_month\":\"Month\",\"kind_year\":\"Year\",\"kind_custom\":\"Other\",\"from\":\"From\",\"to\":\"To\",\"mono\":\"Detail by phase: not available, your installation is single-phase.\",\"prev_day\":\"Previous day\",\"prev_week\":\"Previous week\",\"prev_month\":\"Previous month\",\"prev_year\":\"Previous year\",\"prev_custom\":\"Previous period\",\"next_day\":\"Next day\",\"next_week\":\"Next week\",\"next_month\":\"Next month\",\"next_year\":\"Next year\",\"next_custom\":\"Next period\",\"vs_day\":\"vs yesterday\",\"vs_week\":\"vs last week\",\"vs_month\":\"vs last month\",\"vs_year\":\"vs last year\",\"vs_period\":\"vs last period\",\"ofProduction\":\"{{pct}} % of your production\",\"sunCover\":\"Sun: {{pct}} % of your needs\",\"tileProduced\":\"Produced\",\"tileUsed\":\"Used at home\",\"tileSent\":\"Sent to the grid\",\"tileBought\":\"Bought from STEG\",\"estimated\":\"estimated\",\"produced\":\"produced\",\"consumed\":\"consumed\",\"estimatedNote\":\"Dashed: estimated values ({{days}})\",\"chartTitle\":\"Chart of your energy\",\"chartAria\":\"Your energy, {{range}}\",\"billTitle\":\"Estimated bill\",\"billText\":\"Your STEG bill estimated with solar.\",\"billOpen\":\"See my bill\",\"assistant\":\"Assistant\",\"emptyTitle\":\"No site linked to your account\",\"emptyText\":\"Contact your installer to see your energy.\"},\"explorer\":{\"title\":\"Data explorer\",\"titleShort\":\"Explorer\",\"beta\":\"BETA\",\"lead\":\"Choose a site, measures and a period to display the detailed meter values.\",\"feedback\":\"Give feedback on the beta\",\"feedbackToast\":\"Thank you! Your feedback will be passed to the STARK team.\",\"build\":\"Build the view\",\"source\":\"Source\",\"site\":\"Site\",\"equipment\":\"Equipment\",\"allEquipment\":\"All equipment\",\"tri\":\"three-phase\",\"mono\":\"single-phase\",\"triShort\":\"three-phase\",\"monoShort\":\"single-phase\",\"measures\":\"Measures\",\"limits\":\"{{curves}} curves out of {{maxCurves}} · {{units}} units out of {{maxUnits}}\",\"searchMeasure\":\"Search a measure\",\"limitReached\":\"Limit reached: 6 curves and 2 units at most\",\"phase\":\"Phase\",\"monoNote\":\"Single-phase installation: no detail by phase.\",\"aggregation\":\"Aggregation\",\"stepLabel\":\"Step\",\"auto\":\"Auto\",\"function\":\"Function\",\"stepAdjusted\":\"Step applied: {{step}}\",\"period\":\"Period\",\"prev\":\"Previous period\",\"next\":\"Next period\",\"display\":\"Display\",\"chart\":\"Chart\",\"table\":\"Table\",\"compare\":\"Compare with the previous period\",\"compareNote\":\"Pale dotted curves: previous period.\",\"refresh\":\"Refresh\",\"live\":\"Live\",\"paused\":\"Paused\",\"myViews\":\"My views\",\"noViews\":\"No saved view\",\"copyLink\":\"Copy link\",\"saveView\":\"Save the view\",\"saveTitle\":\"Save the view\",\"saveSub\":\"Find it later in « My views ».\",\"viewName\":\"View name\",\"nameRequired\":\"The name is required\",\"cancel\":\"Cancel\",\"viewSaved\":\"View « {{name}} » saved\",\"viewLoaded\":\"View « {{name}} » loaded\",\"linkCopied\":\"Link copied to the clipboard\",\"csvTime\":\"Date and time\",\"at\":\"at {{when}}\",\"noValue\":\"No value in the period\",\"min\":\"Min\",\"max\":\"Max\",\"avg\":\"Avg.\",\"missingPct\":\"Missing: {{pct}} %\",\"missingBadge\":\"⚠ Missing data\",\"resetZoom\":\"Reset zoom\",\"chartAria\":\"Curves of {{site}}, {{range}}, missing-data periods hatched\",\"tableTitle\":\"Detailed values\",\"pickTitle\":\"Choose at least one measure\",\"pickText\":\"Tick measures on the left to display the curves.\",\"noSiteTitle\":\"No accessible site\",\"noSiteText\":\"No site in your scope is available in the explorer.\",\"settings\":\"Settings\",\"curves_one\":\"{{count}} curve\",\"curves_other\":\"{{count}} curves\",\"cards\":\"Latest values\",\"close\":\"Close\",\"onlyAssigned\":\"Only the sites assigned to you at {{org}}\",\"countOf\":\"{{n}} of {{max}}\",\"showResult\":\"Show the result\",\"step_1m\":\"1 min\",\"step_5m\":\"5 min\",\"step_15m\":\"15 min\",\"step_1h\":\"1 h\",\"step_4h\":\"4 h\",\"step_1d\":\"1 day\",\"refresh_off\":\"Off\",\"refresh_30s\":\"30 s\",\"refresh_1m\":\"1 min\",\"refresh_5m\":\"5 min\",\"kind_hour\":\"Last hour\",\"kind_24h\":\"24 h\",\"kind_7d\":\"7 days\",\"kind_30d\":\"30 days\",\"kind_12m\":\"12 months\",\"kind_custom\":\"Custom\",\"fn_default\":\"Depends on the measure\",\"fn_avg\":\"Average\",\"fn_min\":\"Minimum\",\"fn_max\":\"Maximum\",\"fn_sum\":\"Sum\",\"fn_last\":\"Last value\",\"measure\":{\"acPower\":\"AC power\",\"dayEnergy\":\"Energy of the day\",\"totalEnergy\":\"Total energy\",\"activePower\":\"Active power\",\"cumulatedEnergy\":\"Cumulated energy\",\"voltage\":\"Voltage\",\"current\":\"Current\",\"frequency\":\"Frequency\",\"powerFactor\":\"Power factor\"},\"group\":{\"inverter\":\"Inverter\",\"meter\":\"Meter\"},\"groupHead\":{\"inverter\":\"Inverter · Growatt\",\"meter\":\"Meter · PZEM\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/exploitant.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "phase": {
        "tri": "Three-phase",
        "mono": "Single-phase"
    },
    "dash": {
        "hello": "Hello {{name}},",
        "perimeter": "Your scope: {{sites}} sites · {{techs}} technicians · {{date}}",
        "assignTickets": "Assign tickets ({{count}})",
        "kpi": {
            "inService": "Sites in service",
            "inServiceSub": "{{fault}} faulty · {{off}} offline · {{mes}} in MES",
            "tickets": "Tickets to assign",
            "ticketsSub": "1 critical for 2 h 14",
            "interventions": "Interventions today",
            "interventionsSub_one": "{{count}} completed",
            "interventionsSub_other": "{{count}} completed",
            "mes": "MES to validate",
            "mesNone": "None waiting",
            "incomplete": "Incomplete data",
            "incompleteValue_one": "{{count}} site",
            "incompleteValue_other": "{{count}} sites",
            "incompleteSub": "30-day completeness: {{pct}}"
        },
        "watch": {
            "title": "Sites to watch",
            "all": "All sites",
            "badge": {
                "critical": "Critical",
                "offline": "Offline",
                "estimated": "Estimated",
                "commissioning": "Commissioning"
            },
            "why": {
                "isolation": "Inverter insulation fault · ticket not assigned",
                "noMeasure": "No measurement since 11:35 (4 sources)",
                "estimated": "6 % of values estimated over 7 days",
                "checklist": "MES checklist sent by {{who}}"
            },
            "action": {
                "assign": "Assign",
                "check": "Check",
                "control": "Review",
                "validate": "Validate the MES"
            }
        },
        "today": {
            "title": "Today’s interventions",
            "link": "Planning",
            "title_maintenance": "Preventive maintenance · {{site}}",
            "title_repair": "Repair · {{site}}",
            "title_meters": "Meter check · {{site}}",
            "what_doneAt": "{{who}} · completed at {{at}}",
            "what_enRoute": "{{who}} · on the way",
            "what_toAssign": "To assign"
        },
        "energy": {
            "title": "Energy of my scope · today",
            "link": "Energy",
            "prod": "Production",
            "self": "Self-consumption",
            "inj": "Grid injection",
            "steg": "STEG supplement",
            "ratio_vsYesterday": "▲ {{v}} % vs yesterday",
            "ratio_rate": "rate {{v}} %",
            "ratio_cover": "coverage {{v}} %",
            "note": "{{site}} has no measurement since {{time}}: not counted, never replaced by zero."
        },
        "techs": {
            "title": "My technicians",
            "link": "My team",
            "load_one": "{{count}} intervention today",
            "load_other": "{{count}} interventions today",
            "noLoad": "No intervention"
        }
    },
    "team": {
        "title": "My team",
        "sub": "The installers, clients and technicians attached to you.",
        "invite": "+ Invite a technician",
        "empty": "Nobody in this list yet.",
        "multi": "Also works for another company",
        "assign": "Assign sites",
        "planning": "View planning",
        "sites": "View sites",
        "contact": "Contact",
        "loadInactive": "Account disabled",
        "state": {
            "busy": "On an intervention",
            "free": "Available",
            "inactive": "Inactive",
            "invited": "Invitation sent",
            "requested": "Request sent",
            "active": "Active"
        },
        "stat": {
            "techs": {
                "sites": "assigned sites",
                "week": "interv. this week",
                "open": "open tickets"
            },
            "installers": {
                "sites": "installed sites",
                "week": "MES in progress",
                "open": "open tickets"
            },
            "clients": {
                "sites": "sites",
                "week": "interv. this week",
                "open": "open tickets"
            }
        }
    },
    "tabs": {
        "installers": "Installers",
        "clients": "Clients",
        "techs": "Technicians"
    },
    "invite": {
        "title": "Invite a technician",
        "email": "Technician’s e-mail address",
        "noSite": "No site selected",
        "already": "This technician is already in your team.",
        "found": "✓ Found",
        "existing": "Existing STARK account · Technician",
        "newAccount": "New account",
        "newAccountHint": "No STARK account with this address",
        "new": "New",
        "existingText": "This technician already has an account. They will receive a request to join {{org}} and can switch organisation from their app. They will only see the sites you assign.",
        "newText": "An invitation will be sent by e-mail so they can create their account and join {{org}}. They will only see the sites you assign.",
        "sites": "Sites to assign",
        "submit": "Send the invitation",
        "sent": "Invitation sent to {{email}}."
    },
    "assign": {
        "title": "Assign sites to {{name}}",
        "sub": "They will only see the ticked sites.",
        "sites": "Sites",
        "save": "Save",
        "done_one": "{{name}}: {{count}} site assigned.",
        "done_other": "{{name}}: {{count}} sites assigned."
    },
    "mes": {
        "title": "MES validation",
        "sub": "Installers declare the commissionings; you check them before the site goes into operation.",
        "extension": "extension",
        "empty": "No commissioning to show.",
        "kpi": {
            "toValidate": "To validate",
            "toValidateSub_one": "of which {{count}} for over 24 h",
            "toValidateSub_other": "of which {{count}} for over 24 h",
            "rejected": "Refused this month",
            "rejectedSub": "rework done by the installer",
            "validated": "Validated this month",
            "validatedSub": "average time {{h}} h"
        },
        "col": {
            "site": "Site",
            "installer": "Installer",
            "declared": "Declared on",
            "checks": "Checks",
            "status": "Status"
        },
        "status": {
            "toValidate": "To validate",
            "validated": "Validated",
            "rejected": "Refused"
        }
    },
    "panel": {
        "declared": "{{sub}} · declared by {{who}} (installer) on {{date}} at {{time}}",
        "item": {
            "equipment": "Declared equipment",
            "meter": "Meter linked to the platform",
            "measures": "Measurements over 24 h",
            "photos": "Installation photos",
            "pv": "Report signed by the client",
            "client": "Client linked and invited"
        },
        "ok": "compliant",
        "todo": "to check",
        "detail": {
            "equipment": "{{model}}",
            "meter": "First measurement received on {{date}} at {{time}}",
            "measures24": "{{h}} h of measurements out of 24: to confirm tomorrow morning",
            "measuresOk": "Measurements received over the last 24 hours",
            "measuresDone": "Measurements received over 24 h",
            "photos": "{{n}} photos: panels, inverter, electrical board",
            "photosMissing": "Only {{n}} photos: AC board missing",
            "photosDone": "Photos of the panels, the inverter and the AC board",
            "pvFile": "{{file}}",
            "pvMissing": "Report not signed",
            "pvDone": "Signed report attached",
            "clientInvited": "{{client}} · invitation accepted",
            "clientLinked": "{{client}} · client access activated",
            "clientDone": "{{client}} · linked and invited",
            "equipmentDone": "Inverter and serial numbers declared",
            "meterDone": "Measurement sources linked to the platform"
        },
        "comment": "Comment (required if you refuse)",
        "commentPh": "E.g. redo the tightening of the MC4 connector",
        "reject": "Refuse and send back to the installer",
        "validate": "Validate the commissioning",
        "note": "A validated commissioning brings the site into the reports and the estimated billing.",
        "reasonRequired": "A reason is required to refuse.",
        "validatedToast": "Commissioning validated: {{site}}.",
        "rejectedToast": "Commissioning refused: {{site}} is sent back to the installer.",
        "decidedValidated": "Validated on {{date}} by {{who}}",
        "decidedRejected": "Refused on {{date}} by {{who}}",
        "noComment": "No comment."
    },
    "dq": {
        "title": "Data control",
        "sub": "Missing measurements are never counted as zero: spot them here.",
        "period": "Period",
        "p24h": "24 h",
        "p7d": "7 days",
        "p30d": "30 days",
        "kpi": {
            "mean": "Average completeness",
            "full": "Complete sites",
            "late": "Late sources",
            "est": "Estimated values"
        },
        "kpiSub": {
            "sources24h": "over 24 h, 22 sources",
            "sources7d": "over 7 days, 26 sources",
            "sources30d": "over 30 days, 26 sources",
            "noGap": "no missing interval",
            "noGap24": "no missing interval",
            "allHammamet": "all on Villa Hammamet",
            "darKelibia": "mostly Dar Kélibia"
        },
        "dq24h": "Completeness per site · last 24 h (4 h blocks)",
        "dq7d": "Completeness per site · {{from}} – {{to}}/2026",
        "dq30d": "Completeness per site · {{from}} – {{to}}/2026 (30 days)",
        "legend": {
            "complete": "Complete",
            "estimated": "Estimated",
            "missing": "Missing data"
        },
        "col": {
            "site": "Site",
            "sources": "Sources",
            "completeness": "Completeness",
            "state": "State",
            "actions": "Actions"
        },
        "cell": {
            "complete": "Complete",
            "estimated": "Estimated",
            "missing": "Missing data",
            "na": "Not in service yet"
        },
        "state": {
            "ok": "Complete",
            "est": "Estimated",
            "miss": "Missing data"
        },
        "check": "Check",
        "checkSite": "Check {{name}}"
    },
    "gaps": {
        "title": "Measurement gaps to handle",
        "col": {
            "site": "Site",
            "source": "Source",
            "start": "Start",
            "duration": "Duration",
            "cause": "Probable cause",
            "action": "Action"
        },
        "allSources": "All sources ({{count}})",
        "phase3": "PZEM-004T · Phase 3",
        "ongoing": "{{v}} (ongoing)",
        "hours": "{{count}} h",
        "days_one": "{{count}} day",
        "days_other": "{{count}} days",
        "cause": {
            "gateway": "Gateway offline or internet outage",
            "meter": "Meter not responding",
            "mes": "Commissioning in progress"
        },
        "action": {
            "ticket": "Create a ticket",
            "mes": "View the MES"
        }
    },
    "check": {
        "kicker": "Check",
        "sub": "{{count}} sources · {{phase}}",
        "close": "Close",
        "rerun": "Run again",
        "ticket": "Create a ticket",
        "none": "No problem detected",
        "points_one": "{{count}} point to handle",
        "points_other": "{{count}} points to handle",
        "at": "Checked at {{time}}",
        "item": {
            "rx": "Measurement reception",
            "clock": "Timestamp",
            "index": "Energy meter",
            "plausible": "Plausible values",
            "complete": "Completeness over 7 days",
            "phases": "Phases"
        },
        "detail": {
            "rxOk": "Last measurement received 4 min ago.",
            "rxOff": "No measurement since {{since}}. Check the gateway and the internet connection.",
            "clockOk": "Equipment time aligned with the platform (gap under 1 s).",
            "indexOk": "Index always increasing, no reset.",
            "plausibleOk": "Measured power between 0 and {{max}}, consistent with the installation.",
            "completeOk": "100 % of expected measurements are present.",
            "completeEst_one": "{{n}} day filled by estimation. It stays flagged “Estimated”.",
            "completeEst_other": "{{n}} days filled by estimation. They stay flagged “Estimated”.",
            "completeMiss": "Completeness: {{pct}}. These periods are not counted as zero.",
            "phasesOk": "All 3 phases are present."
        },
        "readonly": "The check reads the received measurements. It changes no data and does not act on the equipment."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/installateur.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "phase": {
        "tri": "Three-phase",
        "mono": "Single-phase"
    },
    "dash": {
        "hello": "Hello {{name}},",
        "sub_one": "{{clients}} clients · {{sites}} sites · {{count}} commissioning in progress",
        "sub_other": "{{clients}} clients · {{sites}} sites · {{count}} commissionings in progress",
        "newClient": "+ New client",
        "kpi": {
            "clients": "My clients",
            "clientsSub_one": "{{count}} client access not activated",
            "clientsSub_other": "{{count}} client accesses not activated",
            "sites": "My sites",
            "sitesSub": "{{ok}} in service · {{mes}} in MES",
            "mes": "MES in progress",
            "mesSub": "waiting for the operator",
            "tickets": "Open tickets",
            "ticketsSub": "on my sites"
        },
        "mes": {
            "title": "Commissioning in progress",
            "link": "View the MES",
            "client": "Client: {{client}} · {{phase}}",
            "status": "Waiting for validation",
            "waiting": "waiting",
            "none": "No commissioning waiting for validation.",
            "step": {
                "created": "Site created",
                "equipment": "Equipment added",
                "installed": "Installation done",
                "sent": "MES checklist sent",
                "validation": "Operator validation",
                "inService": "In service"
            }
        },
        "quick": {
            "title": "Quick actions",
            "access": "+ Create a client access",
            "site": "+ Create a site and its equipment",
            "plan": "Schedule a commissioning"
        },
        "sites": {
            "title": "My sites",
            "link": "All my sites",
            "today": "produced today",
            "status": {
                "inService": "In service",
                "fault": "Faulty",
                "offline": "Offline",
                "mes": "In MES"
            }
        }
    },
    "clients": {
        "title": "My clients",
        "sub": "Each client gets an access to follow their installation. They only see their own sites.",
        "create": "+ Create a client access",
        "searchLabel": "Search a client",
        "searchPh": "Search a client, a city…",
        "col": {
            "client": "Client",
            "phone": "Phone",
            "sites": "Sites",
            "access": "Access",
            "ai": "AI assistant",
            "created": "Created on",
            "actions": "Actions",
            "mail": "E-mail address"
        },
        "access": {
            "active": "Active",
            "invited": "Invitation sent"
        },
        "ai": {
            "uses": "Uses AI",
            "refused": "Declined AI",
            "none": "Not chosen yet"
        },
        "view": "View",
        "resend": "Resend",
        "resent": "Invitation resent to {{email}}.",
        "noSite": "No site yet"
    },
    "create": {
        "title": "Create a client access",
        "type": "Client type",
        "type_person": "Individual",
        "type_pro": "Business",
        "first": "First name",
        "last": "Last name",
        "mail": "E-mail address",
        "mailInvalid": "Invalid e-mail address.",
        "tel": "Phone",
        "city": "City",
        "createSite": "Create their site right after (you can also do it later)",
        "note": "The client will receive an invitation by e-mail. They can choose whether or not to use the AI assistant from their account.",
        "submit": "Create and invite",
        "done": "Access created for {{name}}: invitation sent to {{email}}."
    },
    "site": {
        "title": "Create a site",
        "back": "Back",
        "prev": "Back",
        "next": "Continue",
        "create": "Create the site",
        "created": "Site created: {{name}} (commissioning).",
        "steps": {
            "client": "Client and address",
            "install": "Installation",
            "equipment": "Equipment",
            "sources": "Measurement sources",
            "recap": "Summary"
        },
        "complete": "✓ Complete",
        "incomplete": "Incomplete",
        "s1": {
            "title": "Client and address",
            "sub": "Choose the client and say where the installation is.",
            "client": "Client",
            "clientHint": "The client does not exist yet?",
            "newClient": "Create a client access",
            "pick": "Choose a client",
            "name": "Site name",
            "address": "Address",
            "city": "City"
        },
        "s2": {
            "title": "Installation",
            "sub": "Power and connection of the site.",
            "kwc": "Installed power (kWc)",
            "phase": "Connection",
            "exploitant": "Operator",
            "exploitantHint": "Set by your organisation."
        },
        "s3": {
            "title": "Site equipment",
            "subTri": "Three-phase site: an inverter and one consumption meter per phase are required.",
            "subMono": "Single-phase site: an inverter and a consumption meter are required.",
            "inverter": "Inverter · production",
            "brand": "Brand",
            "model": "Model",
            "serial": "Serial no.",
            "power": "Power (kW)",
            "meter": "Consumption meter · Phase {{phase}}",
            "phase": "Phase",
            "phaseN": "Phase {{n}}",
            "add": "+ Add equipment",
            "remove": "Remove this equipment",
            "type": "Type"
        },
        "extra": {
            "inverter": "Additional inverter",
            "meterProd": "Production meter",
            "meterCons": "Consumption meter",
            "gateway": "Gateway"
        },
        "meterSerialRequired": "Enter the meter serial number.",
        "s4": {
            "title": "Measurement sources",
            "sub": "Each piece of equipment becomes a measurement source to connect.",
            "gateway": "Gateway serial no.",
            "gatewayHint": "Shown on the gateway label.",
            "toLink": "To connect"
        },
        "srcInverter": "Inverter {{model}}",
        "srcMeter": "Meter phase {{phase}} · {{serial}}",
        "s5": {
            "title": "Check before creating",
            "sub": "The site then appears in your scope.",
            "inverter": "Inverter"
        },
        "recap": {
            "title": "Summary",
            "client": "Client",
            "site": "Site",
            "address": "Address",
            "power": "Power",
            "phase": "Connection",
            "exploitant": "Operator",
            "status": "The site will be created with the status “Commissioning”. Measurements will appear after the sources are connected.",
            "note": "The site will be created with the status “Commissioning”. Measurements will appear after the sources are connected."
        }
    },
    "mes": {
        "title": "Commissioning",
        "sub": "Move each commissioning forward. The operator validates the final step.",
        "plan": "+ Schedule a MES"
    },
    "col": {
        "planned": "Planned",
        "inProgress": "In progress",
        "toValidate": "To be validated by the operator",
        "toFix": "To fix",
        "empty": "No commissioning here."
    },
    "card": {
        "when": {
            "planned": "Planned for {{date}}",
            "inProgress": "Started on {{date}}",
            "toValidate": "Sent on {{date}}",
            "toFix": "Returned on {{date}}"
        },
        "progress": "Progress: {{done}} of {{total}}",
        "action": {
            "start": "Start the MES",
            "continue": "Continue the checklist",
            "view": "View the checklist",
            "fix": "Fix and send again"
        },
        "started": "Commissioning started: {{site}}.",
        "korbousNote": "AC board photo missing"
    },
    "check": {
        "title": "Checklist · {{site}}",
        "sub": "{{done}} / {{total}} · {{state}}",
        "section": {
            "equipment": "Equipment",
            "link": "Connection and measurements",
            "proof": "Photos and report",
            "client": "Client"
        },
        "item": {
            "inverterDeclared": "Inverter declared",
            "inverterSerial": "Inverter serial number noted",
            "panelsDeclared": "Panels declared",
            "meterL1": "Phase 1 meter installed",
            "meterL2": "Phase 2 meter installed",
            "meterL3": "Phase 3 meter installed",
            "gatewayInstalled": "Gateway installed",
            "sourcesLinked": "Sources linked to the platform",
            "firstMeasure": "First measurement received",
            "phasesPresent": "All 3 phases present",
            "measures24h": "Measurements received over 24 h",
            "photosPanels": "Photos of the panels",
            "photoInverter": "Photo of the inverter",
            "photoAcBoard": "Photo of the AC board",
            "photoDcBoard": "Photo of the DC board",
            "pvSigned": "Report signed by the client",
            "clientLinked": "Client linked to the site",
            "clientBriefed": "Client briefed on how it works"
        },
        "done": "Done",
        "todo": "To do",
        "missing": "Missing: to fix",
        "returned": "Returned by the operator",
        "waiting": "Checklist sent: the operator is checking it.",
        "remaining_one": "{{count}} step left before sending.",
        "remaining_other": "{{count}} steps left before sending.",
        "close": "Close",
        "send": "Send to the operator",
        "resend": "Send again to the operator",
        "sent": "Checklist sent to the operator: {{site}}."
    },
    "plan": {
        "title": "Schedule a commissioning",
        "sub": "The operator of {{org}} is notified and then validates the MES.",
        "site": "Site",
        "ext": "{{site}} · extension +{{kwc}} kWc",
        "extShort": "extension",
        "date": "Date",
        "slot": "Time slot",
        "fullDay": "Full day",
        "team": "Team on site",
        "teamHelp": "Anis Bouzid + 1 helper",
        "teamAlone": "Anis Bouzid alone",
        "notify": "Client notified",
        "notifyYes": "Yes, by SMS and e-mail",
        "notifyNo": "No",
        "remarks": "Remarks for the operator",
        "remarksPh": "Access, equipment to bring…",
        "hint": "On the day, follow the steps in “Commissioning”: equipment, linked meter, photos and signed report.",
        "submit": "Schedule",
        "done": "Commissioning scheduled: {{site}} on {{date}}."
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
}),"[project]/src/locales/en/phone.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "close": "Close",
    "suggestions": "Suggested questions",
    "question": "Your question",
    "placeholder": "Type your question…",
    "send": "Send",
    "typing": "The assistant is typing…",
    "log": "Conversation with the assistant",
    "language": {
        "title": "Language",
        "saved": "Language saved: {{lang}}"
    },
    "password": {
        "title": "Password",
        "current": "Current password",
        "next": "New password",
        "confirm": "Confirm the new password",
        "mismatch": "The two passwords do not match",
        "done": "Password changed."
    },
    "profile": {
        "title": "My information",
        "name": "Name",
        "email": "E-mail address",
        "phone": "Phone",
        "changePassword": "Change my password"
    },
    "sessions": {
        "title": "My sessions",
        "current": "This device",
        "revoke": "Sign out",
        "revokeAria": "Sign out {{device}}",
        "revoked": "Session closed: {{device}}",
        "revokeOthers": "Sign out everywhere except this device",
        "revokedAll": "The other sessions are closed."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/planning.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "MES/MNT planning",
    "sub": {
        "admin": "Commissioning (MES) and maintenance (MNT) of your sites. The operator schedules; you see everything.",
        "exploitant": "Commissioning (MES) and maintenance (MNT) of your sites. Drag a « To schedule » request onto a day to assign it to a technician.",
        "installateur": "Your upcoming commissionings and the maintenance of your installations."
    },
    "prevWeek": "Previous week",
    "today": "Today",
    "nextWeek": "Next week",
    "week": "Week of {{from}} to {{to}}",
    "legend": {
        "mes": "Commissioning",
        "mnt": "Maintenance"
    },
    "toPlan": "To schedule",
    "requests_one": "{{count}} request",
    "requests_other": "{{count}} requests",
    "col": {
        "site": "Site",
        "type": "Type",
        "reason": "Reason",
        "before": "Wanted before",
        "report": "Report",
        "period": "Period",
        "sites": "Sites",
        "created": "Created on",
        "frequency": "Frequency",
        "recipients": "Recipients",
        "state": "State"
    },
    "noRequests": "No request to schedule",
    "noRequestsHint": "New maintenance requests will appear here.",
    "dragHint": "Drag onto a day to schedule",
    "pendingValidation": "To be validated by the operator",
    "days": {
        "short": [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],
        "long": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
        ]
    },
    "detail": {
        "type": "Type",
        "when": "Date and time",
        "tech": "Technician",
        "note": "Remarks",
        "status": "Status",
        "planned": "Scheduled",
        "cancel": "Cancel this slot",
        "cancelled": "Slot cancelled."
    },
    "plan": {
        "action": "Schedule…",
        "title": "Schedule the request",
        "date": "Date",
        "time": "Time",
        "tech": "Technician",
        "techPlaceholder": "Choose a technician",
        "submit": "Schedule",
        "before": "Wanted before {{date}}.",
        "done": "{{site}} scheduled with {{name}}.",
        "errors": {
            "date": "Choose a date",
            "time": "Enter the time",
            "tech": "Choose a technician"
        }
    },
    "mes": {
        "button": "+ Schedule a MES",
        "title": "Schedule a commissioning",
        "sub": "The operator of {{org}} is notified and then validates the MES.",
        "site": "Site",
        "date": "Date",
        "slot": "Time slot",
        "fullDay": "Full day",
        "team": "On-site team",
        "teamHelp": "{{name}} + 1 helper",
        "teamAlone": "{{name}} alone",
        "notified": "Customer notified",
        "notifiedYes": "Yes, by SMS and e-mail",
        "notifiedNo": "No",
        "remarks": "Remarks for the operator",
        "remarksPh": "Access, equipment to bring…",
        "hint": "On the day, follow the steps in « Commissioning »: equipment, linked meter, photos and signed report.",
        "submit": "Schedule",
        "done": "MES scheduled for {{site}}: the operator is notified.",
        "targetNew": "{{name}} · {{kwc}} kWc · {{phase}}",
        "targetExt": "{{name}} · extension +{{ext}} kWc",
        "errors": {
            "site": "Choose a site",
            "date": "Choose a date",
            "past": "The date must be today or later"
        }
    },
    "phase": {
        "mono": "Single-phase",
        "tri": "Three-phase"
    },
    "addr": {
        "villa-hammamet": "Route touristique, Hammamet",
        "maison-korba": "Route de Menzel Bouzelfa, Korba",
        "kiosque-soliman": "Avenue Habib Bourguiba, Soliman",
        "dar-kelibia": "Route de la plage, Kélibia",
        "residence-nabeul-centre": "Avenue Farhat Hached, Nabeul",
        "ferme-grombalia": "Route de Grombalia, Grombalia",
        "atelier-menzel-temime": "Zone artisanale, Menzel Temime"
    },
    "dur": {
        "h": "{{h}} h",
        "hm": "{{h}} h {{m}}"
    },
    "tech": {
        "weekOf": "Week of {{from}} to {{to}}",
        "title": "My schedule",
        "days": "Days of the week",
        "count_one": "{{count}} intervention",
        "count_other": "{{count}} interventions",
        "today": "Today · {{day}} {{date}}",
        "type": {
            "critical": "Critical",
            "major": "Major",
            "maintenance": "Maintenance",
            "mes": "Commissioning",
            "unavail": "Unavailable"
        },
        "openJob": "Open the intervention",
        "unavail": "Declare unavailability",
        "unavailSub": "You will not be scheduled in this slot.",
        "unavailSubmit": "Declare",
        "unavailDone": "Unavailability saved.",
        "from": "Start",
        "to": "End",
        "reason": "Reason",
        "errors": {
            "order": "The end time must be after the start time"
        },
        "empty": "Nothing planned",
        "emptyHint": "No intervention scheduled for this period."
    },
    "fx": {
        "repair": "Repair",
        "annualCheck": "Annual check",
        "phase3": "Phase 3",
        "endMes": "End of MES",
        "cleaning": "Cleaning",
        "extension": "2 kWc extension",
        "isolation": "Inverter insulation fault",
        "semestrial": "Six-monthly maintenance",
        "repairIso": "Repair · insulation fault",
        "offlineGateway": "Site offline · gateway",
        "endMesWith": "End of commissioning, with {{who}}",
        "cleaningPanels": "Panel cleaning",
        "mes": "Commissioning",
        "monthly": "Monthly summary",
        "availability": "Site availability",
        "dailyExport": "Daily measurements export",
        "monthlyShort": "Monthly summary",
        "availabilityShort": "Availability"
    },
    "reports": {
        "title": "Reports",
        "sub": "Reports of your sites, ready to download or sent automatically.",
        "generated": "Generated reports",
        "auto": "Automatic sends",
        "none": "No reports",
        "noneHint": "Create a report with the form.",
        "noAuto": "No automatic send",
        "noAutoHint": "Tick « Send automatically every month » when creating a report."
    },
    "download": "Download",
    "formatPages_one": "{{format}} · {{count}} page",
    "formatPages_other": "{{format}} · {{count}} pages",
    "sitesCount_one": "{{count}} site",
    "sitesCount_other": "{{count}} sites",
    "freq": {
        "monthly1": "On the 1st of each month",
        "weekly1": "Every Monday"
    },
    "state": {
        "active": "Active",
        "paused": "Paused"
    },
    "auto": {
        "pause": "Pause sending",
        "resume": "Resume sending",
        "remove": "Delete",
        "paused": "Sending paused.",
        "resumed": "Sending resumed.",
        "removed": "Automatic send deleted."
    },
    "type": {
        "energy": "Energy summary",
        "availability": "Site availability",
        "tickets": "Tickets and interventions",
        "measures": "Measurements export"
    },
    "create": {
        "title": "Create a report",
        "type": "Type",
        "sites": "Sites",
        "allSites": "All my sites ({{count}})",
        "period": "Period",
        "format": "Format",
        "excel": "Excel (.xlsx)",
        "auto": "Send automatically every month",
        "submit": "Create the report",
        "done": "Report « {{name}} » created.",
        "autoOn": "Monthly automatic send enabled.",
        "errors": {
            "type": "Choose a report type",
            "sites": "Choose the sites",
            "period": "Choose a period",
            "measuresFormat": "The measurements export is available as CSV or Excel."
        }
    },
    "csv": {
        "date": "Date",
        "site": "Site",
        "production": "Production (kWh)"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/sites.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"status\":{\"ok\":\"In service\",\"fault\":\"Faulty\",\"offline\":\"Offline\",\"commissioning\":\"Being commissioned\",\"disabled\":\"Deactivated\"},\"quality\":{\"complete\":\"Complete\",\"estimated\":\"Estimated\",\"missing\":\"Missing data\"},\"phase\":{\"single\":\"Single-phase\",\"three\":\"Three-phase\"},\"view\":{\"label\":\"View\",\"list\":\"List\",\"map\":\"Map\"},\"filters\":{\"all\":\"All\",\"status\":\"Status\",\"client\":\"Client\",\"phase\":\"Connection\",\"exploitant\":\"Operator\"},\"list\":{\"title\":\"Sites\",\"add\":\"+ Add a site\",\"create\":\"+ Create a site\",\"searchLabel\":\"Search a site\",\"searchPlaceholder\":\"Search a site, a client, a city…\",\"excelHint\":\"Formatted table, one sheet per site\",\"emptyTitle\":\"No sites yet\",\"emptyHint\":\"The sites in your scope will appear here as soon as they are created.\",\"emptyInstaller\":\"Create your first site to follow its equipment and commissioning.\",\"error\":\"Sites could not be loaded. Your data is safe: try again in a moment.\",\"cols\":{\"site\":\"Site\",\"client\":\"Client\",\"power\":\"Power\",\"phase\":\"Connection\",\"status\":\"Status\",\"prod\":\"Production today\",\"last\":\"Last measurement\",\"quality\":\"Data\"}},\"csv\":{\"city\":\"City\",\"kwc\":\"Power (kWp)\",\"prod\":\"Production today (kWh)\"},\"menu\":{\"open\":\"Open the site file\",\"energy\":\"View energy\",\"tickets\":\"Site tickets\",\"sources\":\"Check sources\",\"edit\":\"Edit the site\",\"editInfo\":\"Edit information\",\"assignExploitant\":\"Assign an operator\",\"assignTechnician\":\"Assign a technician\",\"requestIntervention\":\"Request an intervention\",\"disable\":\"Deactivate the site\",\"reactivate\":\"Reactivate the site\",\"reactivated\":\"{{name}} is reactivated.\"},\"edit\":{\"title\":\"Edit the site\",\"name\":\"Site name\",\"city\":\"City\",\"kwc\":\"Installed power (kWp)\",\"phase\":\"Connection\",\"client\":\"Linked client\",\"note\":\"Equipment and meters are edited from the site file. Every change is recorded in the audit log.\",\"saved\":\"The site “{{name}}” is updated.\"},\"create\":{\"title\":\"Add a site\",\"sub\":\"New site of your organisation\",\"note\":\"The site is created as “Being commissioned”: the installer then adds its equipment. The creation is recorded in the audit log.\",\"submit\":\"Add the site\",\"done\":\"The site “{{name}}” is added.\"},\"assign\":{\"title\":{\"exploitant\":\"Assign an operator\",\"technician\":\"Assign a technician\",\"request\":\"Request an intervention\"},\"opt\":{\"exploitant\":\"Operator · {{count}} sites followed\",\"exploitante\":\"Operator · {{count}} sites followed\",\"current\":\" · current operator\",\"currentF\":\" · current operator\",\"technician_one\":\"Technician · {{count}} intervention this week\",\"technician_other\":\"Technician · {{count}} interventions this week\",\"assigned\":\" · currently assigned\",\"subcontractor\":\"Subcontractor · contract until {{date}}\"},\"notify\":{\"exploitant\":\"Notify the operator by e-mail\",\"technician\":\"Notify the technician by notification\",\"request\":\"Notify the operator by e-mail\"},\"hint\":{\"exploitant\":\"The site’s open tickets move to the new operator.\",\"technician\":\"The technician receives the new alarms of this site.\",\"request\":\"The site’s open tickets move to the new operator.\"},\"submit\":\"Assign\",\"doneExploitant\":\"{{name}} is now the operator of {{site}}.\",\"doneTechnician\":\"{{name}} is assigned to {{site}}.\",\"doneRequest\":\"Intervention request sent to {{name}} for {{site}}.\"},\"disable\":{\"title\":\"Deactivate the site?\",\"warning\":\"The site will no longer raise alarms and will no longer count in your reports. Its data remains available and the site can be reactivated.\",\"reason\":\"Reason\",\"reasons\":{\"ended\":\"Contract ended\",\"dismantled\":\"Installation dismantled\",\"other\":\"Other\"},\"submit\":\"Deactivate the site\",\"done\":\"{{name}} is deactivated.\"},\"map\":{\"aria\":\"Illustrative map of the sites in Cap Bon\",\"caption\":\"Illustrative map · map provider to be chosen\",\"zoomIn\":\"Zoom in\",\"zoomOut\":\"Zoom out\",\"tunis\":\"Tunis →\",\"gulfTunis\":\"Gulf of Tunis\",\"gulfHammamet\":\"Gulf of Hammamet\",\"capBon\":\"Cap Bon\",\"park\":\"Park\",\"sea\":{\"hammamet\":\"Gulf of Hammamet\",\"tunis\":\"Gulf of Tunis\"},\"power\":\"Power\",\"prodToday\":\"Production today\",\"open\":\"Open the file\",\"energy\":\"View energy\",\"listLabel\":\"List of sites on the map\"},\"data\":{\"street\":{\"villa\":\"Tourist road, Hammamet\",\"korba\":\"Corniche street, Korba\",\"residence\":\"Habib Bourguiba avenue, Nabeul\",\"ferme\":\"Grombalia road, Grombalia\",\"dar\":\"Beach street, Kélibia\",\"atelier\":\"Craft zone, Menzel Temime\",\"kiosque\":\"Market square, Soliman\"},\"access\":{\"villa\":\"Gate on the road side, key with the client\",\"korba\":\"Keypad gate, access from the back\",\"residence\":\"Guard at the entrance, roof via staircase B\",\"ferme\":\"Dirt track, call the farmer first\",\"dar\":\"Key with the neighbouring caretaker\",\"atelier\":\"Workshop open 8 am to 5 pm\",\"kiosque\":\"Free access during opening hours\"}},\"file\":{\"client\":\"Client\",\"exploitant\":\"Operator\",\"since\":\"for {{since}}\",\"edit\":\"Edit\",\"checkAll\":\"Check sources\",\"check\":\"Check\",\"close\":\"Close\",\"backToList\":\"Back to the sites list\",\"notFoundTitle\":\"Site not found\",\"notFoundHint\":\"This site does not exist.\",\"outOfScopeTitle\":\"Site outside your scope\",\"outOfScopeHint\":\"This site is not attached to your account. Nothing is shown, to protect other organisations’ data.\",\"tabs\":{\"label\":\"Site file sections\",\"overview\":\"Overview\",\"equipment\":\"Equipment\",\"sources\":\"Measurement sources\",\"docs\":\"Photos and documents\",\"mes\":\"Commissioning history\"},\"today\":\"Today · Production and consumption\",\"gapSince\":\"⚠ Missing data since {{time}}\",\"noMeasure\":\"No measurement yet\",\"noMeasureTitle\":\"No measurement received\",\"noMeasureHint\":\"Curves will appear with the first measurement validated at commissioning. A missing measurement is never counted as zero.\",\"missing\":\"Missing data\",\"chartAria\":\"Today’s curve: production and consumption\",\"chartAriaGap\":\"Today’s curve: production and consumption until {{time}}, then missing data\",\"prod\":\"Production\",\"cons\":\"Consumption\",\"auto\":\"Self-consumption\",\"inj\":\"Injection\",\"steg\":\"STEG supplement\",\"totalsOk\":\"Totals of the day, from 00:00 to {{time}}.\",\"totalsGap_one\":\"Totals computed without the missing period (since {{time}}, {{count}} measurement point absent): a missing measurement is never counted as zero.\",\"totalsGap_other\":\"Totals computed without the missing period (since {{time}}, {{count}} measurement points absent): a missing measurement is never counted as zero.\",\"totalsNone\":\"No measurement: totals are not available (—), they are not counted as zero.\",\"info\":\"Information\",\"linkedClient\":\"Linked client\",\"clientAccess\":\"client access active\",\"commissioning\":\"Commissioning\",\"validatedBy\":\"validated by {{name}}\",\"scheduled\":\"scheduled on {{date}}\",\"installer\":\"Installer\",\"coords\":\"Coordinates\",\"nextMaintenance\":\"Next maintenance\",\"location\":\"Location\",\"gov\":\"Governorate of {{name}}\",\"street\":\"Road\",\"copy\":\"Copy\",\"copied\":\"Coordinates copied: {{coords}}\",\"orientation\":\"Panel orientation\",\"orientValue\":\"{{dir}} · tilt {{tilt}}°\",\"dirs\":{\"south\":\"South\",\"southEast\":\"South-East\"},\"access\":\"Technician access\",\"distance\":\"Distance from the operator\",\"distanceValue\":\"{{km}} km · about {{min}} min\",\"route\":\"Directions\",\"routeToast\":\"Directions to {{name}} ready: about {{min}} min from your position.\",\"allSites\":\"See all my sites\",\"map\":{\"type\":\"Map type\",\"plan\":\"Map\",\"satellite\":\"Satellite\",\"full\":\"Full screen\",\"exitFull\":\"Exit full screen\",\"ariaPlan\":\"Map: {{name}}, street view\",\"ariaSat\":\"Satellite view: roof of {{name}} with its panels\"},\"sources\":\"Measurement sources\",\"noSources\":\"No measurement source\",\"noSourcesHint\":\"Sources appear when the installer adds the site’s equipment.\",\"cols\":{\"equipment\":\"Equipment\",\"serial\":\"Serial no.\",\"measure\":\"Measurement\",\"last\":\"Last measurement\",\"completeness\":\"24 h completeness\",\"state\":\"State\",\"actions\":\"Actions\",\"role\":\"Role\",\"installed\":\"Installed on\"},\"what\":{\"production\":\"Production\",\"consumption\":\"Consumption\",\"consumptionPhase\":\"Consumption · Phase {{n}}\"},\"src\":{\"offline\":\"Offline\",\"late\":\"Late\",\"ok\":\"Online\",\"fault\":\"Faulty\",\"pending\":\"Pending\"},\"equipment\":\"Equipment\",\"equipmentSub\":\"Inverter and meters linked to the site.\",\"noEquipment\":\"No equipment\",\"noEquipmentHint\":\"Equipment is added by the installer when the site is created.\",\"role\":{\"inverter\":\"Inverter\",\"meter\":\"Energy meter\",\"meterPhase\":\"Energy meter · Phase {{n}}\"},\"docs\":\"Photos and documents\",\"docsSub_one\":\"{{count}} file attached to the site\",\"docsSub_other\":\"{{count}} files attached to the site\",\"noDocs\":\"No document\",\"noDocsHint\":\"The site’s photos and documents will appear here.\",\"openDoc\":\"Open\",\"download\":\"Download\",\"downloadToast\":\"Download of “{{name}}” prepared by the server.\",\"type\":{\"photo\":\"Photo\",\"doc\":\"Document\"},\"doc\":{\"photoRoof\":\"Photo · roof, overview\",\"photoPanels\":\"Photo · panels\",\"photoInverter\":\"Photo · inverter\",\"photoMeters\":\"Photo · meters\",\"photoAccess\":\"Photo · site access\",\"docDiagram\":\"Electrical diagram\",\"docDatasheet\":\"Equipment datasheets\",\"docCommissioning\":\"Commissioning report\",\"docClientForm\":\"Signed client form\"},\"mes\":\"Commissioning history\",\"mesSub\":\"Most recent first.\",\"noMes\":\"No commissioning step\",\"noMesHint\":\"The history fills in as soon as commissioning is requested.\",\"mesKind\":{\"requested\":\"Commissioning requested\",\"checked\":\"On-site check done\",\"validated\":\"Commissioning validated\",\"scheduled\":\"Commissioning scheduled\"},\"by\":\"by {{name}}\"},\"check\":{\"eyebrow\":\"Check\",\"subAll\":\"All sources ({{count}}) · {{kwc}} kWp · {{phase}}\",\"at\":\"Checked at {{time}}\",\"none\":\"No problem detected\",\"points_one\":\"{{count}} point to handle\",\"points_other\":\"{{count}} points to handle\",\"readOnlyNote\":\"The check reads the measurements received. It changes no data and takes no action on the equipment.\",\"rerun\":\"Run again\",\"createTicket\":\"Create a ticket\",\"labels\":{\"rx\":\"Measurement reception\",\"ts\":\"Timestamping\",\"counter\":\"Energy meter\",\"plausible\":\"Plausible values\",\"cp\":\"7-day completeness\",\"phases\":\"Phases\",\"inverter\":\"Inverter state\"},\"rx\":{\"off\":\"No measurement since {{since}}. Check the gateway and the internet connection.\",\"late\":\"Last measurement at {{since}}: more than 30 min late.\",\"ok\":\"Last measurement received 4 min ago.\",\"none\":\"No measurement received yet: the source is waiting for commissioning.\"},\"ts\":\"Equipment clock aligned with the platform (difference under 1 s).\",\"counter\":\"Index always increasing, no reset to zero.\",\"plausible\":\"Power measured between 0 and {{max}}, consistent with the installation.\",\"cp\":{\"count_one\":\"{{count}} measurement gap: {{list}}.\",\"count_other\":\"{{count}} measurement gaps: {{list}}.\",\"source\":\"24 h completeness: {{pct}}.\",\"missing\":\"These periods are not counted as zero.\",\"estimated\":\"They remain flagged “Estimated”.\",\"ok\":\"100% of the expected measurements are present.\",\"none\":\"No validated measurement yet: completeness is not computed.\"},\"gap\":{\"since\":\"since {{time}} today\",\"phase\":\"phase {{n}} on {{date}}\",\"day\":\"on {{date}}\"},\"gapJoin\":\"{{a}}, and {{b}}\",\"phases\":\"The 3 phases are present.\",\"inverterFault\":\"Insulation fault reported since 12:33. A critical ticket is open.\"},\"tech\":{\"title\":\"My sites\",\"kicker\":\"{{org}} · {{count}} sites\",\"mapAria\":\"Map of my sites in Cap Bon\",\"you\":\"You\",\"searchLabel\":\"Search a site\",\"searchPlaceholder\":\"Search a site or a city\",\"km\":\"{{km}} km away\",\"intervention\":\"Intervention {{time}}\",\"mes\":\"MES {{date}}\",\"statusLine\":\"{{status}} · last measurement {{time}}\",\"route\":\"Directions\",\"file\":\"Site file\",\"routeToast\":\"Directions to {{name}} opened in your maps app.\",\"emptyTitle\":\"No site assigned\",\"emptyHint\":\"You have no site assigned in “{{org}}”. Change organisation from the More tab.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/support.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "Support",
    "sub": "A question about the platform? The STARK team answers. Support stays available in read-only mode.",
    "ticketsNote": "A problem on an installation (failure, alarm, lower production)? It is handled by a ticket, not by support.",
    "ticketsLink": "Go to tickets",
    "human": {
        "text": "Live chat with a STARK adviser. Monday to Saturday, 08:00 – 18:00.",
        "available": "2 advisers available · estimated wait 5 min",
        "start": "Start the chat"
    },
    "write": {
        "title": "Write a request",
        "text": "Written answer within 1 working day. Follow it in “My requests”.",
        "new": "+ New request"
    },
    "ai": {
        "title": "AI assistant",
        "text": "Immediate answer about your data. It does not replace an adviser.",
        "ask": "Ask a question",
        "sub": "It answers and suggests links. It never acts on your behalf.",
        "close": "Close",
        "send": "Send",
        "suggest": {
            "missing": "Why “Missing data”?",
            "trial": "What happens at the end of the trial?",
            "action": "Can you act for me?"
        },
        "answer": {
            "missing": "When a meter stops sending measurements, the period is never counted as zero. It appears hatched and totals say they are incomplete.",
            "trial": "At the end of the 15-day trial, the account becomes read-only: you view and export your data but nothing can be changed. Only STARK changes this status; write to support.",
            "action": "No. I answer and suggest links, but I do not create, change or close anything.",
            "invite": "An invitation is sent by e-mail. If it does not arrive, check the address and the spam folder, then write to support.",
            "fallback": "I do not have enough information to answer with certainty. For a problem on an installation, open a ticket; otherwise, talk to a human."
        },
        "ticketsLink": "Go to tickets",
        "noAction": "The assistant takes no technical action on your behalf."
    },
    "chat": {
        "title": "Talk to a human",
        "sub": "Live chat with a STARK adviser",
        "end": "End the chat",
        "connecting": "Connecting to an adviser…",
        "joined": "Sana K. joined the chat",
        "hello": "Hello, I am a STARK adviser. How can I help you?",
        "reply": "Thank you for your message, I am looking into it right away.",
        "adviser": "Sana K. · STARK Support",
        "write": "Write a message…",
        "send": "Send"
    },
    "list": {
        "title": "My requests",
        "count_enterprise_one": "{{count}} request · your whole company",
        "count_enterprise_other": "{{count}} requests · your whole company",
        "count_team_one": "{{count}} request · yours and your team’s",
        "count_team_other": "{{count}} requests · yours and your team’s",
        "count_mine_one": "{{count}} request · yours",
        "count_mine_other": "{{count}} requests · yours",
        "empty": "No request yet",
        "emptyHint": "Write a request or talk to a human.",
        "col": {
            "request": "Request",
            "status": "Status",
            "last": "Last activity"
        }
    },
    "category": {
        "account": "Account and access",
        "data": "Data and measurements",
        "reports": "Reports and exports",
        "bills": "Estimated bills",
        "other": "Other question"
    },
    "status": {
        "waitStark": "Waiting for STARK",
        "answered": "Answer received",
        "inProgress": "In progress",
        "resolved": "Resolved"
    },
    "when": {
        "today": "Today, {{time}}",
        "yesterday": "Yesterday, {{time}}"
    },
    "thread": {
        "opened": "{{id}} · opened on {{date}} at {{time}}",
        "adviser": "{{name}} · STARK Support",
        "attachment": "Attachment: {{name}}",
        "replyLabel": "Reply",
        "replyPh": "Reply to support…",
        "send": "Send",
        "sent": "Message sent to support."
    },
    "form": {
        "title": "New request",
        "category": "Category",
        "site": "Related site",
        "optional": "(optional)",
        "noSite": "No particular site",
        "subject": "Subject",
        "subjectPh": "E.g. a user does not receive their e-mail",
        "description": "Description",
        "descriptionPh": "Describe what is happening and since when.",
        "attach": "+ Add a screenshot",
        "removeFile": "Remove the screenshot",
        "submit": "Send the request",
        "copy": "Copy sent to {{email}}",
        "sent": "Request {{id}} sent to the STARK team."
    },
    "faq": {
        "title": "Frequently asked questions",
        "missing": {
            "q": "Why do some values show “Missing data”?",
            "a": "When a meter stops sending measurements, the period is never counted as zero. It appears hatched and totals say they are incomplete."
        },
        "trial": {
            "q": "What happens at the end of the 15-day trial?",
            "a": "The account becomes read-only: you view and export your data but can no longer change anything. Only STARK can change this status; write to support."
        },
        "ai": {
            "q": "Can the AI assistant act for me?",
            "a": "No. It answers and suggests links but creates, changes and closes nothing. Its answers must be checked."
        },
        "meter": {
            "q": "How do I attach a meter to a new site?",
            "a": "In Commissioning, step “Meter”, choose the proposed meter. The first measurements arrive within 15 minutes."
        }
    },
    "seed": {
        "r0185": {
            "subject": "Extend the free 15-day trial",
            "m1": "Our trial ends tomorrow. We need a few more days to finish the commissioning.",
            "m2": "Received. Your request is forwarded to the STARK manager who can extend the trial. Answer within 24 h."
        },
        "r0179": {
            "subject": "A user does not receive their invitation e-mail",
            "m1": "A technician invited yesterday does not receive the invitation e-mail. Can you check the address?",
            "m2": "We have sent the invitation again. Remember to check the spam folder."
        },
        "r0158": {
            "subject": "Gap between estimated bill and STEG bill",
            "m1": "The estimated October bill is 4 % higher than the STEG bill received.",
            "m2": "The gap comes from a REPORT that was not validated. It is fixed and the estimated bill is recalculated."
        },
        "r0188": {
            "subject": "A technician does not see their tasks",
            "m1": "Rami (technician) has seen no task since this morning although I assigned him two.",
            "m2": "His access was limited to a single site. It is fixed on the STARK side: he now sees his 2 tasks. Can you confirm?"
        },
        "r0181": {
            "subject": "Incomplete CSV export for Maison Korba",
            "m1": "The CSV export of Maison Korba stops on 03/12. The last 3 days are missing.",
            "m2": "We are looking at the export. Missing days stay empty, never zero. Feedback tomorrow."
        },
        "r0163": {
            "subject": "Unknown fault code on an inverter",
            "m1": "The inverter of Ferme Grombalia shows a fault code I cannot find in the reference list.",
            "m2": "The code is added to the reference list with its description. It appears in tickets."
        },
        "r0190": {
            "subject": "The meter of the Kélibia site does not appear",
            "m1": "I finished the commissioning in Kélibia but no measurement has arrived for 2 days.",
            "m2": "The meter is properly declared. We are checking its link with the data source and will come back to you today."
        },
        "r0176": {
            "subject": "Invite an end client by e-mail",
            "m1": "How do I invite an end client who has no e-mail address yet?",
            "m2": "The client needs an e-mail address to receive their access. You can fill it in under My clients."
        }
    },
    "l2": {
        "title": "Level 2 support",
        "sub": "The requests that organisations escalate to STARK.",
        "kpi": {
            "open": "Open",
            "openSub_one": "of which {{count}} high",
            "openSub_other": "of which {{count}} high",
            "waiting": "Waiting for the organisation",
            "waitingSub": "reminder after 48 h",
            "first": "First answer",
            "firstSub": "average time",
            "resolved": "Resolved 30 days"
        },
        "filterLabel": "Filter by status",
        "filter": {
            "all": "All",
            "new": "New",
            "inProgress": "In progress",
            "waiting": "Waiting",
            "resolved": "Resolved"
        },
        "empty": "No request in this view",
        "col": {
            "id": "No.",
            "subject": "Subject",
            "org": "Organisation",
            "requester": "Requester",
            "category": "Category",
            "priority": "Priority",
            "status": "Status",
            "assignee": "Assigned",
            "age": "Age"
        },
        "requester": {
            "admin": "Client admin",
            "exploitant": "Operator",
            "installateur": "Installer"
        },
        "category": {
            "data": "Data",
            "account": "Account",
            "bills": "Estimated bill",
            "ai": "AI"
        },
        "priority": {
            "high": "High",
            "normal": "Normal",
            "low": "Low"
        },
        "status": {
            "new": "New",
            "inProgress": "In progress",
            "waiting": "Waiting",
            "escalated": "Escalated",
            "resolved": "Resolved"
        },
        "ageNow": "< 1 h",
        "ageH": "{{count}} h",
        "ageD": "{{count}} d",
        "member": "Member",
        "internalNote": "Internal note",
        "attachment": "Attachment: {{name}}",
        "reply": "Reply",
        "replyRequired": "Write a message before sending.",
        "internal": "Internal note (invisible to the organisation)",
        "changeStatus": "Change the status",
        "send": "Reply",
        "addNote": "Add the note",
        "context": "Context",
        "noteSaved": "Internal note saved.",
        "replySent": "Answer sent to {{org}}.",
        "statusChanged": "{{id}}: status “{{status}}”."
    },
    "l2seed": {
        "l0142": {
            "subject": "Growatt production vs meter gap",
            "m1": "On Villa Hammamet, the production read on the inverter exceeds the meter’s by 8 % since Monday. Screenshot attached.",
            "m2": "Check the current transformer ratio on PZ-0192.",
            "m3": "Thank you. We are analysing the week’s measurements and will come back to you tomorrow."
        },
        "l0141": {
            "subject": "Client does not receive the invitation",
            "m1": "Our client has received no invitation e-mail for two hours."
        },
        "l0139": {
            "subject": "Estimated bill too high",
            "m1": "The estimated November bill seems too high compared with last month.",
            "m2": "Can you tell us the date of the last real STEG bill?"
        },
        "l0137": {
            "subject": "Assistant answers in English",
            "m1": "The assistant answers in English although the organisation’s language is French."
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/technicien.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "header": {
        "changeOrg": "Change organisation, current: {{name}}"
    },
    "tasks": {
        "title": "My tasks today",
        "stats": {
            "interventions_one": "intervention",
            "interventions_other": "interventions",
            "done_one": "completed",
            "done_other": "completed",
            "critical_one": "critical",
            "critical_other": "critical"
        },
        "severity": {
            "critical": "Critical",
            "major": "Major",
            "done": "Completed"
        },
        "titles": {
            "isolation": "Repair · insulation fault",
            "meters": "Meter check · site offline",
            "mnt": "Preventive maintenance (MNT)",
            "inverterCheck": "Inverter check",
            "meterReading": "Meter reading"
        },
        "addresses": {
            "korba": "Route de Menzel Bouzelfa, Korba",
            "hammamet": "Route touristique, Hammamet",
            "kelibia": "Rue de la Plage, Kélibia"
        },
        "doneAt": "Completed at {{time}} · checklist sent",
        "start": "Start the intervention",
        "resume": "Resume the intervention",
        "route": "Directions",
        "routeToast": "Directions to {{site}} ({{address}}) opened in your maps app.",
        "emptyTitle": "No tasks today",
        "emptyText": "Nothing is planned for you at {{org}} today."
    },
    "more": {
        "kicker": "Account and settings",
        "title": "More",
        "work": "Work",
        "myOrg": "My organisation",
        "change": "change",
        "done": "Completed interventions",
        "doneSub": "{{count}} this month",
        "doneMore": "Latest {{shown}} interventions shown out of {{count}} this month.",
        "availability": "My availability",
        "absent": "Away on {{date}}",
        "noAbsence": "No absence planned",
        "docs": "Technical documents",
        "docsSub": "Inverter sheets, diagrams",
        "app": "Application",
        "notifications": "Notifications",
        "notificationsSub": "Critical alarms and new tasks",
        "language": "Language",
        "offline": "Offline mode",
        "offlineSub": "Today's tasks downloaded at {{time}}",
        "help": "Help",
        "assistant": "AI assistant",
        "assistantSub": "Generated by AI · to be checked",
        "human": "Talk to a human",
        "humanSub": "STARK support, 08:00 – 18:00",
        "privacy": "Privacy",
        "logout": "Sign out",
        "version": "STARK Technician · version {{version}}"
    },
    "org": {
        "title": "Change organisation",
        "lead": "Your tasks, alarms and sites change with the chosen organisation.",
        "sub_one": "Technician · {{count}} organisation",
        "sub_other": "Technician · {{count}} organisations",
        "exploitant": "Operator",
        "today_one": "{{count}} intervention today",
        "today_other": "{{count}} interventions today",
        "noTask": "No task today",
        "critical_one": "{{count}} critical",
        "critical_other": "{{count}} critical",
        "invite": "New request: <b>{{name}}</b> invites you to join its team.",
        "refuse": "Decline",
        "accept": "Accept",
        "account": "My account",
        "sessions": "My sessions",
        "nav": "My account",
        "back": "Back to More",
        "switched": "Active organisation: {{name}}",
        "joined": "You joined {{name}}.",
        "declined": "Invitation from {{name}} declined."
    },
    "availability": {
        "reasons": {
            "leave": "Leave",
            "training": "Training",
            "other": "Other"
        },
        "none": "No absence planned",
        "date": "Absence date",
        "reason": "Reason",
        "add": "Add the absence",
        "added": "Absence added on {{date}}.",
        "removed": "Absence removed.",
        "remove": "Remove",
        "removeAria": "Remove the absence of {{date}}",
        "past": "Choose a date from today onwards"
    },
    "docs": {
        "inverters": "Inverter sheets",
        "diagrams": "Wiring diagrams",
        "checklist": "Maintenance checklist",
        "download": "Download",
        "downloaded": "{{name}} downloaded.",
        "placeholder": "Demonstration document (fictitious content)."
    },
    "notif": {
        "critical": {
            "title": "Critical alarms",
            "sub": "Immediate, even offline"
        },
        "tasks": {
            "title": "New tasks",
            "sub": "As soon as an intervention is assigned to you"
        }
    },
    "assistant": {
        "suggest1": "What does an insulation fault mean?",
        "suggest2": "What should I check on the inverter?",
        "question": "Your question",
        "placeholder": "Type your question…",
        "send": "Send",
        "typing": "The assistant is typing…",
        "log": "Conversation with the assistant",
        "suggestions": "Suggested questions",
        "answers": {
            "isolation": "An insulation fault means current is leaking to earth. Cut DC production before any work and measure the insulation resistance of each string.",
            "inverter": "On the inverter, check the indicator light, the fault code shown and the string voltages. Note them in the checklist before restarting anything.",
            "noAction": "I cannot command or change anything on the installation: I only answer. For human help, tap “Talk to a human”.",
            "fallback": "I do not have the answer to this question. Tap “Talk to a human”: STARK support will reply."
        }
    },
    "privacy": {
        "p1": "STARK only shows the sites of your active organisation and of your perimeter.",
        "p2": "Your positions and actions are recorded in your organisation's audit log.",
        "p3": "The AI assistant does not see other organisations' data and performs no technical action."
    },
    "sessions": {
        "places": {
            "korba": "Korba",
            "nabeul": "Nabeul"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/en/tickets.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"Tickets and alarms\",\"sub\":{\"admin\":\"Each alarm opens a ticket. The operator assigns it to a technician; you follow and comment.\",\"installateur\":\"Tickets about your installations: commissioning reservations, warranty and operator requests.\",\"exploitant\":\"Each alarm opens a ticket. Assign it to a technician of your team.\"},\"excelHint\":\"Formatted table, one sheet per site\",\"reportBtn\":\"+ Report a problem\",\"openBtn\":\"+ Open a ticket\",\"kpi\":{\"open\":\"Open\",\"openSub_one\":\"including {{count}} critical\",\"openSub_other\":\"including {{count}} critical\",\"unassigned\":\"Unassigned\",\"since\":\"for {{age}}\",\"none\":\"none\",\"inField\":\"In the field\",\"inFieldSub\":\"technician on site or scheduled\",\"resolved\":\"Resolved this month\",\"avg\":\"average time {{duration}}\"},\"tab\":{\"open\":\"Open\",\"unassigned\":\"Unassigned\",\"inProgress\":\"In progress\",\"resolved\":\"Resolved\",\"all\":\"All\"},\"tabEx\":{\"toAssign\":\"To assign\",\"assigned\":\"Assigned\",\"inProgress\":\"In progress\",\"waiting\":\"On hold\",\"resolved\":\"Resolved 7 d\"},\"tabsLabel\":\"Filter tickets\",\"search\":\"Search for a ticket or a site\",\"filter\":{\"site\":\"Site\",\"severity\":\"Severity\",\"exploitant\":\"Operator\",\"allSites\":\"All sites\",\"allSeverities\":\"All severities\",\"allExploitants\":\"All operators\"},\"col\":{\"severity\":\"Severity\",\"ticket\":\"Ticket\",\"site\":\"Site\",\"opened\":\"Opened\",\"status\":\"Status\",\"assignee\":\"Assigned to\",\"age\":\"Age\",\"technician\":\"Technician\",\"date\":\"Date\",\"reason\":\"Reason\"},\"openLink\":\"Open ›\",\"ago\":\"{{age}} ago\",\"toAssignLabel\":\"To assign\",\"aiRule\":\"The AI assistant can neither create nor close a critical ticket.\",\"warranty\":\"(warranty?)\",\"severity\":{\"critical\":\"Critical\",\"major\":\"Major\",\"minor\":\"Minor\",\"info\":\"Info\"},\"status\":{\"new\":\"Unassigned\",\"assigned\":\"Assigned\",\"in_progress\":\"In progress\",\"waiting\":\"On hold\",\"planned\":\"Intervention scheduled\",\"closed\":\"Resolved\"},\"statusEx\":{\"new\":\"New\",\"assigned\":\"Assigned\",\"in_progress\":\"In progress\",\"waiting\":\"On hold\",\"planned\":\"Scheduled\",\"closed\":\"Resolved\"},\"kind\":{\"autoAlarm\":\"automatic alarm\",\"noData\":\"no measurements\",\"meter\":\"meter\",\"request\":\"request\",\"dataCheck\":\"data check\",\"client\":\"customer\",\"manual\":\"report\"},\"kindEx\":{\"autoAlarm\":\"alarm\",\"noData\":\"alarm\",\"meter\":\"meter\",\"request\":\"request\",\"dataCheck\":\"data check\",\"client\":\"customer\",\"manual\":\"report\"},\"empty\":{\"title\":\"No tickets\",\"hint\":\"Change the filters or the tab to see other tickets.\"},\"csv\":{\"title\":\"Subject\"},\"detail\":{\"label\":\"Ticket details\",\"drawerTitle\":\"Ticket details\",\"none\":\"Select a ticket\",\"criticalRule\":\"The customer cannot close this ticket themselves (critical).\",\"closedOn\":\"Ticket closed on {{date}}.\"},\"tl\":{\"alarm\":\"Alarm received\",\"opened\":\"Ticket opened\",\"openedAuto\":\"Ticket opened automatically\",\"openedBy\":\"Ticket opened by {{name}}\",\"assigned\":\"Assigned to {{name}}\",\"started\":\"Taken over by {{name}}\",\"planned\":\"Intervention scheduled\",\"plannedFor\":\"Intervention planned on {{date}}\",\"waiting\":\"Put on hold\",\"closed\":\"Ticket closed\",\"unassigned\":\"Unassigned\",\"since\":\"for {{age}}\"},\"assign\":{\"to\":\"Assign to\",\"note\":\"Note for the technician\",\"submit\":\"Assign the ticket\",\"reassign\":\"Reassign the ticket\",\"placeholder\":\"Choose a technician\",\"error\":\"Choose a technician\",\"busy\":\"on a job, free at {{time}}\",\"free\":\"available\",\"done\":\"Ticket {{ref}} assigned to {{name}}.\"},\"hold\":{\"button\":\"Put on hold\",\"reason\":\"Waiting for a part or for access\",\"done\":\"Ticket {{ref}} put on hold.\"},\"close\":{\"button\":\"Close the ticket\",\"title\":\"Close the ticket\",\"resolution\":\"Resolution\",\"error\":\"Describe the resolution before closing\",\"submit\":\"Close\",\"done\":\"Ticket {{ref}} closed.\",\"criticalNote\":\"Critical ticket: closing is recorded in the audit log.\"},\"comment\":{\"title\":\"Comments\",\"none\":\"No comments yet.\",\"label\":\"Add a comment\",\"placeholder\":\"Write a comment…\",\"submit\":\"Comment\",\"error\":\"Enter a comment\",\"done\":\"Comment added.\"},\"create\":{\"titleReport\":\"Report a problem\",\"titleOpen\":\"Open a ticket\",\"sub\":\"A person creates the ticket; the AI assistant cannot.\",\"site\":\"Site\",\"sitePlaceholder\":\"Choose a site\",\"severity\":\"Severity\",\"subject\":\"Subject\",\"description\":\"Description\",\"descriptionHint\":\"What you observe, since when, and the impact.\",\"submitReport\":\"Report\",\"submitOpen\":\"Open the ticket\",\"done\":\"Ticket {{ref}} created.\",\"errors\":{\"site\":\"Choose a site\",\"severity\":\"Choose a severity\",\"title\":\"Enter the ticket subject\",\"description\":\"Describe the problem\"}},\"intTitle\":\"Interventions\",\"intSub\":{\"admin\":\"Technician interventions on your sites: scheduled, in progress and finished.\",\"exploitant\":\"Your team’s interventions: you schedule them and follow the technicians’ work.\"},\"intTab\":{\"upcoming\":\"Upcoming\",\"ongoing\":\"In progress\",\"done\":\"Finished\"},\"today\":\"Today\",\"toConfirm\":\"to be confirmed\",\"unassigned\":\"Unassigned\",\"intStatus\":{\"enroute\":\"On the way\",\"planned\":\"Scheduled\",\"toPlan\":\"To schedule\",\"done\":\"Finished\"},\"intEmpty\":\"No interventions\",\"intEmptyHint\":\"Nothing in this tab for now.\",\"report\":{\"title\":\"Intervention report\",\"detail\":\"Intervention details\",\"motif\":\"Reason\",\"finding\":\"Findings\",\"duration\":\"Time on site\",\"result\":\"Result\",\"slot\":\"Time slot\",\"noReportYet\":\"Report\",\"noReportHint\":\"Available once the intervention is closed.\",\"photos\":\"See the photos ({{count}})\",\"pdf\":\"Download the PDF\",\"photosTitle\":\"Intervention photos\",\"photoAlt\":\"Photo {{n}}\"},\"plan\":{\"plan\":\"Schedule…\",\"replan\":\"Reschedule…\",\"seeReport\":\"See details\",\"title\":\"Schedule the intervention\",\"date\":\"Date\",\"from\":\"Start\",\"to\":\"End\",\"submit\":\"Schedule\",\"done\":\"Intervention {{ref}} scheduled.\",\"errors\":{\"date\":\"Choose a date\",\"time\":\"Enter the time\",\"order\":\"The end time must be after the start time\"}},\"tech\":{\"alarmsTitle\":\"Alarms and tickets\",\"all\":\"All\",\"sev\":{\"critical\":\"Critical\",\"major\":\"Major\",\"minor\":\"Minor\"},\"filter\":\"Filter by severity\",\"sorted\":\"Sorted by severity, then by age · sites assigned to you\",\"empty\":\"No alarm to handle\",\"emptyHint\":\"New alarms from your sites appear here.\",\"take\":\"Take over\",\"taken\":\"Ticket {{ref}} taken over.\",\"openJob\":\"Open the intervention ›\",\"orgPicker\":\"Change organisation: {{org}}\"},\"techStatus\":{\"mine\":\"Assigned to you\",\"unassigned\":\"Unassigned\",\"new\":\"Unassigned\",\"assigned\":\"Assigned\",\"in_progress\":\"In progress\",\"waiting\":\"On hold\",\"planned\":\"Scheduled\",\"closed\":\"Closed\"},\"job\":{\"back\":\"My tasks\",\"state\":{\"planned\":\"Scheduled\",\"in_progress\":\"In progress\",\"closed\":\"Finished\"},\"duration\":\"Duration\",\"status\":\"Status\",\"maintenance\":\"Maintenance\",\"maintenanceTitle\":\"Preventive maintenance\",\"checklist\":\"Mandatory checklist\",\"required\":\"Required\",\"doneAt\":\"Done at {{time}}\",\"photos\":\"Photos\",\"photosCount\":\"{{n}} of {{min}} minimum\",\"addPhoto\":\"+ Photo\",\"parts\":\"Parts used\",\"noParts\":\"No part used.\",\"addPart\":\"+ Add a part\",\"less\":\"Fewer: {{part}}\",\"more\":\"More: {{part}}\",\"partAdded\":\"{{part}} added.\",\"report\":\"Report\",\"errors\":{\"report\":\"Write the report before closing\"},\"reassign\":\"Request a reassignment\",\"reassignSub\":\"The operator is notified and picks another technician.\",\"reassignReason\":\"Reason\",\"reassignSubmit\":\"Send the request\",\"reassignDone\":\"Reassignment request sent to the operator.\",\"reassignSent\":\"Reassignment requested: the operator has been notified.\",\"close\":\"Close the intervention\",\"hintChecklist_one\":\"Complete the checklist ({{count}} item left) to close.\",\"hintChecklist_other\":\"Complete the checklist ({{count}} items left) to close.\",\"hintPhotos_one\":\"Add {{count}} more photo to close.\",\"hintPhotos_other\":\"Add {{count}} more photos to close.\",\"hintReady\":\"All set: you can close.\",\"start\":\"Start the intervention\",\"started\":\"Intervention started.\",\"closedToast\":\"Intervention closed. The ticket is resolved.\",\"closedAt\":\"Intervention closed at {{time}}.\",\"notFound\":\"Intervention not found\",\"durationFmt\":\"{{h}} h {{m}}\"},\"age\":{\"dh\":\"{{d}} d {{h}} h\",\"d\":\"{{d}} d\",\"hm\":\"{{h}} h {{m}}\",\"m\":\"{{m}} min\"},\"fx\":{\"isolation\":\"Inverter insulation fault\",\"offline\":\"Site offline\",\"highVoltage\":\"High grid voltage\",\"estimatedRepeated\":\"Repeated estimated values\",\"estimatedBill\":\"Question about the estimated bill\",\"phase3\":\"Phase 3 not responding\",\"commissioning\":\"Commissioning to finish\",\"lowProduction\":\"Production drop\",\"meterOffline\":\"Meter disconnected\",\"inverterRestart\":\"Inverter restarted\",\"cleaning\":\"Panel cleaning\",\"safetyStop\":\"Inverter in safety shutdown\",\"noMeasure\":\"No measurements received\",\"gridHigh\":\"Grid voltage above the threshold\",\"waitingPart\":\"Waiting for a part\",\"resolved\":\"Problem resolved\",\"gateway\":\"Gateway\",\"meter\":\"Meter\",\"fourSources\":\"4 sources\",\"megohmmeter\":\"Bring the megohmmeter.\",\"maintenance\":\"Maintenance\",\"photoNew\":\"Photo added\",\"photoPanels\":\"Photo of the panels\",\"photoInverter\":\"Photo of the inverter\",\"offlineGateway\":\"Site offline · gateway\",\"endCommissioning\":\"End of commissioning\",\"cleaningCheck\":\"Panel cleaning and connector check\",\"dustConnectors\":\"Heavy dust, 2 MC4 connectors tightened\",\"prodUp\":\"Production +6% the next day\",\"gatewayReset\":\"Gateway restart\",\"gatewayFound\":\"Gateway stuck, power restored\",\"dataBack\":\"Measurements back within one hour\",\"meterReplace\":\"Meter replacement\",\"meterFound\":\"Faulty meter\",\"readingsOk\":\"Readings in line\",\"inverterCheck\":\"Inverter check\",\"inverterFound\":\"Clogged fan cleaned\",\"noFault\":\"No fault after the check\",\"c\":{\"cutInverter\":\"Switch off the inverter and the DC isolator\",\"measureIso\":\"Measure the insulation of each string\",\"chain2\":\"String 2: 0.3 MΩ\",\"inspect\":\"Inspect connectors and cables\",\"defectFound\":\"Fault found\",\"replace\":\"Replace the faulty part\",\"mc4\":\"MC4 connector\",\"remeasure\":\"Measure again (≥ 1 MΩ)\",\"restart\":\"Restart and check production\",\"powerGateway\":\"Check the gateway power supply\",\"checkRouter\":\"Check the router and the connection\",\"restartGateway\":\"Restart the gateway\",\"checkUplink\":\"Check that measurements come back\",\"confirmData\":\"Confirm recovery with the operator\",\"visual\":\"Visual check of the panels\",\"clean\":\"Clean the panels\",\"torque\":\"Check connector tightness\",\"logs\":\"Read the inverter logs\"},\"p\":{\"mc4\":\"MC4 connector (pair)\",\"fuse\":\"10 A fuse\",\"cable\":\"Solar cable 6 mm² (m)\",\"spd\":\"DC surge protector\",\"breaker\":\"DC breaker\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/admin.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"head\":{\"p1\":\"P1\",\"w7\":\"W7\",\"p2\":\"P2\"},\"dash\":{\"greeting\":\"Bonjour {{name}},\",\"sub\":\"Voici la performance de vos {{count}} installations aujourd'hui.\",\"kpi\":{\"prod\":\"Production aujourd’hui\",\"auto\":\"Autoconsommation\",\"inj\":\"Injection réseau\",\"steg\":\"Complément STEG\"},\"vsYesterday\":\"{{arrow}} {{pct}} % vs hier\",\"atTime\":\"à {{time}}\",\"autoRate\":\"Taux d’autoconsommation {{pct}} %\",\"surplus\":\"surplus envoyé au réseau\",\"coverRate\":\"Taux de couverture {{pct}} %\",\"evolution\":\"Évolution énergétique\",\"periodsLabel\":\"Période du graphique\",\"periods\":{\"day\":\"Jour\",\"week\":\"Semaine\",\"month\":\"Mois\",\"year\":\"Année\",\"custom\":\"Personnalisé\"},\"from\":\"Du\",\"to\":\"Au\",\"seriesProd\":\"Production\",\"seriesCons\":\"Consommation\",\"seriesAuto\":\"Autoconsommation\",\"chartAria\":{\"day\":\"Courbe du jour par quart d'heure jusqu'à 14 h 45, tous sites\",\"week\":\"Courbe des 7 derniers jours, tous sites\",\"month\":\"Courbe des 30 derniers jours, tous sites\",\"year\":\"Courbe des 12 derniers mois, tous sites\",\"custom\":\"Courbe de la période choisie, tous sites\"},\"now\":\"maintenant\",\"chartNote\":{\"day\":\"kWh par quart d'heure · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)\",\"days\":\"kWh par jour · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)\",\"months\":\"kWh par mois · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)\"},\"cover\":{\"title\":\"Couverture de la consommation\",\"center\":\"couverture\",\"aria\":\"{{solar}} % de la consommation couverte par le solaire, {{steg}} % par la STEG\"},\"alerts\":{\"title\":\"Alertes récentes\",\"seeAll\":\"Voir tout →\",\"missing\":\"Données manquantes\",\"missingSub\":\"Villa Hammamet · depuis 11:35\",\"attention\":\"Attention\",\"critical\":\"Alarme critique onduleur\",\"criticalSub\":\"Maison Korba · défaut d’isolement\",\"criticalBadge\":\"Critique\",\"commissioning\":\"Mise en service en cours\",\"commissioningSub\":\"Kiosque Soliman · mesures partielles\",\"info\":\"Info\"},\"sites\":{\"title\":\"Mes sites\",\"seeAll\":\"Voir tous →\",\"ok\":\"En service\",\"fault\":\"En défaut\",\"detail\":\"{{kwc}} kWc · {{kwh}} kWh\"},\"quality\":{\"title\":\"Qualité des données\",\"of30\":\"de mesures reçues sur 30 jours\",\"detail\":\"1 site avec données manquantes · 1 site avec valeurs estimées\"},\"assistant\":{\"title\":\"Assistant IA\",\"sub\":\"Posez vos questions sur vos sites, vos tickets ou vos factures estimées.\",\"cta\":\"▸ Discuter maintenant\",\"footer\":\"✦ Généré par IA · À vérifier avant toute décision\"}},\"users\":{\"invite\":\"+ Inviter un utilisateur\",\"searchLabel\":\"Rechercher un utilisateur\",\"searchPlaceholder\":\"Rechercher un nom, un e-mail…\",\"filtersLabel\":\"Filtrer par rôle\",\"chips\":{\"all\":\"Tous\",\"exploitant\":\"Exploitants\",\"installateur\":\"Installateurs\",\"technicien\":\"Techniciens\",\"client\":\"Clients\",\"invited\":\"Invitations\"},\"col\":{\"user\":\"Utilisateur\",\"role\":\"Rôle\",\"attached\":\"Rattaché à\",\"state\":\"État\",\"lastLogin\":\"Dernière connexion\",\"actions\":\"Actions\"},\"status\":{\"active\":\"Actif\",\"invited\":\"Invitation en attente\",\"disabled\":\"Désactivé\"},\"justNow\":\"à l’instant\",\"never\":\"jamais\",\"act\":{\"disable\":\"Désactiver\",\"enable\":\"Réactiver\",\"resend\":\"Renvoyer\",\"remove\":\"Retirer\",\"none\":\"—\",\"for\":\"{{action}} : {{name}}\"},\"toast\":{\"invited\":\"Invitation envoyée à {{email}}.\",\"invitedExisting\":\"Invitation envoyée à {{email}} : ce technicien garde son compte existant.\",\"resent\":\"Invitation renvoyée à {{email}}.\",\"disabled\":\"Accès de {{name}} désactivé.\",\"enabled\":\"Accès de {{name}} réactivé.\",\"removed\":\"{{name}} a été retiré de votre entreprise.\"},\"confirm\":{\"disableTitle\":\"Désactiver {{name}} ?\",\"disableBody\":\"{{name}} ne pourra plus se connecter. Vous pourrez réactiver l’accès à tout moment.\",\"removeTitle\":\"Retirer {{name}} ?\",\"removeBody\":\"{{name}} sera retiré de votre entreprise. Son historique reste dans le journal d’audit.\"},\"drawer\":{\"title\":\"Inviter un utilisateur\",\"email\":\"Adresse e-mail\",\"knownElsewhere\":\"Ce technicien travaille déjà pour une autre entreprise. Il recevra une invitation à rejoindre Cap Bon Énergie, sans créer de nouveau compte.\",\"firstName\":\"Prénom\",\"lastName\":\"Nom\",\"role\":\"Rôle\",\"attached\":\"Rattaché à\",\"cancel\":\"Annuler\",\"send\":\"Envoyer l'invitation\",\"alreadyMember\":\"Cette adresse appartient déjà à un utilisateur de votre entreprise.\",\"attachedRequired\":\"Choisissez un rattachement\",\"adminSelf\":\"Sana Ferchichi (Admin client)\"},\"roleNames\":{\"exploitant\":\"Exploitant\",\"installateur\":\"Installateur\",\"technicien\":\"Technicien\",\"client\":\"Client\",\"admin\":\"Admin client\"},\"attachedOption\":\"{{name}} ({{role}})\",\"audit\":{\"invite\":\"Invitation envoyée à {{email}} ({{role}})\",\"disable\":\"Accès désactivé\",\"enable\":\"Accès réactivé\",\"remove\":\"Utilisateur retiré\",\"resend\":\"Invitation renvoyée à {{email}}\",\"objUser\":\"Utilisateur\"}},\"ai\":{\"sub\":\"Réglez l’assistant IA pour votre entreprise. Certaines règles sont fixées par STARK et ne peuvent pas être changées.\",\"stats\":{\"questions\":\"Questions ce mois\",\"questionsSub\":\"par {{count}} utilisateurs\",\"handed\":\"Transmises à un humain\",\"handedSub\":\"{{pct}} % des conversations\",\"refused\":\"Clients ayant refusé l’IA\",\"refusedSub\":\"sur {{count}} clients\"},\"access\":{\"title\":\"Accès à l’assistant\",\"enabled\":\"Assistant activé\",\"enabledSub\":\"Pour toute l’organisation\",\"admin\":\"Admin client\",\"adminSub\":\"Vous\",\"exploitant\":\"Exploitants\",\"exploitantSub\":\"Med Trabelsi, Ines Gharsalli\",\"technicien\":\"Techniciens\",\"technicienSub\":\"Dans l’application mobile\",\"installateur\":\"Installateurs\",\"installateurSub\":\"Anis Bouzid\",\"client\":\"Clients finaux\",\"clientSub\":\"Chaque client peut refuser l’IA dans son compte\",\"disabledHint\":\"Activez l’assistant pour régler les accès par rôle.\"},\"fixed\":{\"title\":\"Règles fixes\",\"imposed\":\"Imposé par STARK\",\"generated\":\"Mention « Généré par IA » sur chaque réponse\",\"verify\":\"Rappel « À vérifier avant toute décision »\",\"human\":\"Bouton « Parler à un humain » toujours visible\",\"noAction\":\"Aucune action technique par l’IA\",\"noActionSub\":\"Elle ne crée, ne modifie et ne ferme rien\"},\"reads\":{\"title\":\"Ce que l’IA peut lire\",\"only\":\"Uniquement les données de Cap Bon Énergie\",\"i1\":\"Mesures et bilans de vos 7 sites\",\"i2\":\"Tickets, interventions et planning\",\"i3\":\"Factures estimées\",\"i4\":\"Jamais les données d’une autre entreprise\",\"recent\":\"Voir les conversations récentes\"},\"lang\":{\"title\":\"Langue des réponses\",\"group\":\"Langue des réponses de l’IA\",\"hint\":\"Par défaut, l’IA répond dans la langue de l’utilisateur.\"},\"toast\":{\"on\":\"« {{label}} » activé.\",\"off\":\"« {{label}} » désactivé.\",\"lang\":\"Langue des réponses : {{lang}}.\"},\"audit\":{\"object\":\"IA de mon organisation\",\"toggle\":\"{{label}} : {{from}} → {{to}}\",\"on\":\"activé\",\"off\":\"désactivé\",\"lang\":\"Langue des réponses : {{lang}}\"},\"drawer\":{\"title\":\"Conversations récentes\",\"sub\":\"Questions posées à l’assistant par vos utilisateurs.\",\"handed\":\"Transmise à un humain\",\"by\":\"{{name}} · {{when}}\",\"empty\":\"Aucune conversation récente.\",\"conv\":{\"c1q\":\"Quelle est la production de Résidence Nabeul Centre aujourd’hui ?\",\"c1a\":\"Résidence Nabeul Centre a produit 58,2 kWh à 14:47, soit 6 % de plus qu’hier.\",\"c2q\":\"Pourquoi Villa Hammamet n’envoie plus de mesures ?\",\"c2a\":\"Aucune mesure n’a été reçue depuis 11:35. Une intervention est prévue aujourd’hui à 14:00.\",\"c3q\":\"Peux-tu fermer le ticket de Maison Korba ?\",\"c3a\":\"Je ne peux effectuer aucune action technique. Un humain de l’équipe STARK va vous répondre.\",\"c4q\":\"Quelle est ma facture STEG estimée de novembre ?\",\"c4a\":\"Votre facture estimée de novembre est prête dans « Factures à valider ».\"}}},\"org\":{\"trialBadge\":\"Essai gratuit\",\"activeBadge\":\"Compte actif\",\"readOnlyBadge\":\"Lecture seule\",\"suspendedBadge\":\"Compte suspendu\",\"daysLeft_one\":\"jour restant\",\"daysLeft_other\":\"jours restants\",\"daysLeft_zero\":\"jour restant\",\"elapsed\":\"{{done}} jours écoulés sur {{total}}\",\"heroTrialDay\":\"Votre essai se termine demain, le {{date}}\",\"heroTrialToday\":\"Votre essai se termine aujourd’hui, le {{date}}\",\"heroTrialDays\":\"Votre essai se termine dans {{count}} jours, le {{date}}\",\"heroTrialBody\":\"Pour continuer à créer et modifier, demandez l'activation de votre compte à STARK. L'activation est faite par l'équipe STARK, aucun paiement ne se fait sur la plateforme.\",\"heroReadOnly\":\"Votre compte est en lecture seule\",\"heroReadOnlyBody\":\"Votre essai de 15 jours est terminé. Vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut : écrivez à l’équipe STARK pour demander l’activation.\",\"heroActive\":\"Votre compte est actif\",\"heroActiveBody\":\"Toutes les fonctions sont disponibles. Seule l’équipe STARK peut changer le statut de votre organisation.\",\"heroSuspended\":\"L’accès de votre entreprise est suspendu\",\"heroSuspendedBody\":\"Contactez STARK pour connaître le motif et réactiver votre accès. Seule l’équipe STARK peut changer ce statut.\",\"how\":{\"title\":\"Comment activer mon compte ?\",\"s1\":\"Contactez l'équipe STARK par e-mail ou par téléphone.\",\"s2\":\"STARK vous indique les modalités et confirme votre activation.\",\"s3\":\"Votre statut passe à « Actif » : toutes les fonctions restent disponibles.\",\"write\":\"Écrire à STARK\",\"phone\":\"+216 71 000 000\",\"hours\":\"support@stark.tn · du lundi au vendredi, 8:30 – 17:30\",\"toConfirm\":\"(coordonnées à confirmer)\",\"active\":\"Votre compte est déjà actif : rien à faire. Pour toute question, contactez l’équipe STARK.\"},\"after\":{\"title\":\"Et si l'essai se termine ?\",\"pre\":\"Votre compte passe en\",\"bold\":\"lecture seule\",\"post\":\": vos sites, mesures et historiques restent visibles, mais les boutons créer, modifier et supprimer sont désactivés.\",\"example\":\"Exemple :\",\"addSite\":\"+ Ajouter un site\"},\"company\":{\"title\":\"Mon entreprise\",\"legal\":\"Raison sociale\",\"legalValue\":\"Cap Bon Énergie SARL · B2B\",\"taxId\":\"Matricule fiscal\",\"address\":\"Adresse\",\"addressValue\":\"Rue Habib Bourguiba, Nabeul\",\"trial\":\"Essai\",\"trialValue\":\"du {{from}} au {{to}}\",\"usage\":\"Usage\",\"usageValue\":\"{{sites}} sites · {{users}} utilisateurs\",\"status\":\"Statut\"}},\"lang\":{\"title\":\"Langues et sens d'écriture\",\"intro\":\"Trois langues : français (par défaut), العربية (de droite à gauche) et English. Chaque utilisateur choisit sa langue ; tout l'écran bascule sans recharger la page.\",\"switcher\":\"Sélecteur de langue ·\",\"desktopBar\":\"Barre du haut (bureau)\",\"listLabel\":\"Langue\",\"arabicRtl\":\"Arabe · RTL\",\"english\":\"Anglais\",\"mobileLogin\":\"Page de connexion et mobile\",\"ownLanguage\":\"Chaque langue est écrite dans sa propre langue, pour que l'utilisateur la reconnaisse. Le choix est enregistré dans « Mon compte ». À la première visite, la langue du navigateur est proposée.\",\"previewLabel\":\"Aperçu en arabe (de droite à gauche)\",\"rulesTitle\":\"Règles pour l'équipe front-end\",\"rules\":{\"r1\":{\"t\":\"Aucun texte en dur\",\"d\":\"Tous les libellés viennent de fichiers de traduction (fr, ar, en) par clé, y compris les messages d’erreur, toasts et e-mails.\"},\"r2\":{\"t\":\"Sens de lecture\",\"d\":\"En arabe, la page passe en dir=\\\"rtl\\\" : menu à droite, colonnes et boutons inversés. Utiliser les propriétés logiques (margin-inline, inset-inline-end).\"},\"r3\":{\"t\":\"Icônes\",\"d\":\"Les flèches, chevrons et « Période précédente / suivante » sont inversés en RTL. Le logo, les icônes de statut et les graphiques ne le sont pas.\"},\"r4\":{\"t\":\"Graphiques\",\"d\":\"L’axe du temps reste de gauche à droite dans toutes les langues ; seuls les titres, légendes et infobulles sont traduits.\"},\"r5\":{\"t\":\"Nombres et unités\",\"d\":\"Chiffres 0-9 dans les trois langues. Format 1 234,5 kWh en français et en arabe, 1,234.5 kWh en anglais. Les valeurs avec unité restent isolées en LTR.\"},\"r6\":{\"t\":\"Dates et heures\",\"d\":\"Format JJ/MM/AAAA en français et en arabe, fuseau Africa/Tunis. Noms des jours et des mois traduits.\"},\"r7\":{\"t\":\"Polices\",\"d\":\"Inter pour le français et l’anglais, Noto Sans Arabic pour l’arabe. Prévoir des textes 30 % plus longs (anglais/arabe) sans couper les boutons.\"},\"r8\":{\"t\":\"Assistant IA\",\"d\":\"L’assistant répond dans la langue choisie. Les badges « Généré par IA » et « À vérifier avant toute décision » sont traduits.\"}},\"preview\":{\"nav\":\"القائمة\",\"dashboard\":\"لوحة القيادة\",\"energy\":\"الطاقة\",\"sites\":\"المواقع\",\"users\":\"المستخدمون\",\"org\":\"مؤسستي\",\"hello\":\"مرحبًا سناء،\",\"langName\":\"العربية ▾\",\"prod\":\"الإنتاج\",\"self\":\"الاستهلاك الذاتي\",\"inj\":\"الحقن في الشبكة\",\"steg\":\"تكملة الستاغ\",\"chartTitle\":\"الإنتاج والاستهلاك · 7 أيام\",\"chartLink\":\"‹ الطاقة\"},\"pick\":\"Langue choisie : {{lang}}\"},\"expert\":{\"title\":\"Mode expert\",\"intro\":\"Un interrupteur dans la barre du haut, comme la bêta d'OVHcloud. Le mode simple reste le mode par défaut ; le choix est gardé pour chaque utilisateur. Le mode expert ajoute seulement des éléments, il n'en retire aucun.\",\"s1\":\"1 · Interrupteur « Mode expert »\",\"off\":\"Désactivé (par défaut)\",\"on\":\"Activé\",\"onLabel\":\"Mode expert activé\",\"phone\":\"Téléphone : dans le menu de l'avatar\",\"feedbackLink\":\"Donner mon avis sur la bêta\",\"violetLine\":\"En mode expert, une fine ligne violette sous l'en-tête rappelle le mode, avec le lien d'avis. Le Client final ne voit jamais l'interrupteur.\",\"s2\":\"2 · Première activation\",\"dlgBody1\":\"Le mode expert ajoute l'Explorateur de données et des détails techniques sur les pages d'énergie : valeurs brutes, tension et courant par phase, heure de la dernière mesure.\",\"dlgBody2\":\"Rien ne change dans vos données ni vos réglages, et vous pouvez revenir au mode simple à tout moment.\",\"stay\":\"Rester en mode simple\",\"enable\":\"Activer le mode expert\",\"s3\":\"3 · Avis sur la bêta\",\"fbTitle\":\"Votre avis sur le mode expert\",\"fbLabel\":\"Qu'est-ce qui vous aide ou vous gêne ?\",\"fbSample\":\"Pouvoir comparer deux phases sur la même courbe est très utile.\",\"fbCancel\":\"Annuler\",\"fbSend\":\"Envoyer\",\"fbThanks\":\"✓ Merci pour votre avis\",\"fbEmpty\":\"Écrivez quelques mots avant d’envoyer.\",\"s4\":\"4 · Ajouts sur les pages d'énergie\",\"techDetails\":\"Détails techniques\",\"openExplorer\":\"∿ Ouvrir dans l'explorateur\",\"lastMeasure\":\"Dernière mesure : 07/12/2026 11:35 · Villa Hammamet\",\"pProduced\":\"Puissance produite\",\"pConsumed\":\"Puissance consommée\",\"thPhase\":\"Phase\",\"thVoltage\":\"Tension\",\"thCurrent\":\"Courant\",\"thActive\":\"Puissance active\",\"thPf\":\"Facteur de puissance\",\"phase\":\"Phase {{n}}\",\"s5\":\"5 · Nouvelle entrée de menu\",\"menuOrg\":\"Mon organisation\",\"menuExplorer\":\"Explorateur de données\",\"menuNote\":\"Visible seulement en mode expert, pour Super Admin, Admin client, Exploitant, Installateur et Technicien.\",\"rulesTitle\":\"Règles de l'explorateur\",\"rules\":{\"r1\":{\"t\":\"Le navigateur ne lit jamais la base\",\"d\":\"Pas de client InfluxDB ni de requête Flux dans l’application : tout passe par le service énergie du backend, en lecture seule.\"},\"r2\":{\"t\":\"Des noms métier seulement\",\"d\":\"L’écran affiche puissance, énergie, tension, courant… jamais les noms techniques des mesures ou des champs.\"},\"r3\":{\"t\":\"Aucune zone de requête libre\",\"d\":\"L’utilisateur choisit dans des listes limitées à son périmètre : une entreprise ne lit jamais les données d’une autre.\"},\"r4\":{\"t\":\"6 courbes, 2 unités\",\"d\":\"Au-delà, les cases sont désactivées avec une explication. Deux axes Y au maximum (par exemple kW et V).\"},\"r5\":{\"t\":\"Les trous restent visibles\",\"d\":\"Une mesure manquante n’est jamais remplacée par zéro : zone hachurée et badge « Données manquantes » au-delà de 5 %.\"},\"r6\":{\"t\":\"Lien partageable\",\"d\":\"Tous les choix sont dans l’adresse : « Copier le lien » rouvre exactement la même vue.\"},\"r7\":{\"t\":\"Lecture seule\",\"d\":\"« Exporter CSV » reste possible ; « Enregistrer la vue » est désactivé avec « Compte en lecture seule ».\"},\"r8\":{\"t\":\"Retour au mode simple\",\"d\":\"Depuis l’explorateur, l’utilisateur revient à son tableau de bord ; aucune donnée ni aucun réglage ne change.\"}}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/assistant.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "Assistant STARK",
    "sub": "{{org}} · vos {{count}} sites",
    "status": "Répond en quelques secondes",
    "close": "Fermer l’assistant",
    "conversation": "Conversation avec l’assistant",
    "day": "Aujourd’hui, 21:36",
    "typing": "L’assistant écrit…",
    "inputLabel": "Votre question",
    "inputPlaceholder": "Écrivez votre question…",
    "send": "Envoyer",
    "disclaimer": "L’assistant ne fait aucune action à votre place et ne voit que les données de votre entreprise.",
    "refuse": "Je ne souhaite pas utiliser l’assistant",
    "refusedTitle": "Assistant désactivé pour votre compte",
    "refusedBody": "Aucune question n’est envoyée à l’IA. Vous pouvez la réactiver à tout moment, ou parler à un humain.",
    "reenable": "Réactiver l’assistant",
    "refusedToast": "Assistant désactivé : plus aucune question n’est envoyée à l’IA.",
    "enabledToast": "Assistant réactivé.",
    "seed": {
        "q1": "Quels sites ont produit moins que prévu cette semaine ?",
        "q2": "Crée un ticket pour Korba.",
        "redacted": "[message masqué : il contenait un nom technique]"
    },
    "suggest": {
        "bills": "Factures à valider ce mois ?",
        "tomorrow": "Interventions de demain"
    },
    "answers": {
        "underproduction": {
            "intro": "Deux sites sont en dessous de leur production habituelle (30/11 – 06/12) :",
            "korba": "Alarme critique onduleur depuis 12:33 (défaut d’isolement).",
            "missing": "Données manquantes",
            "villa": "Aucune mesure depuis 11:35 : la production manquante n’est pas comptée.",
            "open": "Ouvrir Villa Hammamet ›"
        },
        "ticket": {
            "text1": "Je ne peux pas créer de ticket moi-même. Un ticket existe déjà :",
            "text2": ", critique, non affecté depuis 2 h 14.",
            "see": "Voir le ticket",
            "warn": "Prévenir l’exploitant",
            "warned": "L’exploitant est prévenu du ticket TK-2026-1042."
        },
        "bills": {
            "text": "5 factures estimées de novembre sont prêtes à être validées par votre équipe.",
            "open": "Ouvrir les factures à valider ›"
        },
        "tomorrow": {
            "text": "Aucune intervention de maintenance n’est planifiée demain (mar. 08/12). La prochaine date au planning est la mise en service de Kiosque Soliman, mercredi 09/12.",
            "open": "Ouvrir le planning ›"
        },
        "status": {
            "text": "Aujourd’hui : {{ok}} en service, {{fault}} en défaut, {{offline}} hors ligne, {{commissioning}} en mise en service.",
            "open": "Ouvrir la liste des sites ›"
        },
        "noAction": "Je ne peux effectuer aucune action technique ni modifier vos données : je peux seulement vous renseigner. Pour agir, utilisez les écrans de STARK ou parlez à un humain.",
        "technical": "Je n’affiche jamais de noms de bases de données ni de requêtes. Posez votre question en langage courant.",
        "human": "Pour parler à l’équipe STARK, utilisez le bouton « Parler à un humain » en haut de cette fenêtre.",
        "fallback": "Je n’ai pas assez d’éléments fiables pour répondre à cette question. Reformulez-la, ou parlez à un humain."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/bills.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"Factures estimées à valider\",\"tag\":\"P2\",\"sub\":{\"admin\":\"Estimations de vos clients. Vérifiez le détail puis validez ou rejetez.\",\"exploitant\":\"Estimations des sites de votre périmètre. Vous pouvez aussi saisir un REPORT pour un client.\",\"superAdmin\":\"Estimations de toutes les organisations de la plateforme.\"},\"filter\":{\"label\":\"Filtrer les estimations\",\"all\":\"Toutes\",\"todo\":\"À valider\",\"missing\":\"Données manquantes\",\"done\":\"Validées\"},\"table\":{\"caption\":\"Factures estimées à valider\",\"client\":\"Client\",\"site\":\"Site\",\"org\":\"Organisation\",\"period\":\"Période\",\"amount\":\"Montant TTC\",\"status\":\"État\",\"complete\":\"Données complètes\",\"at\":\"Calculée le\",\"open\":\"Ouvrir l’estimation de {{client}}, {{period}}\",\"emptyTitle\":\"Aucune estimation pour ce filtre\",\"emptyHint\":\"Essayez « Toutes » pour revoir toute la liste.\"},\"incomplete\":\"Montant incomplet\",\"status\":{\"provisional\":\"◷ Calcul provisoire\",\"validated\":\"✓ Estimation validée\",\"compared\":\"⚖ Comparée à la facture réelle\"},\"yes\":\"✓ Oui\",\"no\":\"⚠ Non\",\"footnote\":\"Montants calculés avec la grille d’exemple EX-2026.1 (tarifs fictifs). Une estimation avec des mesures manquantes n’a pas de montant et ne peut pas être validée.\",\"drawer\":{\"aria\":\"Détail de l’estimation\",\"readOnly\":\"Lecture seule\",\"missingBadge\":\"⚠ Données manquantes\",\"estimation\":\"ESTIMATION\",\"taxIncl\":\"Toutes taxes comprises (TTC)\",\"missingSub\":\"Des mesures manquent : aucun montant n’est calculé avec des zéros.\",\"rejection\":\"Rejetée par {{by}} le {{date}} : « {{reason}} »\",\"rejectionYou\":\"Rejetée par vous, à l’instant : « {{reason}} »\",\"real\":\"Facture réelle saisie par le client :\",\"kpi\":{\"import\":\"Énergie importée\",\"importSub\":\"Achetée au réseau\",\"inject\":\"Énergie injectée\",\"injectSub\":\"Envoyée au réseau\",\"partial\":\"Partiel : {{cov}}\",\"credit\":\"Crédit disponible\",\"creditSub\":\"REPORT {{rep}} + injection\",\"net\":\"Nette facturable\",\"netSub\":\"max(import − crédit, 0)\",\"notComputed\":\"Non calculé\",\"missingSub\":\"⚠ Données manquantes\"},\"detail\":\"Détail du calcul\",\"detailSub\":\"· grille {{grid}} (exemple fictif) · en vigueur depuis le {{since}}\",\"line\":{\"import\":\"Énergie importée\",\"report\":\"REPORT validé\",\"inject\":\"Énergie injectée\",\"net\":\"Énergie nette facturable\",\"netRule\":\"max(importée − crédit, 0)\",\"tranche\":\"Tranche {{n}} · de {{from}} à {{to}} kWh\",\"trancheLast\":\"Tranche {{n}} · au-delà de {{from}} kWh\",\"trancheCalc\":\"{{kwh}} × {{price}} / kWh\",\"fixed\":\"Redevance fixe (exemple)\",\"meter\":\"Location du compteur (exemple)\",\"tax\":\"Taxe locale (exemple) · {{rate}} / kWh\",\"subtotal\":\"Sous-total hors taxes\",\"vat\":\"TVA (exemple) {{rate}} %\",\"total\":\"Total estimé TTC\",\"transfer\":\"REPORT à transférer\",\"transferRule\":\"max(crédit − importée, 0) · reporté sur la période suivante\"},\"notComputedTitle\":\"Le détail n’est pas calculé : il manque des mesures sur cette période.\",\"gap\":\"Sans mesure du {{from}} au {{to}}\",\"cov\":\"{{measured}} jours mesurés sur {{total}}\",\"reject\":\"⊘ Rejeter\",\"validate\":\"✓ Valider l’estimation\",\"cannotValidate\":\"Validation impossible : des mesures manquent sur cette période.\",\"rejectLabel\":\"Motif du rejet (obligatoire)\",\"rejectError\":\"Écrivez le motif du rejet.\",\"cancel\":\"Annuler\",\"confirmReject\":\"Confirmer le rejet\",\"validatedBy\":\"✓ Validée par {{by}}\",\"by\":\"{{name}} le {{date}}\",\"byYou\":\"vous, à l’instant\"},\"rep\":{\"title\":\"Historique du REPORT\",\"addForClient\":\"+ Saisir un REPORT pour le client\",\"bill\":\"Facture du {{from}} au {{to}}\",\"version\":\"Version {{n}}\",\"none\":\"Aucun REPORT\",\"empty\":\"Aucun REPORT enregistré pour ce site.\",\"st\":{\"pending\":\"◷ En attente de validation\",\"validated\":\"✓ Validé\",\"rejected\":\"✕ Refusé\",\"todo\":\"◷ À saisir\"},\"by\":{\"client\":\"Saisi par {{name}} le {{date}}\",\"clientProof\":\"Saisi par {{name}} le {{date}} · justificatif joint\",\"exploitant\":\"Saisi par l’exploitant {{name}} le {{date}} · « {{note}} »\",\"replaces\":\"Version {{v}} ({{kwh}}) remplacée le {{date}} · conservée dans l’historique\",\"pending\":\"Correction envoyée par {{name}} le {{date}} · la version {{v}} ({{kwh}}) reste utilisée en attendant\",\"pendingFirst\":\"Envoyé par {{name}} le {{date}} · pas encore compté dans le crédit\",\"justNow\":\"Validé à l’instant · remplace la version {{v}} ({{kwh}})\",\"justNowFirst\":\"Validé à l’instant\",\"rejected\":\"Refusé par {{by}} le {{date}} : « {{reason}} »\",\"todoHint\":\"Le crédit de nov.–déc. ne compte que l’injection.\"},\"validate\":\"✓ Valider ce REPORT\",\"refuse\":\"Refuser…\",\"refuseHint\":\"Un refus demande un motif, envoyé au client.\",\"refuseLabel\":\"Motif du refus (obligatoire)\",\"refuseError\":\"Écrivez le motif du refus.\",\"refuseCancel\":\"Annuler\",\"refuseConfirm\":\"Confirmer le refus\"},\"addModal\":{\"title\":\"Saisir un REPORT pour le client\",\"hint\":\"Ce REPORT est validé immédiatement et compté dans le crédit de la période suivante. Le client voit qu’il a été saisi par l’exploitant, avec votre motif.\",\"kwh\":\"Valeur du REPORT (kWh)\",\"start\":\"Début de la période\",\"end\":\"Fin de la période\",\"note\":\"Motif de la saisie (obligatoire)\",\"noteHint\":\"Exemple : cliente sans accès internet, facture lue au téléphone.\"},\"toast\":{\"validated\":\"Estimation validée · {{client}}, {{period}}\",\"rejected\":\"Estimation rejetée · {{client}}, {{period}}\",\"reportValidated\":\"REPORT validé · {{client}}, {{kwh}}\",\"reportRefused\":\"REPORT refusé · {{client}}, {{kwh}}. Le motif est envoyé au client.\",\"reportAdded\":\"REPORT enregistré pour {{client}} · {{kwh}}\"},\"form\":{\"required\":\"Ce champ est obligatoire\",\"requiredDot\":\"Ce champ est obligatoire.\",\"number\":\"Saisissez un nombre valide.\",\"positive\":\"La valeur doit être supérieure à 0.\",\"date\":\"Saisissez une date valide (jj/mm/aaaa).\",\"datePlaceholder\":\"jj/mm/aaaa\",\"order\":\"La fin doit être après le début.\",\"fileSize\":\"Ce fichier dépasse 50 Mo.\",\"fileType\":\"Formats acceptés : photo, PDF ou vidéo.\",\"fileTypeReport\":\"Formats acceptés : photo ou PDF.\"},\"client\":{\"siteTag\":\"{{site}} · P2\",\"title\":\"Ma facture STEG\",\"lead\":\"Ce que votre prochaine facture devrait coûter.\",\"estimation\":\"ESTIMATION\",\"amountLabel\":\"Montant estimé · {{period}}\",\"amountMissingSub\":\"Des mesures manquent : nous ne calculons pas de montant avec des zéros.\",\"current\":\"Période en cours · calcul au {{date}}\",\"simulation\":\"Cette facture est une simulation, elle ne remplace pas votre facture STEG officielle.\",\"periodNav\":\"Période de facturation\",\"prev\":\"Période précédente\",\"next\":\"Période suivante\",\"kpi\":{\"net\":\"Énergie nette facturable\",\"netSub\":\"Ce qui reste à payer\"},\"detail\":\"Détail du calcul\",\"detailGrid\":\"Grille {{grid}} · en vigueur depuis le {{since}}\",\"detailDisclaimer\":\"Tarifs d’exemple fictifs, pas les tarifs officiels de la STEG.\",\"trancheCalc\":\"{{kwh}} × {{price}}\",\"taxLabel\":\"Taxe locale (exemple)\",\"taxSub\":\"{{rate}} par kWh facturable\",\"transferRule\":\"max(crédit − importée, 0) · période suivante\",\"myReport\":\"Mon REPORT\",\"add\":\"+ Ajouter\",\"reportHelp\":\"Le REPORT est l’énergie que la STEG vous doit, écrite sur votre facture. Ajoutez-le pour qu’il compte dans votre crédit.\",\"rv\":{\"version\":\"Version {{n}}\",\"validated\":\"✓ Validé\",\"pending\":\"◷ En attente de validation\",\"rejected\":\"✕ Refusé\",\"byExploitant\":\"⚙ Saisi par l’exploitant\",\"usedForCalc\":\"✓ Validé · utilisée pour le calcul\",\"replaced\":\"⟲ Remplacée par la version {{n}}\",\"invoice\":\"N° {{no}} · émise le {{date}}\",\"proof\":\"justificatif : {{file}}\",\"enteredBy\":\"Saisi par {{name}} le {{date}}\",\"enteredOn\":\"Saisi le {{date}}\",\"keptHistory\":\"Saisi le {{date}} · conservée dans l’historique\",\"willBeReplaced\":\"Saisi le {{date}} · sera remplacée si la version {{n}} est validée\",\"sentToday\":\"Correction envoyée aujourd’hui à {{time}}\",\"sentOn\":\"Correction envoyée le {{date}} à {{time}}\",\"notCounted\":\"Pas encore comptée : votre crédit utilise la version {{v}} ({{kwh}}) jusqu’à la validation.\",\"notCountedFirst\":\"Pas encore comptée dans votre crédit : elle le sera dès sa validation.\",\"reason\":\"Motif : « {{reason}} »\",\"rejectedBy\":\"Refusé par {{by}} le {{date}}\",\"correct\":\"Corriger\"},\"helpAria\":\"Aide\",\"help\":{\"title\":\"Une question sur cette estimation ?\",\"assistant\":\"Demander à l’assistant\",\"ai\":\"Les réponses de l’assistant sont générées par IA, à vérifier avant toute décision.\"},\"human\":\"Parler à un humain\",\"assistant\":\"Assistant\",\"real\":{\"title\":\"Ma facture réelle\",\"lead\":\"Saisissez le montant de votre facture STEG pour le comparer à l’estimation.\",\"compareTitle\":\"Estimation et facture réelle\",\"estimation\":\"Estimation\",\"invoice\":\"Facture réelle\",\"gap\":\"Écart (réel − estimation) :\",\"proof\":\"Justificatif : {{file}}\",\"balance\":\"Bilan gain / perte\",\"reference\":\"Montant de référence (facture STEG)\",\"loss\":\"↗ Perte : vous avez payé {{amount}} de plus que l’estimation\",\"gain\":\"↘ Gain : vous avez payé {{amount}} de moins que l’estimation\",\"even\":\"= Aucun écart : la facture réelle correspond à l’estimation\",\"remaining\":\"REPORT restant\",\"remainingHint\":\"Reporté sur la période suivante, en plus de ce bilan.\",\"amount\":\"Montant TTC de la facture\",\"start\":\"Début\",\"end\":\"Fin\",\"file\":\"+ Photo, PDF ou vidéo\",\"fileMax\":\"50 Mo au maximum\",\"save\":\"Enregistrer et comparer\",\"saved\":\"Facture réelle enregistrée : l’estimation est comparée.\",\"cannotCompare\":\"Comparaison impossible : des mesures manquent sur cette période.\"},\"readOnlyBody\":\"L’essai gratuit est terminé. Vous pouvez consulter et exporter vos estimations, mais plus rien ajouter ni modifier.\",\"readOnlyLink\":\"Contacter le support\",\"readOnlyInput\":\"Compte en lecture seule : la saisie est désactivée.\",\"toast\":{\"title\":\"REPORT enregistré\",\"body\":\"En attente de validation par votre exploitant.\"},\"loadingLabel\":\"Chargement de votre estimation\",\"loadingText\":\"Calcul de votre estimation…\",\"errorTitle\":\"Impossible d’afficher votre estimation\",\"errorBody\":\"Le service ne répond pas pour le moment. Vos données ne sont pas perdues.\",\"retry\":\"Réessayer\",\"errorCode\":\"Code de l’erreur : {{code}} · à donner au support si besoin\",\"first\":{\"title\":\"Votre première estimation arrive bientôt\",\"body\":\"Votre installation est en service depuis le {{date}}. Il nous faut quelques jours de mesures pour calculer une estimation fiable.\",\"period\":\"Première période de facturation\",\"measured\":\"{{measured}} jours mesurés sur {{total}}\",\"simulation\":\"Cette facture est une simulation, elle ne remplacera pas votre facture STEG officielle.\",\"noReport\":\"Vous n’avez pas encore saisi de REPORT.\",\"whereTitle\":\"Où le trouver ?\",\"whereBody1\":\"Sur votre dernière facture STEG, cherchez la ligne\",\"whereReport\":\"« REPORT »\",\"whereBody2\":\" : c’est l’énergie que la STEG vous doit. Recopiez sa valeur en kWh.\",\"example\":\"Exemple de facture\",\"addFirst\":\"+ Ajouter mon premier REPORT\",\"later\":\"Pas de facture sous la main ? Vous pourrez l’ajouter plus tard.\",\"realLater\":\"Vous pourrez la comparer à l’estimation quand la première période sera terminée, après le {{date}}.\"}},\"report\":{\"title\":\"Ajouter un REPORT\",\"lead\":\"Recopiez la valeur du REPORT écrite sur votre facture STEG.\",\"kwh\":\"Valeur du REPORT (kWh)\",\"start\":\"Début de la période\",\"end\":\"Fin de la période\",\"recommended\":\"RECOMMANDÉ\",\"invoiceNo\":\"Numéro de facture\",\"issuedAt\":\"Date d’émission\",\"proof\":\"Justificatif (photo ou PDF)\",\"remove\":\"Retirer\",\"addProof\":\"+ Ajouter un justificatif\",\"hint\":\"Le REPORT sera compté dans votre crédit une fois validé. Une correction crée une nouvelle version, l’ancienne reste visible.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/client.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "fab": "Assistant",
    "home": {
        "switcher": "Changer d'installation",
        "myInstallations": "Mes installations",
        "switched": "Installation affichée : {{name}}",
        "switcherSuffix_one": "· {{count}} installation ▾",
        "switcherSuffix_other": "· {{count}} installations ▾",
        "greeting": "Bonjour {{name}},",
        "title1": "Votre installation",
        "title2": "fonctionne bien",
        "inService": "En service ·",
        "now": "en ce moment",
        "solarAria": "{{pct}} % de votre consommation couverte par le soleil aujourd'hui",
        "solar": "solaire",
        "share": "Aujourd'hui, le soleil couvre {{pct}} % de ce que vous consommez.",
        "asOf": "à {{time}} · quelques valeurs estimées",
        "tiles": {
            "produced": "Produit par vos panneaux",
            "direct": "Utilisé directement chez vous",
            "injected": "Envoyé au réseau",
            "bought": "Acheté à la STEG"
        },
        "bill": "Facture STEG estimée · nov.–déc.",
        "saving": "grâce au soleil",
        "nextMaintenance": "Prochain entretien"
    },
    "alert": {
        "back": "Accueil",
        "badgeMinor": "ALERTE · MINEURE",
        "badgeCritical": "ALERTE · CRITIQUE",
        "title": "Votre installation produit moins que d'habitude",
        "lead": "Depuis ce matin, {{name}} produit environ 30 % de moins qu'un jour ensoleillé. Ce n'est pas grave. Essayez ces étapes simples.",
        "meta": "{{date}} · {{time}} · demande n° {{id}}",
        "todo": "Que faire ?",
        "steps": {
            "1": {
                "title": "Regardez le ciel",
                "body": "Des nuages ou de la poussière de sable réduisent la production. Attendez une journée de soleil."
            },
            "2": {
                "title": "Vérifiez l’écran de l’onduleur",
                "body": "Le voyant doit être vert. S’il est rouge, choisissez « J’ai besoin d’un technicien »."
            },
            "3": {
                "title": "Regardez vos panneaux depuis le sol",
                "body": "Une ombre nouvelle (antenne, linge, arbre) peut gêner. Ne montez pas sur le toit."
            },
            "4": {
                "title": "Revenez demain",
                "body": "Si la production reste basse 2 jours de suite, demandez un technicien."
            }
        },
        "caution": "Ne touchez jamais aux câbles ni à l'onduleur ouvert.",
        "solved": "Problème résolu",
        "needTech": "J'ai besoin d'un technicien",
        "footnote": "« Problème résolu » ferme votre demande. Pour une alerte critique, ce bouton n'apparaît pas : un technicien intervient toujours.",
        "solvedToast": "Demande {{id}} résolue. Merci !",
        "techToast": "Un technicien a été demandé. Votre exploitant vous répond rapidement.",
        "techAsked": "Technicien demandé",
        "resolvedNotice": "Votre demande {{id}} est résolue.",
        "seeRequests": "Voir mes demandes",
        "aiOff": "Vous avez désactivé l'assistant IA : votre demande est traitée uniquement par des personnes. Demandez un technicien si besoin."
    },
    "assistant": {
        "back": "Retour",
        "name": "Assistant STARK",
        "sub": "P2 · répond en quelques secondes",
        "today": "Aujourd'hui, {{time}}",
        "suggest1": "Ma production est-elle normale ?",
        "suggest2": "Quand est le prochain entretien ?",
        "question": "Votre question",
        "placeholder": "Écrivez votre question…",
        "send": "Envoyer",
        "typing": "L'assistant écrit…",
        "log": "Conversation avec l'assistant",
        "suggestions": "Questions suggérées",
        "links": {
            "facture": "Voir ma facture estimée",
            "maintenances": "Voir mes entretiens"
        },
        "off": "Vous avez désactivé l'assistant IA. Vos demandes sont traitées par des personnes : utilisez « Parler à un humain ».",
        "offLink": "Le réactiver dans Mon compte",
        "seed": {
            "q1": "Pourquoi ma production a baissé le 4 décembre ?",
            "a1": "Le 4 décembre, vos panneaux ont produit <b>{{kwh}}</b>, contre environ {{other}} kWh les autres jours. Le ciel était très nuageux à Kélibia ce jour-là. Aucune alarme n'a été enregistrée : votre installation a fonctionné normalement.",
            "q2": "Et ma facture, elle va augmenter ?",
            "a2": "Non, l'effet est très faible : votre facture estimée de novembre–décembre reste à <b>{{bill}}</b>."
        },
        "answers": {
            "production": "Aujourd'hui, vos panneaux ont produit <b>{{produced}}</b>. C'est normal pour un jour ensoleillé en décembre. Aucune alarme n'est ouverte sur votre installation.",
            "bill": "Votre facture STEG estimée de novembre–décembre est de <b>{{bill}}</b>. C'est une estimation : seule la facture officielle de la STEG fait foi.",
            "maintenance": "Votre prochain entretien est prévu le <b>{{date}}</b>. Vous pouvez l'ajouter à votre agenda ou changer la date.",
            "noAction": "Je ne peux pas agir sur votre installation : je réponds seulement à vos questions. Pour une intervention, demandez un technicien ou touchez « Parler à un humain ».",
            "fallback": "Je n'ai pas la réponse à cette question. Touchez « Parler à un humain » : une personne de l'équipe vous répondra."
        }
    },
    "maint": {
        "sub": "{{name}} · P2",
        "title": "Maintenances",
        "next": "Prochain entretien",
        "annual": "Entretien annuel",
        "preventive": "Entretien préventif",
        "repair": "Dépannage",
        "annualDesc": "Entretien annuel : nettoyage des panneaux, contrôle de l'onduleur et des câbles. Durée environ {{duration}}.",
        "addAgenda": "Ajouter à mon agenda",
        "changeDate": "Changer la date",
        "history": "Historique",
        "report": "Rapport",
        "notes": {
            "cleaned": "panneaux nettoyés, tout est normal",
            "inverter": "Onduleur redémarré après coupure",
            "complete": "Contrôle complet · aucune anomalie"
        },
        "agendaToast": "Rendez-vous téléchargé : ouvrez le fichier pour l'ajouter à votre agenda.",
        "dateToast": "Nouvelle date enregistrée : {{date}}. Votre exploitant en est informé.",
        "dateHelp": "Choisissez une date à partir de demain. Votre exploitant sera prévenu.",
        "newDate": "Nouvelle date",
        "dateFuture": "Choisissez une date à partir de demain",
        "reportOf": "Rapport : {{title}} du {{date}}",
        "reportTitle": "Rapport · {{title}}",
        "download": "Télécharger",
        "reportToast": "Rapport téléchargé.",
        "reports": {
            "preventive": {
                "summary": "Entretien préventif réalisé sur votre installation. Les panneaux ont été nettoyés et tout fonctionne normalement.",
                "items": [
                    "Nettoyage des panneaux",
                    "Contrôle visuel de l'onduleur",
                    "Vérification des câbles apparents",
                    "Relevé de production : normal"
                ]
            },
            "repair": {
                "summary": "Dépannage après une coupure de courant : l'onduleur s'était éteint et a été redémarré.",
                "items": [
                    "Redémarrage de l'onduleur",
                    "Contrôle du voyant : vert",
                    "Production revenue à la normale"
                ]
            },
            "annual": {
                "summary": "Contrôle complet de l'installation : aucune anomalie constatée.",
                "items": [
                    "Nettoyage des panneaux",
                    "Contrôle de l'onduleur et des câbles",
                    "Test des protections",
                    "Relevé de production : normal"
                ]
            }
        }
    },
    "requests": {
        "head": "{{name}} · P2",
        "title": "Mes demandes",
        "new": "+ Nouvelle demande",
        "emptyTitle": "Aucune demande",
        "emptyText": "Créez une demande pour joindre votre exploitant.",
        "today": "aujourd'hui",
        "previous": "Demandes précédentes",
        "guide": "Revoir le guide",
        "techRequested": "Un technicien a été demandé.",
        "status": {
            "new": "Nouvelle",
            "inprogress": "En cours",
            "resolved": "Résolue",
            "closed": "Clôturée"
        },
        "steps": {
            "new": "Nouvelle",
            "guide": "Guide envoyé",
            "assigned": "Affectée",
            "inprogress": "En cours",
            "resolved": "Résolue",
            "closed": "Clôturée"
        },
        "notes": {
            "alertReceived": "alerte reçue",
            "guideSteps": "4 étapes simples",
            "techAssigned": "technicien : {{tech}}",
            "remoteAnalysis": "analyse à distance",
            "createdByYou": "demande créée par vous",
            "answered": "réponse envoyée",
            "closed": "demande clôturée",
            "resolvedByYou": "résolu par vous"
        },
        "sub": {
            "answeredBy": "réponse de {{org}}",
            "resolvedByYou": "résolu par vous"
        },
        "seed": {
            "production": "Production plus faible que d'habitude",
            "bill": "Question sur la facture estimée",
            "inverter": "Onduleur éteint après coupure"
        },
        "humanTitle": "Échange avec une personne",
        "stepDone": "terminée",
        "stepCurrent": "étape en cours",
        "stepTodo": "à venir",
        "created": "Demande {{id}} créée. Vous serez prévenu à chaque étape.",
        "newTitle": "Nouvelle demande",
        "newHelp": "Pour {{name}}. Décrivez votre problème : une personne vous répond.",
        "category": "Sujet",
        "description": "Votre message",
        "descriptionPh": "Expliquez ce que vous constatez…",
        "send": "Envoyer la demande",
        "categories": {
            "production": "Production plus faible que d'habitude",
            "inverter": "Onduleur : voyant ou message d'erreur",
            "bill": "Question sur la facture estimée",
            "other": "Autre question"
        }
    },
    "account": {
        "language": "Langue",
        "info": "Mes informations",
        "password": "Mot de passe",
        "sessions": "Mes sessions",
        "download": "Télécharger mes données",
        "logout": "Déconnexion",
        "installations_one": "{{count}} installation",
        "installations_other": "{{count}} installations",
        "ai": "L'assistant IA",
        "aiUse": "Utiliser l'assistant IA",
        "aiUseSub": "Réponses à vos questions et guides en cas d'alerte",
        "aiNote": "L'assistant lit les mesures de votre installation et vos demandes. Il ne voit pas les autres clients. Si vous le désactivez, vos demandes sont traitées uniquement par des personnes.",
        "aiMore": "En savoir plus sur l'IA et mes données",
        "aiMoreTitle": "L'IA et mes données",
        "aiFacts": {
            "1": "Elle lit les mesures de votre installation (production, consommation) et vos demandes.",
            "2": "Elle ne voit jamais les données des autres clients.",
            "3": "Elle répond seulement : elle ne commande ni ne modifie rien sur votre installation.",
            "4": "Toute réponse est signalée « Généré par IA » et doit être vérifiée."
        },
        "aiOnToast": "Assistant IA activé.",
        "aiOffToast": "Assistant IA désactivé : vos demandes sont traitées par des personnes.",
        "notifications": "Notifications",
        "notifAlerts": "Alertes de mon installation",
        "notifBill": "Facture estimée disponible",
        "notifMonthly": "Bilan mensuel par e-mail",
        "nav": "Mon compte",
        "exportHelp": "Vous recevez un fichier avec les données que vous choisissez ci-dessous. Vous pouvez le demander à tout moment.",
        "exportWhat": "Données à inclure",
        "exportParts": {
            "measures": "Mes mesures d'énergie",
            "requests": "Mes demandes",
            "profile": "Mes informations de compte"
        },
        "exportBtn": "Télécharger",
        "exportDone": "Vos données ont été téléchargées.",
        "exportAudit": "Chaque téléchargement est enregistré dans le journal d'audit."
    },
    "sessions": {
        "places": {
            "kelibia": "Kélibia",
            "nabeul": "Nabeul",
            "tunis": "Tunis"
        }
    },
    "names": {
        "rania": "Rania",
        "dar-kelibia": "Dar Kélibia",
        "atelier-kelibia": "Atelier Kélibia"
    }
};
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
}),"[project]/src/locales/fr/energy.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"series\":{\"production\":\"Production\",\"consumption\":\"Consommation\",\"selfConsumption\":\"Autoconsommation\",\"injection\":\"Injection\",\"stegSupplement\":\"Complément STEG\",\"bilan\":\"Bilan\",\"bill\":\"Facture estimée\",\"quality\":\"Qualité des données\"},\"analysis\":{\"title\":\"Énergie\",\"step1\":\"Action\",\"step2\":\"Filtre\",\"step3\":\"Phase\",\"sites\":\"Sites\",\"allSites\":\"Tous mes sites ({{count}})\",\"period\":\"Période\",\"timeStep\":\"Pas de temps\",\"step_day\":\"Jour\",\"step_week\":\"Semaine\",\"allPhases\":\"Toutes les phases\",\"phase\":\"Phase {{n}}\"},\"lead\":{\"admin_one\":\"Bilan de votre site. Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.\",\"admin_other\":\"Bilan de vos {{count}} sites. Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.\",\"exploitant_one\":\"Bilan du site de votre périmètre. Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.\",\"exploitant_other\":\"Bilan des {{count}} sites de votre périmètre. Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.\",\"installateur\":\"Production des sites que vous avez installés pour {{org}} (lecture seule). Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.\"},\"kpi\":{\"complete\":\"Période complète\",\"incomplete_one\":\"Incomplet : {{count}} jour manquant\",\"incomplete_other\":\"Incomplet : {{count}} jours manquants\",\"sites_one\":\"{{count}} site\",\"sites_other\":\"{{count}} sites\",\"ofProduction\":\"{{pct}} % de la production\",\"toGrid\":\"vers le réseau\",\"fromGrid\":\"acheté au réseau\"},\"chart\":{\"titleBilan\":\"Production et consommation {{by}}\",\"titleSingle\":\"{{metric}} {{by}}\",\"by_hour\":\"par heure\",\"by_day\":\"par jour\",\"by_week\":\"par semaine\",\"by_month\":\"par mois\",\"ariaRange\":\", du {{from}} au {{to}}\",\"incomplete\":\"Incomplet\",\"missingDay\":\"Données manquantes\",\"missingShort\":\"Données manquantes\",\"legendNote\":\"Barre de gauche : production (autoconsommation + injection). Barre de droite : consommation (autoconsommation + complément STEG).\",\"siteMissingPhase\":\"Le {{date}}, {{site}} n’a envoyé aucune mesure de phase {{phase}} : le total du jour est incomplet.\"},\"table\":{\"title\":\"Par site\",\"site\":\"Site\",\"data\":\"Données\"},\"status\":{\"complete\":\"Complètes\",\"missing\":\"Données manquantes\",\"estimated\":\"Estimées\",\"na\":\"Phase absente\"},\"csv\":{\"period\":\"Période\",\"status\":\"Statut\",\"complete\":\"Complète\",\"missing\":\"Données manquantes\",\"incomplete\":\"Incomplète\",\"estimated\":\"Estimée\"},\"export\":{\"excelHint\":\"Tableau mis en forme, une feuille par site\",\"pdfHint\":\"Version imprimable\"},\"period\":{\"weekOf\":\"Semaine du {{from}} au {{to}}\",\"range\":\"Du {{from}} au {{to}}\",\"ongoing\":\"(en cours)\",\"month01\":\"Janvier {{year}}\",\"month02\":\"Février {{year}}\",\"month03\":\"Mars {{year}}\",\"month04\":\"Avril {{year}}\",\"month05\":\"Mai {{year}}\",\"month06\":\"Juin {{year}}\",\"month07\":\"Juillet {{year}}\",\"month08\":\"Août {{year}}\",\"month09\":\"Septembre {{year}}\",\"month10\":\"Octobre {{year}}\",\"month11\":\"Novembre {{year}}\",\"month12\":\"Décembre {{year}}\"},\"states\":{\"emptyTitle\":\"Aucune mesure à afficher\",\"emptyText\":\"Aucun site ne correspond à votre périmètre pour le moment.\",\"errorTitle\":\"Impossible de charger les données d’énergie\",\"errorText\":\"Réessayez dans un instant. Aucune donnée n’a été modifiée.\",\"retry\":\"Réessayer\",\"loading\":\"Chargement des données d’énergie\",\"noMeasureTitle\":\"Aucune mesure sur cette période\",\"noMeasureText\":\"Les périodes sans mesure ne sont jamais comptées comme zéro.\",\"noMeasurePhase\":\"Cette phase n’existe pas sur les sites sélectionnés (installation monophasée).\"},\"sa\":{\"title\":\"Analyse énergétique\",\"step1\":\"Que voulez-vous analyser ?\",\"step2\":\"Pour quel périmètre et quelle période ?\",\"org\":\"Organisation\",\"client\":\"Client\",\"site\":\"Site\",\"equipment\":\"Équipement\",\"allClients\":\"Tous les clients\",\"allSites\":\"Tous les sites\",\"eq_all\":\"Tous les équipements\",\"eq_inverter\":\"Onduleur\",\"eq_meter\":\"Compteur\",\"kind_day\":\"Jour\",\"kind_week\":\"Semaine\",\"kind_month\":\"Mois\",\"kind_year\":\"Année\",\"kind_custom\":\"Personnalisé\",\"periodKind\":\"Type de période\",\"reset\":\"Réinitialiser\",\"from\":\"Du\",\"to\":\"Au\",\"total\":\"Total\",\"tri\":\"(site triphasé)\",\"mono\":\"(site monophasé)\",\"manySites\":\"(plusieurs sites)\",\"prevPeriod\":\"Période précédente\",\"nextPeriod\":\"Période suivante\",\"missingBadge_hour_one\":\"⚠ Données manquantes · {{count}} heure sur {{total}}\",\"missingBadge_hour_other\":\"⚠ Données manquantes · {{count}} heures sur {{total}}\",\"missingBadge_day_one\":\"⚠ Données manquantes · {{count}} jour sur {{total}}\",\"missingBadge_day_other\":\"⚠ Données manquantes · {{count}} jours sur {{total}}\",\"missingBadge_month_one\":\"⚠ Données manquantes · {{count}} mois sur {{total}}\",\"missingBadge_month_other\":\"⚠ Données manquantes · {{count}} mois sur {{total}}\",\"vs_day\":\"vs jour précédent\",\"vs_week\":\"vs semaine précédente\",\"vs_month\":\"vs mois précédent\",\"vs_year\":\"vs année précédente\",\"vs_period\":\"vs période précédente\",\"noDelta\":\"Comparaison indisponible\",\"partialCompare\":\"Comparaison faite sur les jours mesurés\",\"selfRate\":\"Taux d’autoconsommation {{pct}} %\",\"coverRate\":\"Taux de couverture {{pct}} %\",\"injectionGrid\":\"Injection réseau\",\"chartAria\":\"Énergie, {{range}}\",\"chartNote\":\"Bilan : barre gauche = Production (Autoconsommation + Injection) · barre droite = Consommation (Autoconsommation + Complément STEG). Cliquez une légende pour masquer une série.\",\"howTitle\":\"Comment sont calculées ces valeurs ?\",\"howText\":\"Pour chaque site et chaque quart d'heure : Autoconsommation = la plus petite valeur entre production et consommation · Injection = surplus de production · Complément STEG = consommation non couverte par le solaire. Les intervalles sans mesure ne sont jamais comptés comme zéro.\",\"billTitle\":\"Facture estimée\",\"billText\":\"La facture estimée se consulte dans « Factures estimées » (phase P2).\",\"billOpen\":\"Ouvrir les factures estimées\",\"noSiteTitle\":\"Aucun site dans ce périmètre\",\"noSiteText\":\"Choisissez une autre organisation ou un autre client.\"},\"client\":{\"title\":\"Mon énergie\",\"step1\":\"Que voulez-vous voir ?\",\"step2\":\"Sur quelle période ?\",\"step3\":\"Phase\",\"action_production\":\"Production\",\"action_consumption\":\"Consommation\",\"action_selfConsumption\":\"Utilisé chez vous\",\"action_injection\":\"Envoyé au réseau\",\"action_stegSupplement\":\"Acheté à la STEG\",\"action_bilan\":\"Bilan\",\"action_bill\":\"Facture estimée\",\"action_quality\":\"Qualité des données\",\"hint_production\":\"Ce que vos panneaux ont produit.\",\"hint_consumption\":\"Ce que votre maison a utilisé.\",\"hint_selfConsumption\":\"La part du soleil utilisée directement chez vous (autoconsommation).\",\"hint_injection\":\"Le surplus que vous n’avez pas utilisé, envoyé au réseau STEG (injection).\",\"hint_stegSupplement\":\"Ce qui manquait quand le soleil ne suffisait pas (complément STEG).\",\"hint_bilan\":\"À gauche ce que vous avez produit, à droite ce que vous avez consommé, et d’où vient chaque part.\",\"hint_bill\":\"Votre facture STEG estimée avec le solaire.\",\"hint_quality\":\"Les jours où des mesures manquent ou sont estimées.\",\"legend_production\":\"Production\",\"legend_consumption\":\"Consommation\",\"legend_selfConsumption\":\"Utilisé chez vous\",\"legend_injection\":\"Envoyé au réseau\",\"legend_stegSupplement\":\"Acheté à la STEG\",\"legend_quality\":\"Mesures reçues\",\"kind_day\":\"Jour\",\"kind_week\":\"Semaine\",\"kind_month\":\"Mois\",\"kind_year\":\"Année\",\"kind_custom\":\"Autre\",\"from\":\"Du\",\"to\":\"Au\",\"mono\":\"Détail par phase : non disponible, votre installation est monophasée.\",\"prev_day\":\"Jour précédent\",\"prev_week\":\"Semaine précédente\",\"prev_month\":\"Mois précédent\",\"prev_year\":\"Année précédente\",\"prev_custom\":\"Période précédente\",\"next_day\":\"Jour suivant\",\"next_week\":\"Semaine suivante\",\"next_month\":\"Mois suivant\",\"next_year\":\"Année suivante\",\"next_custom\":\"Période suivante\",\"vs_day\":\"vs hier\",\"vs_week\":\"vs semaine passée\",\"vs_month\":\"vs mois passé\",\"vs_year\":\"vs année passée\",\"vs_period\":\"vs période passée\",\"ofProduction\":\"{{pct}} % de votre production\",\"sunCover\":\"Soleil : {{pct}} % de vos besoins\",\"tileProduced\":\"Produit\",\"tileUsed\":\"Utilisé chez vous\",\"tileSent\":\"Envoyé au réseau\",\"tileBought\":\"Acheté à la STEG\",\"estimated\":\"estimé\",\"produced\":\"produit\",\"consumed\":\"consommé\",\"estimatedNote\":\"Pointillés : valeurs estimées ({{days}})\",\"chartTitle\":\"Graphique de votre énergie\",\"chartAria\":\"Votre énergie, {{range}}\",\"billTitle\":\"Facture estimée\",\"billText\":\"Votre facture STEG estimée avec le solaire.\",\"billOpen\":\"Voir ma facture\",\"assistant\":\"Assistant\",\"emptyTitle\":\"Aucun site rattaché à votre compte\",\"emptyText\":\"Contactez votre installateur pour voir votre énergie.\"},\"explorer\":{\"title\":\"Explorateur de données\",\"titleShort\":\"Explorateur\",\"beta\":\"BÊTA\",\"lead\":\"Choisissez un site, des mesures et une période pour afficher les valeurs détaillées des compteurs.\",\"feedback\":\"Donner mon avis sur la bêta\",\"feedbackToast\":\"Merci ! Votre avis sera transmis à l’équipe STARK.\",\"build\":\"Construire la vue\",\"source\":\"Source\",\"site\":\"Site\",\"equipment\":\"Équipement\",\"allEquipment\":\"Tous les équipements\",\"tri\":\"triphasé\",\"mono\":\"monophasé\",\"triShort\":\"triphasé\",\"monoShort\":\"monophasé\",\"measures\":\"Mesures\",\"limits\":\"{{curves}} courbes sur {{maxCurves}} · {{units}} unités sur {{maxUnits}}\",\"searchMeasure\":\"Rechercher une mesure\",\"limitReached\":\"Limite atteinte : 6 courbes et 2 unités au maximum\",\"phase\":\"Phase\",\"monoNote\":\"Installation monophasée : pas de détail par phase.\",\"aggregation\":\"Agrégation\",\"stepLabel\":\"Pas\",\"auto\":\"Auto\",\"function\":\"Fonction\",\"stepAdjusted\":\"Pas appliqué : {{step}}\",\"period\":\"Période\",\"prev\":\"Période précédente\",\"next\":\"Période suivante\",\"display\":\"Affichage\",\"chart\":\"Graphique\",\"table\":\"Tableau\",\"compare\":\"Comparer avec la période précédente\",\"compareNote\":\"Courbes pâles en pointillés : période précédente.\",\"refresh\":\"Actualisation\",\"live\":\"En direct\",\"paused\":\"En pause\",\"myViews\":\"Mes vues\",\"noViews\":\"Aucune vue enregistrée\",\"copyLink\":\"Copier le lien\",\"saveView\":\"Enregistrer la vue\",\"saveTitle\":\"Enregistrer la vue\",\"saveSub\":\"Retrouvez-la ensuite dans « Mes vues ».\",\"viewName\":\"Nom de la vue\",\"nameRequired\":\"Le nom est obligatoire\",\"cancel\":\"Annuler\",\"viewSaved\":\"Vue « {{name}} » enregistrée\",\"viewLoaded\":\"Vue « {{name}} » chargée\",\"linkCopied\":\"Lien copié dans le presse-papiers\",\"csvTime\":\"Date et heure\",\"at\":\"à {{when}}\",\"noValue\":\"Aucune valeur sur la période\",\"min\":\"Min\",\"max\":\"Max\",\"avg\":\"Moy.\",\"missingPct\":\"Manquants : {{pct}} %\",\"missingBadge\":\"⚠ Données manquantes\",\"resetZoom\":\"Réinitialiser le zoom\",\"chartAria\":\"Courbes de {{site}}, {{range}}, avec les périodes de données manquantes hachurées\",\"tableTitle\":\"Valeurs détaillées\",\"pickTitle\":\"Choisissez au moins une mesure\",\"pickText\":\"Cochez des mesures à gauche pour afficher les courbes.\",\"noSiteTitle\":\"Aucun site accessible\",\"noSiteText\":\"Aucun site de votre périmètre n’est disponible dans l’explorateur.\",\"settings\":\"Paramètres\",\"curves_one\":\"{{count}} courbe\",\"curves_other\":\"{{count}} courbes\",\"cards\":\"Dernières valeurs\",\"close\":\"Fermer\",\"onlyAssigned\":\"Seulement les sites qui vous sont affectés chez {{org}}\",\"countOf\":\"{{n}} sur {{max}}\",\"showResult\":\"Afficher le résultat\",\"step_1m\":\"1 min\",\"step_5m\":\"5 min\",\"step_15m\":\"15 min\",\"step_1h\":\"1 h\",\"step_4h\":\"4 h\",\"step_1d\":\"1 jour\",\"refresh_off\":\"Désactivée\",\"refresh_30s\":\"30 s\",\"refresh_1m\":\"1 min\",\"refresh_5m\":\"5 min\",\"kind_hour\":\"Dernière heure\",\"kind_24h\":\"24 h\",\"kind_7d\":\"7 jours\",\"kind_30d\":\"30 jours\",\"kind_12m\":\"12 mois\",\"kind_custom\":\"Personnalisé\",\"fn_default\":\"Selon la mesure\",\"fn_avg\":\"Moyenne\",\"fn_min\":\"Minimum\",\"fn_max\":\"Maximum\",\"fn_sum\":\"Somme\",\"fn_last\":\"Dernière valeur\",\"measure\":{\"acPower\":\"Puissance AC\",\"dayEnergy\":\"Énergie du jour\",\"totalEnergy\":\"Énergie totale\",\"activePower\":\"Puissance active\",\"cumulatedEnergy\":\"Énergie cumulée\",\"voltage\":\"Tension\",\"current\":\"Courant\",\"frequency\":\"Fréquence\",\"powerFactor\":\"Facteur de puissance\"},\"group\":{\"inverter\":\"Onduleur\",\"meter\":\"Compteur\"},\"groupHead\":{\"inverter\":\"Onduleur · Growatt\",\"meter\":\"Compteur · PZEM\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/exploitant.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "phase": {
        "tri": "Triphasé",
        "mono": "Monophasé"
    },
    "dash": {
        "hello": "Bonjour {{name}},",
        "perimeter": "Votre périmètre : {{sites}} sites · {{techs}} techniciens · {{date}}",
        "assignTickets": "Affecter les tickets ({{count}})",
        "kpi": {
            "inService": "Sites en service",
            "inServiceSub": "{{fault}} en défaut · {{off}} hors ligne · {{mes}} en MES",
            "tickets": "Tickets à affecter",
            "ticketsSub": "1 critique depuis 2 h 14",
            "interventions": "Interventions aujourd’hui",
            "interventionsSub_one": "{{count}} terminée",
            "interventionsSub_other": "{{count}} terminées",
            "mes": "MES à valider",
            "mesNone": "Aucune en attente",
            "incomplete": "Données incomplètes",
            "incompleteValue_one": "{{count}} site",
            "incompleteValue_other": "{{count}} sites",
            "incompleteSub": "complétude 30 j : {{pct}}"
        },
        "watch": {
            "title": "Sites à surveiller",
            "all": "Tous les sites",
            "badge": {
                "critical": "Critique",
                "offline": "Hors ligne",
                "estimated": "Estimées",
                "commissioning": "En mise en service"
            },
            "why": {
                "isolation": "Défaut d’isolement onduleur · ticket non affecté",
                "noMeasure": "Aucune mesure depuis 11:35 (4 sources)",
                "estimated": "6 % de valeurs estimées sur 7 jours",
                "checklist": "Checklist MES envoyée par {{who}}"
            },
            "action": {
                "assign": "Affecter",
                "check": "Vérifier",
                "control": "Contrôler",
                "validate": "Valider la MES"
            }
        },
        "today": {
            "title": "Interventions du jour",
            "link": "Planning",
            "title_maintenance": "Maintenance préventive · {{site}}",
            "title_repair": "Dépannage · {{site}}",
            "title_meters": "Contrôle compteurs · {{site}}",
            "what_doneAt": "{{who}} · terminée à {{at}}",
            "what_enRoute": "{{who}} · en route",
            "what_toAssign": "À affecter"
        },
        "energy": {
            "title": "Énergie de mon périmètre · aujourd'hui",
            "link": "Énergie",
            "prod": "Production",
            "self": "Autoconsommation",
            "inj": "Injection réseau",
            "steg": "Complément STEG",
            "ratio_vsYesterday": "▲ {{v}} % vs hier",
            "ratio_rate": "taux {{v}} %",
            "ratio_cover": "couverture {{v}} %",
            "note": "{{site}} sans mesure depuis {{time}} : non comptée, jamais remplacée par zéro."
        },
        "techs": {
            "title": "Mes techniciens",
            "link": "Mon équipe",
            "load_one": "{{count}} intervention aujourd’hui",
            "load_other": "{{count}} interventions aujourd’hui",
            "noLoad": "Aucune intervention"
        }
    },
    "team": {
        "title": "Mon équipe",
        "sub": "Les installateurs, clients et techniciens rattachés à vous.",
        "invite": "+ Inviter un technicien",
        "empty": "Personne dans cette liste pour le moment.",
        "multi": "Travaille aussi pour une autre entreprise",
        "assign": "Affecter des sites",
        "planning": "Voir le planning",
        "sites": "Voir ses sites",
        "contact": "Contacter",
        "loadInactive": "Compte désactivé",
        "state": {
            "busy": "En intervention",
            "free": "Disponible",
            "inactive": "Inactif",
            "invited": "Invitation envoyée",
            "requested": "Demande envoyée",
            "active": "Actif"
        },
        "stat": {
            "techs": {
                "sites": "sites affectés",
                "week": "interv. semaine",
                "open": "tickets ouverts"
            },
            "installers": {
                "sites": "sites installés",
                "week": "MES en cours",
                "open": "tickets ouverts"
            },
            "clients": {
                "sites": "sites",
                "week": "interv. semaine",
                "open": "tickets ouverts"
            }
        }
    },
    "tabs": {
        "installers": "Installateurs",
        "clients": "Clients",
        "techs": "Techniciens"
    },
    "invite": {
        "title": "Inviter un technicien",
        "email": "Adresse e-mail du technicien",
        "noSite": "Aucun site sélectionné",
        "already": "Ce technicien fait déjà partie de votre équipe.",
        "found": "✓ Trouvé",
        "existing": "Compte STARK existant · Technicien",
        "newAccount": "Nouveau compte",
        "newAccountHint": "Aucun compte STARK avec cette adresse",
        "new": "Nouveau",
        "existingText": "Ce technicien a déjà un compte. Il recevra une demande pour rejoindre {{org}} et pourra changer d'organisation depuis son application. Il ne verra que les sites que vous lui affectez.",
        "newText": "Une invitation sera envoyée par e-mail pour créer son compte et rejoindre {{org}}. Il ne verra que les sites que vous lui affectez.",
        "sites": "Sites à lui affecter",
        "submit": "Envoyer l'invitation",
        "sent": "Invitation envoyée à {{email}}."
    },
    "assign": {
        "title": "Affecter des sites à {{name}}",
        "sub": "Il ne verra que les sites cochés.",
        "sites": "Sites",
        "save": "Enregistrer",
        "done_one": "{{name}} : {{count}} site affecté.",
        "done_other": "{{name}} : {{count}} sites affectés."
    },
    "mes": {
        "title": "Validation MES",
        "sub": "Les installateurs déclarent les mises en service ; vous les vérifiez avant que le site entre en exploitation.",
        "extension": "extension",
        "empty": "Aucune mise en service à afficher.",
        "kpi": {
            "toValidate": "À valider",
            "toValidateSub_one": "dont {{count}} depuis plus de 24 h",
            "toValidateSub_other": "dont {{count}} depuis plus de 24 h",
            "rejected": "Refusées ce mois",
            "rejectedSub": "reprise faite par l’installateur",
            "validated": "Validées ce mois",
            "validatedSub": "délai moyen {{h}} h"
        },
        "col": {
            "site": "Site",
            "installer": "Installateur",
            "declared": "Déclarée le",
            "checks": "Contrôles",
            "status": "Statut"
        },
        "status": {
            "toValidate": "À valider",
            "validated": "Validée",
            "rejected": "Refusée"
        }
    },
    "panel": {
        "declared": "{{sub}} · déclarée par {{who}} (installateur) le {{date}} à {{time}}",
        "item": {
            "equipment": "Équipements déclarés",
            "meter": "Compteur relié à la plateforme",
            "measures": "Mesures sur 24 h",
            "photos": "Photos de l’installation",
            "pv": "Procès-verbal signé par le client",
            "client": "Client lié et invité"
        },
        "ok": "conforme",
        "todo": "à vérifier",
        "detail": {
            "equipment": "{{model}}",
            "meter": "Première mesure reçue le {{date}} à {{time}}",
            "measures24": "{{h}} h de mesures sur 24 : à confirmer demain matin",
            "measuresOk": "Mesures reçues sur les 24 dernières heures",
            "measuresDone": "Mesures reçues sur 24 h",
            "photos": "{{n}} photos : panneaux, onduleur, tableau électrique",
            "photosMissing": "{{n}} photos seulement : tableau AC manquant",
            "photosDone": "Photos des panneaux, de l’onduleur et du tableau AC",
            "pvFile": "{{file}}",
            "pvMissing": "Procès-verbal non signé",
            "pvDone": "Procès-verbal signé joint",
            "clientInvited": "{{client}} · invitation acceptée",
            "clientLinked": "{{client}} · accès client activé",
            "clientDone": "{{client}} · lié et invité",
            "equipmentDone": "Onduleur et numéros de série déclarés",
            "meterDone": "Sources de mesure reliées à la plateforme"
        },
        "comment": "Commentaire (obligatoire si vous refusez)",
        "commentPh": "Ex. : reprendre le serrage du connecteur MC4",
        "reject": "Refuser et renvoyer à l’installateur",
        "validate": "Valider la mise en service",
        "note": "Une mise en service validée fait entrer le site dans les bilans et la facturation estimée.",
        "reasonRequired": "Le motif est obligatoire pour refuser.",
        "validatedToast": "Mise en service validée : {{site}}.",
        "rejectedToast": "Mise en service refusée : {{site}} est renvoyé à l’installateur.",
        "decidedValidated": "Validée le {{date}} par {{who}}",
        "decidedRejected": "Refusée le {{date}} par {{who}}",
        "noComment": "Aucun commentaire."
    },
    "dq": {
        "title": "Contrôle des données",
        "sub": "Les mesures manquantes ne sont jamais comptées comme zéro : repérez-les ici.",
        "period": "Période",
        "p24h": "24 h",
        "p7d": "7 jours",
        "p30d": "30 jours",
        "kpi": {
            "mean": "Complétude moyenne",
            "full": "Sites complets",
            "late": "Sources en retard",
            "est": "Valeurs estimées"
        },
        "kpiSub": {
            "sources24h": "sur 24 h, 22 sources",
            "sources7d": "sur 7 jours, 26 sources",
            "sources30d": "sur 30 jours, 26 sources",
            "noGap": "aucun intervalle manquant",
            "noGap24": "aucun intervalle manquant",
            "allHammamet": "toutes sur Villa Hammamet",
            "darKelibia": "Dar Kélibia principalement"
        },
        "dq24h": "Complétude par site · dernières 24 h (blocs de 4 h)",
        "dq7d": "Complétude par site · {{from}} – {{to}}/2026",
        "dq30d": "Complétude par site · {{from}} – {{to}}/2026 (30 jours)",
        "legend": {
            "complete": "Complètes",
            "estimated": "Estimées",
            "missing": "Données manquantes"
        },
        "col": {
            "site": "Site",
            "sources": "Sources",
            "completeness": "Complétude",
            "state": "État",
            "actions": "Actions"
        },
        "cell": {
            "complete": "Complètes",
            "estimated": "Estimées",
            "missing": "Données manquantes",
            "na": "Pas encore en service"
        },
        "state": {
            "ok": "Complètes",
            "est": "Estimées",
            "miss": "Données manquantes"
        },
        "check": "Vérifier",
        "checkSite": "Vérifier {{name}}"
    },
    "gaps": {
        "title": "Trous de mesure à traiter",
        "col": {
            "site": "Site",
            "source": "Source",
            "start": "Début",
            "duration": "Durée",
            "cause": "Cause probable",
            "action": "Action"
        },
        "allSources": "Toutes les sources ({{count}})",
        "phase3": "PZEM-004T · Phase 3",
        "ongoing": "{{v}} (en cours)",
        "hours": "{{count}} h",
        "days_one": "{{count}} jour",
        "days_other": "{{count}} jours",
        "cause": {
            "gateway": "Passerelle hors ligne ou coupure internet",
            "meter": "Compteur sans réponse",
            "mes": "Mise en service en cours"
        },
        "action": {
            "ticket": "Créer un ticket",
            "mes": "Voir la MES"
        }
    },
    "check": {
        "kicker": "Vérification",
        "sub": "{{count}} sources · {{phase}}",
        "close": "Fermer",
        "rerun": "Relancer",
        "ticket": "Créer un ticket",
        "none": "Aucun problème détecté",
        "points_one": "{{count}} point à traiter",
        "points_other": "{{count}} points à traiter",
        "at": "Vérifié à {{time}}",
        "item": {
            "rx": "Réception des mesures",
            "clock": "Horodatage",
            "index": "Compteur d’énergie",
            "plausible": "Valeurs plausibles",
            "complete": "Complétude sur 7 jours",
            "phases": "Phases"
        },
        "detail": {
            "rxOk": "Dernière mesure reçue il y a 4 min.",
            "rxOff": "Aucune mesure depuis le {{since}}. Vérifiez la passerelle et la connexion internet.",
            "clockOk": "Heure de l’équipement alignée sur la plateforme (écart inférieur à 1 s).",
            "indexOk": "Index toujours croissant, aucune remise à zéro.",
            "plausibleOk": "Puissance mesurée entre 0 et {{max}}, cohérente avec l’installation.",
            "completeOk": "100 % des mesures attendues sont présentes.",
            "completeEst_one": "{{n}} jour complété par estimation. Il reste signalé « Estimé ».",
            "completeEst_other": "{{n}} jours complétés par estimation. Ils restent signalés « Estimées ».",
            "completeMiss": "Complétude : {{pct}}. Ces périodes ne sont pas comptées comme zéro.",
            "phasesOk": "Les 3 phases sont présentes."
        },
        "readonly": "La vérification lit les mesures reçues. Elle ne modifie aucune donnée et n’agit pas sur l’équipement."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/installateur.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "phase": {
        "tri": "Triphasé",
        "mono": "Monophasé"
    },
    "dash": {
        "hello": "Bonjour {{name}},",
        "sub_one": "{{clients}} clients · {{sites}} sites · {{count}} mise en service en cours",
        "sub_other": "{{clients}} clients · {{sites}} sites · {{count}} mises en service en cours",
        "newClient": "+ Nouveau client",
        "kpi": {
            "clients": "Mes clients",
            "clientsSub_one": "{{count}} accès client non activé",
            "clientsSub_other": "{{count}} accès client non activés",
            "sites": "Mes sites",
            "sitesSub": "{{ok}} en service · {{mes}} en MES",
            "mes": "MES en cours",
            "mesSub": "en attente de l’exploitant",
            "tickets": "Tickets ouverts",
            "ticketsSub": "sur mes sites"
        },
        "mes": {
            "title": "Mise en service en cours",
            "link": "Voir la MES",
            "client": "Client : {{client}} · {{phase}}",
            "status": "En attente de validation",
            "waiting": "en attente",
            "none": "Aucune mise en service en attente de validation.",
            "step": {
                "created": "Site créé",
                "equipment": "Équipements ajoutés",
                "installed": "Installation posée",
                "sent": "Checklist MES envoyée",
                "validation": "Validation exploitant",
                "inService": "En service"
            }
        },
        "quick": {
            "title": "Actions rapides",
            "access": "+ Créer un accès client",
            "site": "+ Créer un site et ses équipements",
            "plan": "Planifier une mise en service"
        },
        "sites": {
            "title": "Mes sites",
            "link": "Tous mes sites",
            "today": "produits aujourd'hui",
            "status": {
                "inService": "En service",
                "fault": "En défaut",
                "offline": "Hors ligne",
                "mes": "En MES"
            }
        }
    },
    "clients": {
        "title": "Mes clients",
        "sub": "Chaque client reçoit un accès pour suivre son installation. Il ne voit que ses propres sites.",
        "create": "+ Créer un accès client",
        "searchLabel": "Rechercher un client",
        "searchPh": "Rechercher un client, une ville…",
        "col": {
            "client": "Client",
            "phone": "Téléphone",
            "sites": "Sites",
            "access": "Accès",
            "ai": "Assistant IA",
            "created": "Créé le",
            "actions": "Actions",
            "mail": "Adresse e-mail"
        },
        "access": {
            "active": "Actif",
            "invited": "Invitation envoyée"
        },
        "ai": {
            "uses": "Utilise l’IA",
            "refused": "A refusé l’IA",
            "none": "Pas encore choisi"
        },
        "view": "Voir",
        "resend": "Renvoyer",
        "resent": "Invitation renvoyée à {{email}}.",
        "noSite": "Aucun site pour le moment"
    },
    "create": {
        "title": "Créer un accès client",
        "type": "Type de client",
        "type_person": "Particulier",
        "type_pro": "Professionnel",
        "first": "Prénom",
        "last": "Nom",
        "mail": "Adresse e-mail",
        "mailInvalid": "Adresse e-mail invalide.",
        "tel": "Téléphone",
        "city": "Ville",
        "createSite": "Créer son site juste après (vous pourrez aussi le faire plus tard)",
        "note": "Le client recevra une invitation par e-mail. Il pourra choisir d'utiliser ou non l'assistant IA depuis son compte.",
        "submit": "Créer et inviter",
        "done": "Accès créé pour {{name}} : invitation envoyée à {{email}}."
    },
    "site": {
        "title": "Créer un site",
        "back": "Retour",
        "prev": "Retour",
        "next": "Continuer",
        "create": "Créer le site",
        "created": "Site créé : {{name}} (en mise en service).",
        "steps": {
            "client": "Client et adresse",
            "install": "Installation",
            "equipment": "Équipements",
            "sources": "Sources de mesure",
            "recap": "Récapitulatif"
        },
        "complete": "✓ Complet",
        "incomplete": "Incomplet",
        "s1": {
            "title": "Client et adresse",
            "sub": "Choisissez le client et indiquez où se trouve l’installation.",
            "client": "Client",
            "clientHint": "Le client n’existe pas encore ?",
            "newClient": "Créer un accès client",
            "pick": "Choisir un client",
            "name": "Nom du site",
            "address": "Adresse",
            "city": "Ville"
        },
        "s2": {
            "title": "Installation",
            "sub": "Puissance et raccordement du site.",
            "kwc": "Puissance installée (kWc)",
            "phase": "Raccordement",
            "exploitant": "Exploitant",
            "exploitantHint": "Défini par votre organisation."
        },
        "s3": {
            "title": "Équipements du site",
            "subTri": "Site triphasé : un onduleur et un compteur de consommation par phase sont nécessaires.",
            "subMono": "Site monophasé : un onduleur et un compteur de consommation sont nécessaires.",
            "inverter": "Onduleur · production",
            "brand": "Marque",
            "model": "Modèle",
            "serial": "N° de série",
            "power": "Puissance (kW)",
            "meter": "Compteur consommation · Phase {{phase}}",
            "phase": "Phase",
            "phaseN": "Phase {{n}}",
            "add": "+ Ajouter un équipement",
            "remove": "Retirer cet équipement",
            "type": "Type"
        },
        "extra": {
            "inverter": "Onduleur supplémentaire",
            "meterProd": "Compteur production",
            "meterCons": "Compteur consommation",
            "gateway": "Passerelle"
        },
        "meterSerialRequired": "Saisissez le numéro de série du compteur.",
        "s4": {
            "title": "Sources de mesure",
            "sub": "Chaque équipement devient une source de mesure à raccorder.",
            "gateway": "N° de série de la passerelle",
            "gatewayHint": "Indiqué sur l’étiquette de la passerelle.",
            "toLink": "À raccorder"
        },
        "srcInverter": "Onduleur {{model}}",
        "srcMeter": "Compteur phase {{phase}} · {{serial}}",
        "s5": {
            "title": "Vérifiez avant de créer",
            "sub": "Le site apparaît ensuite dans votre périmètre.",
            "inverter": "Onduleur"
        },
        "recap": {
            "title": "Récapitulatif",
            "client": "Client",
            "site": "Site",
            "address": "Adresse",
            "power": "Puissance",
            "phase": "Raccordement",
            "exploitant": "Exploitant",
            "status": "Le site sera créé avec le statut « En mise en service ». Les mesures apparaîtront après le raccordement des sources.",
            "note": "Le site sera créé avec le statut « En mise en service ». Les mesures apparaîtront après le raccordement des sources."
        }
    },
    "mes": {
        "title": "Mise en service",
        "sub": "Faites avancer chaque mise en service. L'exploitant valide l'étape finale.",
        "plan": "+ Planifier une MES"
    },
    "col": {
        "planned": "Planifiée",
        "inProgress": "En cours",
        "toValidate": "À valider par l’exploitant",
        "toFix": "À corriger",
        "empty": "Aucune mise en service ici."
    },
    "card": {
        "when": {
            "planned": "Prévue le {{date}}",
            "inProgress": "Commencée le {{date}}",
            "toValidate": "Envoyée le {{date}}",
            "toFix": "Retournée le {{date}}"
        },
        "progress": "Avancement : {{done}} sur {{total}}",
        "action": {
            "start": "Démarrer la MES",
            "continue": "Continuer la checklist",
            "view": "Voir la checklist",
            "fix": "Corriger et renvoyer"
        },
        "started": "Mise en service démarrée : {{site}}.",
        "korbousNote": "Photo du tableau AC manquante"
    },
    "check": {
        "title": "Checklist · {{site}}",
        "sub": "{{done}} / {{total}} · {{state}}",
        "section": {
            "equipment": "Équipements",
            "link": "Raccordement et mesures",
            "proof": "Photos et procès-verbal",
            "client": "Client"
        },
        "item": {
            "inverterDeclared": "Onduleur déclaré",
            "inverterSerial": "N° de série de l’onduleur relevé",
            "panelsDeclared": "Panneaux déclarés",
            "meterL1": "Compteur phase 1 installé",
            "meterL2": "Compteur phase 2 installé",
            "meterL3": "Compteur phase 3 installé",
            "gatewayInstalled": "Passerelle installée",
            "sourcesLinked": "Sources reliées à la plateforme",
            "firstMeasure": "Première mesure reçue",
            "phasesPresent": "Les 3 phases présentes",
            "measures24h": "Mesures reçues sur 24 h",
            "photosPanels": "Photos des panneaux",
            "photoInverter": "Photo de l’onduleur",
            "photoAcBoard": "Photo du tableau AC",
            "photoDcBoard": "Photo du tableau DC",
            "pvSigned": "Procès-verbal signé par le client",
            "clientLinked": "Client lié au site",
            "clientBriefed": "Client informé du fonctionnement"
        },
        "done": "Fait",
        "todo": "À faire",
        "missing": "Manquant : à corriger",
        "returned": "Retournée par l’exploitant",
        "waiting": "Checklist envoyée : l’exploitant la vérifie.",
        "remaining_one": "Encore {{count}} étape avant l’envoi.",
        "remaining_other": "Encore {{count}} étapes avant l’envoi.",
        "close": "Fermer",
        "send": "Envoyer à l’exploitant",
        "resend": "Renvoyer à l’exploitant",
        "sent": "Checklist envoyée à l’exploitant : {{site}}."
    },
    "plan": {
        "title": "Planifier une mise en service",
        "sub": "L’exploitant de {{org}} est prévenu et valide ensuite la MES.",
        "site": "Site",
        "ext": "{{site}} · extension +{{kwc}} kWc",
        "extShort": "extension",
        "date": "Date",
        "slot": "Créneau",
        "fullDay": "Journée entière",
        "team": "Équipe sur place",
        "teamHelp": "Anis Bouzid + 1 aide",
        "teamAlone": "Anis Bouzid seul",
        "notify": "Client prévenu",
        "notifyYes": "Oui, par SMS et e-mail",
        "notifyNo": "Non",
        "remarks": "Remarques pour l’exploitant",
        "remarksPh": "Accès, matériel à prévoir…",
        "hint": "Le jour J, suivez les étapes dans « Mise en service » : équipements, compteur relié, photos et procès-verbal signé.",
        "submit": "Planifier",
        "done": "Mise en service planifiée : {{site}} le {{date}}."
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
}),"[project]/src/locales/fr/phone.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "close": "Fermer",
    "suggestions": "Questions suggérées",
    "question": "Votre question",
    "placeholder": "Écrivez votre question…",
    "send": "Envoyer",
    "typing": "L'assistant écrit…",
    "log": "Conversation avec l'assistant",
    "language": {
        "title": "Langue",
        "saved": "Langue enregistrée : {{lang}}"
    },
    "password": {
        "title": "Mot de passe",
        "current": "Mot de passe actuel",
        "next": "Nouveau mot de passe",
        "confirm": "Confirmer le nouveau mot de passe",
        "mismatch": "Les deux mots de passe ne correspondent pas",
        "done": "Mot de passe modifié."
    },
    "profile": {
        "title": "Mes informations",
        "name": "Nom",
        "email": "Adresse e-mail",
        "phone": "Téléphone",
        "changePassword": "Changer mon mot de passe"
    },
    "sessions": {
        "title": "Mes sessions",
        "current": "Cet appareil",
        "revoke": "Déconnecter",
        "revokeAria": "Déconnecter {{device}}",
        "revoked": "Session fermée : {{device}}",
        "revokeOthers": "Tout déconnecter sauf cet appareil",
        "revokedAll": "Les autres sessions sont fermées."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/planning.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "Planning MES/MNT",
    "sub": {
        "admin": "Mises en service (MES) et maintenances (MNT) de vos sites. L’exploitant planifie ; vous voyez tout.",
        "exploitant": "Mises en service (MES) et maintenances (MNT) de vos sites. Glissez une demande « À planifier » dans un jour pour l’affecter à un technicien.",
        "installateur": "Vos mises en service à venir et les maintenances de vos installations."
    },
    "prevWeek": "Semaine précédente",
    "today": "Aujourd’hui",
    "nextWeek": "Semaine suivante",
    "week": "Semaine du {{from}} au {{to}}",
    "legend": {
        "mes": "Mise en service",
        "mnt": "Maintenance"
    },
    "toPlan": "À planifier",
    "requests_one": "{{count}} demande",
    "requests_other": "{{count}} demandes",
    "col": {
        "site": "Site",
        "type": "Type",
        "reason": "Motif",
        "before": "Souhaité avant",
        "report": "Rapport",
        "period": "Période",
        "sites": "Sites",
        "created": "Créé le",
        "frequency": "Fréquence",
        "recipients": "Destinataires",
        "state": "État"
    },
    "noRequests": "Aucune demande à planifier",
    "noRequestsHint": "Les nouvelles demandes de maintenance apparaîtront ici.",
    "dragHint": "Glisser vers un jour pour planifier",
    "pendingValidation": "À valider par l’exploitant",
    "days": {
        "short": [
            "Lun",
            "Mar",
            "Mer",
            "Jeu",
            "Ven",
            "Sam",
            "Dim"
        ],
        "long": [
            "Lundi",
            "Mardi",
            "Mercredi",
            "Jeudi",
            "Vendredi",
            "Samedi",
            "Dimanche"
        ]
    },
    "detail": {
        "type": "Type",
        "when": "Date et heure",
        "tech": "Technicien",
        "note": "Remarques",
        "status": "Statut",
        "planned": "Planifié",
        "cancel": "Annuler ce créneau",
        "cancelled": "Créneau annulé."
    },
    "plan": {
        "action": "Planifier…",
        "title": "Planifier la demande",
        "date": "Date",
        "time": "Heure",
        "tech": "Technicien",
        "techPlaceholder": "Choisir un technicien",
        "submit": "Planifier",
        "before": "Souhaité avant le {{date}}.",
        "done": "{{site}} planifié avec {{name}}.",
        "errors": {
            "date": "Choisissez une date",
            "time": "Indiquez l’heure",
            "tech": "Choisissez un technicien"
        }
    },
    "mes": {
        "button": "+ Planifier une MES",
        "title": "Planifier une mise en service",
        "sub": "L’exploitant de {{org}} est prévenu et valide ensuite la MES.",
        "site": "Site",
        "date": "Date",
        "slot": "Créneau",
        "fullDay": "Journée entière",
        "team": "Équipe sur place",
        "teamHelp": "{{name}} + 1 aide",
        "teamAlone": "{{name}} seul",
        "notified": "Client prévenu",
        "notifiedYes": "Oui, par SMS et e-mail",
        "notifiedNo": "Non",
        "remarks": "Remarques pour l’exploitant",
        "remarksPh": "Accès, matériel à prévoir…",
        "hint": "Le jour J, suivez les étapes dans « Mise en service » : équipements, compteur relié, photos et procès-verbal signé.",
        "submit": "Planifier",
        "done": "MES planifiée pour {{site}} : l’exploitant est prévenu.",
        "targetNew": "{{name}} · {{kwc}} kWc · {{phase}}",
        "targetExt": "{{name}} · extension +{{ext}} kWc",
        "errors": {
            "site": "Choisissez un site",
            "date": "Choisissez une date",
            "past": "La date doit être aujourd’hui ou plus tard"
        }
    },
    "phase": {
        "mono": "Monophasé",
        "tri": "Triphasé"
    },
    "addr": {
        "villa-hammamet": "Route touristique, Hammamet",
        "maison-korba": "Route de Menzel Bouzelfa, Korba",
        "kiosque-soliman": "Avenue Habib Bourguiba, Soliman",
        "dar-kelibia": "Route de la plage, Kélibia",
        "residence-nabeul-centre": "Avenue Farhat Hached, Nabeul",
        "ferme-grombalia": "Route de Grombalia, Grombalia",
        "atelier-menzel-temime": "Zone artisanale, Menzel Temime"
    },
    "dur": {
        "h": "{{h}} h",
        "hm": "{{h}} h {{m}}"
    },
    "tech": {
        "weekOf": "Semaine du {{from}} au {{to}}",
        "title": "Mon planning",
        "days": "Jours de la semaine",
        "count_one": "{{count}} intervention",
        "count_other": "{{count}} interventions",
        "today": "Aujourd’hui · {{day}} {{date}}",
        "type": {
            "critical": "Critique",
            "major": "Majeure",
            "maintenance": "Maintenance",
            "mes": "Mise en service",
            "unavail": "Indisponible"
        },
        "openJob": "Ouvrir l’intervention",
        "unavail": "Déclarer une indisponibilité",
        "unavailSub": "Vous ne serez pas planifié sur ce créneau.",
        "unavailSubmit": "Déclarer",
        "unavailDone": "Indisponibilité enregistrée.",
        "from": "Début",
        "to": "Fin",
        "reason": "Motif",
        "errors": {
            "order": "L’heure de fin doit suivre l’heure de début"
        },
        "empty": "Rien de prévu",
        "emptyHint": "Aucune intervention planifiée pour cette période."
    },
    "fx": {
        "repair": "Dépannage",
        "annualCheck": "Contrôle annuel",
        "phase3": "Phase 3",
        "endMes": "Fin de MES",
        "cleaning": "Nettoyage",
        "extension": "Extension 2 kWc",
        "isolation": "Défaut d’isolement onduleur",
        "semestrial": "Maintenance semestrielle",
        "repairIso": "Dépannage · défaut d’isolement",
        "offlineGateway": "Site hors ligne · passerelle",
        "endMesWith": "Fin de mise en service, avec {{who}}",
        "cleaningPanels": "Nettoyage des panneaux",
        "mes": "Mise en service",
        "monthly": "Bilan mensuel",
        "availability": "Disponibilité des sites",
        "dailyExport": "Export mesures journalières",
        "monthlyShort": "Bilan mensuel",
        "availabilityShort": "Disponibilité"
    },
    "reports": {
        "title": "Rapports",
        "sub": "Rapports de vos sites, prêts à télécharger ou envoyés automatiquement.",
        "generated": "Rapports générés",
        "auto": "Envois automatiques",
        "none": "Aucun rapport",
        "noneHint": "Créez un rapport avec le formulaire.",
        "noAuto": "Aucun envoi automatique",
        "noAutoHint": "Cochez « Envoyer automatiquement chaque mois » en créant un rapport."
    },
    "download": "Télécharger",
    "formatPages_one": "{{format}} · {{count}} page",
    "formatPages_other": "{{format}} · {{count}} pages",
    "sitesCount_one": "{{count}} site",
    "sitesCount_other": "{{count}} sites",
    "freq": {
        "monthly1": "Le 1er de chaque mois",
        "weekly1": "Chaque lundi"
    },
    "state": {
        "active": "Actif",
        "paused": "Suspendu"
    },
    "auto": {
        "pause": "Suspendre l’envoi",
        "resume": "Reprendre l’envoi",
        "remove": "Supprimer",
        "paused": "Envoi suspendu.",
        "resumed": "Envoi repris.",
        "removed": "Envoi automatique supprimé."
    },
    "type": {
        "energy": "Bilan énergétique",
        "availability": "Disponibilité des sites",
        "tickets": "Tickets et interventions",
        "measures": "Export des mesures"
    },
    "create": {
        "title": "Créer un rapport",
        "type": "Type",
        "sites": "Sites",
        "allSites": "Tous mes sites ({{count}})",
        "period": "Période",
        "format": "Format",
        "excel": "Excel (.xlsx)",
        "auto": "Envoyer automatiquement chaque mois",
        "submit": "Créer le rapport",
        "done": "Rapport « {{name}} » créé.",
        "autoOn": "Envoi automatique mensuel activé.",
        "errors": {
            "type": "Choisissez un type de rapport",
            "sites": "Choisissez les sites",
            "period": "Choisissez une période",
            "measuresFormat": "L’export des mesures est disponible en CSV ou Excel."
        }
    },
    "csv": {
        "date": "Date",
        "site": "Site",
        "production": "Production (kWh)"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/sites.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"status\":{\"ok\":\"En service\",\"fault\":\"En défaut\",\"offline\":\"Hors ligne\",\"commissioning\":\"En mise en service\",\"disabled\":\"Désactivé\"},\"quality\":{\"complete\":\"Complètes\",\"estimated\":\"Estimées\",\"missing\":\"Données manquantes\"},\"phase\":{\"single\":\"Monophasé\",\"three\":\"Triphasé\"},\"view\":{\"label\":\"Affichage\",\"list\":\"Liste\",\"map\":\"Carte\"},\"filters\":{\"all\":\"Tous\",\"status\":\"Statut\",\"client\":\"Client\",\"phase\":\"Raccordement\",\"exploitant\":\"Exploitant\"},\"list\":{\"title\":\"Sites\",\"add\":\"+ Ajouter un site\",\"create\":\"+ Créer un site\",\"searchLabel\":\"Rechercher un site\",\"searchPlaceholder\":\"Rechercher un site, un client, une ville…\",\"excelHint\":\"Tableau mis en forme, une feuille par site\",\"emptyTitle\":\"Aucun site pour l’instant\",\"emptyHint\":\"Les sites de votre périmètre apparaîtront ici dès qu’ils seront créés.\",\"emptyInstaller\":\"Créez votre premier site pour suivre ses équipements et sa mise en service.\",\"error\":\"Impossible de charger les sites. Vos données ne sont pas perdues : réessayez dans un instant.\",\"cols\":{\"site\":\"Site\",\"client\":\"Client\",\"power\":\"Puissance\",\"phase\":\"Raccordement\",\"status\":\"Statut\",\"prod\":\"Production aujourd'hui\",\"last\":\"Dernière mesure\",\"quality\":\"Données\"}},\"csv\":{\"city\":\"Ville\",\"kwc\":\"Puissance (kWc)\",\"prod\":\"Production aujourd’hui (kWh)\"},\"menu\":{\"open\":\"Ouvrir la fiche du site\",\"energy\":\"Voir l’énergie\",\"tickets\":\"Tickets du site\",\"sources\":\"Vérifier les sources\",\"edit\":\"Modifier le site\",\"editInfo\":\"Modifier les informations\",\"assignExploitant\":\"Affecter un exploitant\",\"assignTechnician\":\"Affecter un technicien\",\"requestIntervention\":\"Demander une intervention\",\"disable\":\"Désactiver le site\",\"reactivate\":\"Réactiver le site\",\"reactivated\":\"{{name}} est réactivé.\"},\"edit\":{\"title\":\"Modifier le site\",\"name\":\"Nom du site\",\"city\":\"Ville\",\"kwc\":\"Puissance installée (kWc)\",\"phase\":\"Raccordement\",\"client\":\"Client lié\",\"note\":\"Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d’audit.\",\"saved\":\"Le site « {{name}} » est mis à jour.\"},\"create\":{\"title\":\"Ajouter un site\",\"sub\":\"Nouveau site de votre organisation\",\"note\":\"Le site est créé « En mise en service » : l’installateur ajoute ensuite ses équipements. La création est inscrite au journal d’audit.\",\"submit\":\"Ajouter le site\",\"done\":\"Le site « {{name}} » est ajouté.\"},\"assign\":{\"title\":{\"exploitant\":\"Affecter un exploitant\",\"technician\":\"Affecter un technicien\",\"request\":\"Demander une intervention\"},\"opt\":{\"exploitant\":\"Exploitant · {{count}} sites suivis\",\"exploitante\":\"Exploitante · {{count}} sites suivis\",\"current\":\" · exploitant actuel\",\"currentF\":\" · exploitante actuelle\",\"technician_one\":\"Technicien · {{count}} intervention cette semaine\",\"technician_other\":\"Technicien · {{count}} interventions cette semaine\",\"assigned\":\" · affecté actuellement\",\"subcontractor\":\"Sous-traitant · contrat jusqu’au {{date}}\"},\"notify\":{\"exploitant\":\"Prévenir l’exploitant par e-mail\",\"technician\":\"Prévenir le technicien par notification\",\"request\":\"Prévenir l’exploitant par e-mail\"},\"hint\":{\"exploitant\":\"Les tickets ouverts du site passent au nouvel exploitant.\",\"technician\":\"Le technicien reçoit les nouvelles alarmes de ce site.\",\"request\":\"Les tickets ouverts du site passent au nouvel exploitant.\"},\"submit\":\"Affecter\",\"doneExploitant\":\"{{name}} est l’exploitant de {{site}}.\",\"doneTechnician\":\"{{name}} est affecté à {{site}}.\",\"doneRequest\":\"Demande d’intervention envoyée à {{name}} pour {{site}}.\"},\"disable\":{\"title\":\"Désactiver le site ?\",\"warning\":\"Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.\",\"reason\":\"Motif\",\"reasons\":{\"ended\":\"Contrat terminé\",\"dismantled\":\"Installation démontée\",\"other\":\"Autre\"},\"submit\":\"Désactiver le site\",\"done\":\"{{name}} est désactivé.\"},\"map\":{\"aria\":\"Carte illustrative des sites dans le Cap Bon\",\"caption\":\"Carte illustrative · fournisseur de carte à choisir\",\"zoomIn\":\"Zoomer\",\"zoomOut\":\"Dézoomer\",\"tunis\":\"Tunis →\",\"gulfTunis\":\"Golfe de Tunis\",\"gulfHammamet\":\"Golfe de Hammamet\",\"capBon\":\"Cap Bon\",\"park\":\"Parc\",\"sea\":{\"hammamet\":\"Golfe de Hammamet\",\"tunis\":\"Golfe de Tunis\"},\"power\":\"Puissance\",\"prodToday\":\"Production aujourd’hui\",\"open\":\"Ouvrir la fiche\",\"energy\":\"Voir l’énergie\",\"listLabel\":\"Liste des sites sur la carte\"},\"data\":{\"street\":{\"villa\":\"Route touristique, Hammamet\",\"korba\":\"Rue de la Corniche, Korba\",\"residence\":\"Avenue Habib Bourguiba, Nabeul\",\"ferme\":\"Route de Grombalia, Grombalia\",\"dar\":\"Rue de la Plage, Kélibia\",\"atelier\":\"Zone artisanale, Menzel Temime\",\"kiosque\":\"Place du Marché, Soliman\"},\"access\":{\"villa\":\"Portail côté route, clé chez le client\",\"korba\":\"Portail à digicode, accès par l’arrière\",\"residence\":\"Gardien à l’entrée, toit par l’escalier B\",\"ferme\":\"Chemin de terre, appeler le fermier avant\",\"dar\":\"Clé chez le gardien voisin\",\"atelier\":\"Atelier ouvert de 8 h à 17 h\",\"kiosque\":\"Accès libre pendant les heures d’ouverture\"}},\"file\":{\"client\":\"Client\",\"exploitant\":\"Exploitant\",\"since\":\"depuis {{since}}\",\"edit\":\"Modifier\",\"checkAll\":\"Vérifier les sources\",\"check\":\"Vérifier\",\"close\":\"Fermer\",\"backToList\":\"Retour à la liste des sites\",\"notFoundTitle\":\"Site introuvable\",\"notFoundHint\":\"Ce site n’existe pas.\",\"outOfScopeTitle\":\"Site hors de votre périmètre\",\"outOfScopeHint\":\"Ce site n’est pas rattaché à votre compte. Rien n’est affiché pour protéger les données des autres organisations.\",\"tabs\":{\"label\":\"Sections de la fiche site\",\"overview\":\"Aperçu\",\"equipment\":\"Équipements\",\"sources\":\"Sources de mesure\",\"docs\":\"Photos et documents\",\"mes\":\"Historique MES\"},\"today\":\"Aujourd'hui · Production et consommation\",\"gapSince\":\"⚠ Données manquantes depuis {{time}}\",\"noMeasure\":\"Aucune mesure pour l’instant\",\"noMeasureTitle\":\"Aucune mesure reçue\",\"noMeasureHint\":\"Les courbes apparaîtront dès la première mesure validée à la mise en service. Une mesure absente n’est jamais comptée comme zéro.\",\"missing\":\"Données manquantes\",\"chartAria\":\"Courbe du jour : production et consommation\",\"chartAriaGap\":\"Courbe du jour : production et consommation jusqu’à {{time}}, puis données manquantes\",\"prod\":\"Production\",\"cons\":\"Consommation\",\"auto\":\"Autoconsommation\",\"inj\":\"Injection\",\"steg\":\"Complément STEG\",\"totalsOk\":\"Totaux du jour, de 00:00 à {{time}}.\",\"totalsGap_one\":\"Totaux calculés sans la période manquante (depuis {{time}}, {{count}} point de mesure absent) : une mesure manquante n’est jamais comptée comme zéro.\",\"totalsGap_other\":\"Totaux calculés sans la période manquante (depuis {{time}}, {{count}} points de mesure absents) : une mesure manquante n’est jamais comptée comme zéro.\",\"totalsNone\":\"Aucune mesure : les totaux ne sont pas disponibles (—), ils ne sont pas comptés comme zéro.\",\"info\":\"Informations\",\"linkedClient\":\"Client lié\",\"clientAccess\":\"accès client actif\",\"commissioning\":\"Mise en service\",\"validatedBy\":\"validée par {{name}}\",\"scheduled\":\"prévue le {{date}}\",\"installer\":\"Installateur\",\"coords\":\"Coordonnées\",\"nextMaintenance\":\"Prochaine maintenance\",\"location\":\"Localisation\",\"gov\":\"Gouvernorat de {{name}}\",\"street\":\"Route\",\"copy\":\"Copier\",\"copied\":\"Coordonnées copiées : {{coords}}\",\"orientation\":\"Orientation des panneaux\",\"orientValue\":\"{{dir}} · inclinaison {{tilt}}°\",\"dirs\":{\"south\":\"Sud\",\"southEast\":\"Sud-Est\"},\"access\":\"Accès technicien\",\"distance\":\"Distance de l’exploitant\",\"distanceValue\":\"{{km}} km · environ {{min}} min\",\"route\":\"Itinéraire\",\"routeToast\":\"Itinéraire vers {{name}} préparé : environ {{min}} min depuis votre position.\",\"allSites\":\"Voir tous mes sites\",\"map\":{\"type\":\"Type de carte\",\"plan\":\"Plan\",\"satellite\":\"Satellite\",\"full\":\"Plein écran\",\"exitFull\":\"Quitter le plein écran\",\"ariaPlan\":\"Carte : {{name}}, vue plan\",\"ariaSat\":\"Vue satellite : toiture de {{name}} avec ses panneaux\"},\"sources\":\"Sources de mesure\",\"noSources\":\"Aucune source de mesure\",\"noSourcesHint\":\"Les sources apparaissent quand l’installateur ajoute les équipements du site.\",\"cols\":{\"equipment\":\"Équipement\",\"serial\":\"N° de série\",\"measure\":\"Mesure\",\"last\":\"Dernière mesure\",\"completeness\":\"Complétude 24 h\",\"state\":\"État\",\"actions\":\"Actions\",\"role\":\"Rôle\",\"installed\":\"Installé le\"},\"what\":{\"production\":\"Production\",\"consumption\":\"Consommation\",\"consumptionPhase\":\"Consommation · Phase {{n}}\"},\"src\":{\"offline\":\"Hors ligne\",\"late\":\"En retard\",\"ok\":\"En ligne\",\"fault\":\"En défaut\",\"pending\":\"En attente\"},\"equipment\":\"Équipements\",\"equipmentSub\":\"Onduleur et compteurs reliés au site.\",\"noEquipment\":\"Aucun équipement\",\"noEquipmentHint\":\"Les équipements sont ajoutés par l’installateur à la création du site.\",\"role\":{\"inverter\":\"Onduleur\",\"meter\":\"Compteur d’énergie\",\"meterPhase\":\"Compteur d’énergie · Phase {{n}}\"},\"docs\":\"Photos et documents\",\"docsSub_one\":\"{{count}} fichier joint au site\",\"docsSub_other\":\"{{count}} fichiers joints au site\",\"noDocs\":\"Aucun document\",\"noDocsHint\":\"Les photos et documents du site apparaîtront ici.\",\"openDoc\":\"Ouvrir\",\"download\":\"Télécharger\",\"downloadToast\":\"Téléchargement de « {{name}} » préparé par le serveur.\",\"type\":{\"photo\":\"Photo\",\"doc\":\"Document\"},\"doc\":{\"photoRoof\":\"Photo · toiture, vue d’ensemble\",\"photoPanels\":\"Photo · panneaux\",\"photoInverter\":\"Photo · onduleur\",\"photoMeters\":\"Photo · compteurs\",\"photoAccess\":\"Photo · accès au site\",\"docDiagram\":\"Schéma électrique\",\"docDatasheet\":\"Fiches techniques des équipements\",\"docCommissioning\":\"Procès-verbal de mise en service\",\"docClientForm\":\"Fiche client signée\"},\"mes\":\"Historique de la mise en service\",\"mesSub\":\"Du plus récent au plus ancien.\",\"noMes\":\"Aucune étape de mise en service\",\"noMesHint\":\"L’historique se remplit dès la demande de mise en service.\",\"mesKind\":{\"requested\":\"Mise en service demandée\",\"checked\":\"Contrôle sur site réalisé\",\"validated\":\"Mise en service validée\",\"scheduled\":\"Mise en service planifiée\"},\"by\":\"par {{name}}\"},\"check\":{\"eyebrow\":\"Vérification\",\"subAll\":\"Toutes les sources ({{count}}) · {{kwc}} kWc · {{phase}}\",\"at\":\"Vérifié à {{time}}\",\"none\":\"Aucun problème détecté\",\"points_one\":\"{{count}} point à traiter\",\"points_other\":\"{{count}} points à traiter\",\"readOnlyNote\":\"La vérification lit les mesures reçues. Elle ne modifie aucune donnée et n’agit pas sur l’équipement.\",\"rerun\":\"Relancer\",\"createTicket\":\"Créer un ticket\",\"labels\":{\"rx\":\"Réception des mesures\",\"ts\":\"Horodatage\",\"counter\":\"Compteur d’énergie\",\"plausible\":\"Valeurs plausibles\",\"cp\":\"Complétude sur 7 jours\",\"phases\":\"Phases\",\"inverter\":\"État de l’onduleur\"},\"rx\":{\"off\":\"Aucune mesure depuis le {{since}}. Vérifiez la passerelle et la connexion internet.\",\"late\":\"Dernière mesure à {{since}} : retard de plus de 30 min.\",\"ok\":\"Dernière mesure reçue il y a 4 min.\",\"none\":\"Aucune mesure reçue pour l’instant : la source attend sa mise en service.\"},\"ts\":\"Heure de l’équipement alignée sur la plateforme (écart inférieur à 1 s).\",\"counter\":\"Index toujours croissant, aucune remise à zéro.\",\"plausible\":\"Puissance mesurée entre 0 et {{max}}, cohérente avec l’installation.\",\"cp\":{\"count_one\":\"{{count}} trou de mesure : {{list}}.\",\"count_other\":\"{{count}} trous de mesure : {{list}}.\",\"source\":\"Complétude 24 h : {{pct}}.\",\"missing\":\"Ces périodes ne sont pas comptées comme zéro.\",\"estimated\":\"Elles restent signalées « Estimées ».\",\"ok\":\"100 % des mesures attendues sont présentes.\",\"none\":\"Aucune mesure validée pour l’instant : la complétude n’est pas calculée.\"},\"gap\":{\"since\":\"depuis {{time}} aujourd’hui\",\"phase\":\"la phase {{n}} le {{date}}\",\"day\":\"le {{date}}\"},\"gapJoin\":\"{{a}}, et {{b}}\",\"phases\":\"Les 3 phases sont présentes.\",\"inverterFault\":\"Défaut d’isolement signalé depuis 12:33. Un ticket critique est ouvert.\"},\"tech\":{\"title\":\"Mes sites\",\"kicker\":\"{{org}} · {{count}} sites\",\"mapAria\":\"Carte de mes sites dans le Cap Bon\",\"you\":\"Vous\",\"searchLabel\":\"Rechercher un site\",\"searchPlaceholder\":\"Rechercher un site ou une ville\",\"km\":\"à {{km}} km\",\"intervention\":\"Intervention {{time}}\",\"mes\":\"MES {{date}}\",\"statusLine\":\"{{status}} · dernière mesure {{time}}\",\"route\":\"Itinéraire\",\"file\":\"Fiche du site\",\"routeToast\":\"Itinéraire vers {{name}} ouvert dans votre application de cartes.\",\"emptyTitle\":\"Aucun site affecté\",\"emptyHint\":\"Vous n’avez aucun site affecté dans « {{org}} ». Changez d’organisation depuis l’onglet Plus.\"}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/support.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "title": "Support",
    "sub": "Une question sur la plateforme ? L’équipe STARK vous répond. Le support reste disponible en lecture seule.",
    "ticketsNote": "Un problème sur une installation (panne, alarme, production en baisse) ? Il se traite par un ticket, pas par le support.",
    "ticketsLink": "Aller aux tickets",
    "human": {
        "text": "Discussion en direct avec un conseiller STARK. Du lundi au samedi, 08:00 – 18:00.",
        "available": "2 conseillers disponibles · attente estimée 5 min",
        "start": "Démarrer la discussion"
    },
    "write": {
        "title": "Écrire une demande",
        "text": "Réponse écrite sous 1 jour ouvré. Suivez-la dans « Mes demandes ».",
        "new": "+ Nouvelle demande"
    },
    "ai": {
        "title": "Assistant IA",
        "text": "Réponse immédiate sur vos données. Il ne remplace pas un conseiller.",
        "ask": "Poser une question",
        "sub": "Il répond et propose des liens. Il n’agit à votre place sur rien.",
        "close": "Fermer",
        "send": "Envoyer",
        "suggest": {
            "missing": "Pourquoi « Données manquantes » ?",
            "trial": "Que se passe-t-il à la fin de l’essai ?",
            "action": "Peux-tu agir à ma place ?"
        },
        "answer": {
            "missing": "Quand un compteur n’envoie plus de mesures, la période n’est jamais comptée comme zéro. Elle apparaît hachurée et les totaux indiquent qu’ils sont incomplets.",
            "trial": "À la fin des 15 jours d’essai, le compte passe en lecture seule : vous consultez et exportez vos données, mais rien ne peut être modifié. Seul STARK change ce statut ; écrivez au support.",
            "action": "Non. Je réponds et je propose des liens, mais je ne crée, ne modifie et ne ferme rien.",
            "invite": "Une invitation part par e-mail. Si elle n’arrive pas, vérifiez l’adresse et les courriers indésirables, puis écrivez au support.",
            "fallback": "Je n’ai pas assez d’éléments pour répondre avec certitude. Pour un problème sur une installation, ouvrez un ticket ; sinon, parlez à un humain."
        },
        "ticketsLink": "Aller aux tickets",
        "noAction": "L’assistant ne fait aucune action technique à votre place."
    },
    "chat": {
        "title": "Parler à un humain",
        "sub": "Discussion en direct avec un conseiller STARK",
        "end": "Terminer la discussion",
        "connecting": "Connexion à un conseiller…",
        "joined": "Sana K. a rejoint la discussion",
        "hello": "Bonjour, je suis conseillère STARK. Comment puis-je vous aider ?",
        "reply": "Merci pour votre message, je regarde cela tout de suite.",
        "adviser": "Sana K. · Support STARK",
        "write": "Écrire un message…",
        "send": "Envoyer"
    },
    "list": {
        "title": "Mes demandes",
        "count_enterprise_one": "{{count}} demande · toute votre entreprise",
        "count_enterprise_other": "{{count}} demandes · toute votre entreprise",
        "count_team_one": "{{count}} demande · vos demandes et celles de votre équipe",
        "count_team_other": "{{count}} demandes · vos demandes et celles de votre équipe",
        "count_mine_one": "{{count}} demande · vos demandes",
        "count_mine_other": "{{count}} demandes · vos demandes",
        "empty": "Aucune demande pour le moment",
        "emptyHint": "Écrivez une demande ou parlez à un humain.",
        "col": {
            "request": "Demande",
            "status": "Statut",
            "last": "Dernière activité"
        }
    },
    "category": {
        "account": "Compte et accès",
        "data": "Données et mesures",
        "reports": "Rapports et exports",
        "bills": "Factures estimées",
        "other": "Autre question"
    },
    "status": {
        "waitStark": "En attente STARK",
        "answered": "Réponse reçue",
        "inProgress": "En cours",
        "resolved": "Résolu"
    },
    "when": {
        "today": "Aujourd’hui, {{time}}",
        "yesterday": "Hier, {{time}}"
    },
    "thread": {
        "opened": "{{id}} · ouverte le {{date}} à {{time}}",
        "adviser": "{{name}} · Support STARK",
        "attachment": "Pièce jointe : {{name}}",
        "replyLabel": "Répondre",
        "replyPh": "Répondre au support…",
        "send": "Envoyer",
        "sent": "Message envoyé au support."
    },
    "form": {
        "title": "Nouvelle demande",
        "category": "Catégorie",
        "site": "Site concerné",
        "optional": "(facultatif)",
        "noSite": "Aucun site en particulier",
        "subject": "Objet",
        "subjectPh": "Ex. : un utilisateur ne reçoit pas son e-mail",
        "description": "Description",
        "descriptionPh": "Décrivez ce qui se passe et depuis quand.",
        "attach": "+ Ajouter une capture d’écran",
        "removeFile": "Retirer la capture",
        "submit": "Envoyer la demande",
        "copy": "Copie envoyée à {{email}}",
        "sent": "Demande {{id}} envoyée à l’équipe STARK."
    },
    "faq": {
        "title": "Questions fréquentes",
        "missing": {
            "q": "Pourquoi certaines valeurs affichent « Données manquantes » ?",
            "a": "Quand un compteur n’envoie plus de mesures, la période n’est jamais comptée comme zéro. Elle apparaît hachurée et les totaux indiquent qu’ils sont incomplets."
        },
        "trial": {
            "q": "Que se passe-t-il à la fin des 15 jours d’essai ?",
            "a": "Le compte passe en lecture seule : vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut ; écrivez au support."
        },
        "ai": {
            "q": "L’assistant IA peut-il agir à ma place ?",
            "a": "Non. Il répond et propose des liens, mais ne crée, ne modifie et ne ferme rien. Ses réponses sont à vérifier."
        },
        "meter": {
            "q": "Comment rattacher un compteur à un nouveau site ?",
            "a": "Dans Mise en service, étape « Compteur », choisissez le compteur proposé. Les premières mesures arrivent sous 15 minutes."
        }
    },
    "seed": {
        "r0185": {
            "subject": "Prolonger l’essai gratuit de 15 jours",
            "m1": "Notre essai se termine demain. Nous avons besoin de quelques jours de plus pour terminer la mise en service.",
            "m2": "Bien reçu. Votre demande est transmise au responsable STARK qui peut prolonger l’essai. Réponse sous 24 h."
        },
        "r0179": {
            "subject": "Un utilisateur ne reçoit pas son e-mail d’invitation",
            "m1": "Un technicien invité hier ne reçoit pas son e-mail d’invitation. Pouvez-vous vérifier l’adresse ?",
            "m2": "Nous avons renvoyé l’invitation. Pensez à vérifier les courriers indésirables."
        },
        "r0158": {
            "subject": "Écart entre facture estimée et facture STEG",
            "m1": "La facture estimée d’octobre est supérieure de 4 % à la facture STEG reçue.",
            "m2": "L’écart vient d’un REPORT non validé. Il est corrigé et la facture estimée est recalculée."
        },
        "r0188": {
            "subject": "Un technicien ne voit pas ses tâches",
            "m1": "Rami (technicien) ne voit aucune tâche depuis ce matin alors que je lui en ai affecté deux.",
            "m2": "Son accès était limité à un seul site. C’est corrigé côté STARK : il voit maintenant ses 2 tâches. Pouvez-vous confirmer ?"
        },
        "r0181": {
            "subject": "Export CSV incomplet pour Maison Korba",
            "m1": "L’export CSV de Maison Korba s’arrête au 03/12. Il manque les 3 derniers jours.",
            "m2": "Nous regardons l’export. Les jours manquants restent vides, jamais à zéro. Retour demain."
        },
        "r0163": {
            "subject": "Code défaut inconnu sur un onduleur",
            "m1": "L’onduleur de Ferme Grombalia affiche un code défaut que je ne trouve pas dans le référentiel.",
            "m2": "Le code est ajouté au référentiel avec sa description. Il apparaît dans les tickets."
        },
        "r0190": {
            "subject": "Le compteur du site Kélibia n’apparaît pas",
            "m1": "J’ai terminé la mise en service à Kélibia mais aucune mesure n’arrive depuis 2 jours.",
            "m2": "Le compteur est bien déclaré. Nous vérifions sa liaison avec la source de données et revenons vers vous aujourd’hui."
        },
        "r0176": {
            "subject": "Inviter un client final par e-mail",
            "m1": "Comment inviter un client final qui n’a pas encore d’adresse e-mail ?",
            "m2": "Le client doit avoir une adresse e-mail pour recevoir son accès. Vous pouvez la renseigner dans Mes clients."
        }
    },
    "l2": {
        "title": "Support niveau 2",
        "sub": "Les demandes que les organisations font remonter à STARK.",
        "kpi": {
            "open": "Ouvertes",
            "openSub_one": "dont {{count}} haute",
            "openSub_other": "dont {{count}} hautes",
            "waiting": "En attente de l’organisation",
            "waitingSub": "relance après 48 h",
            "first": "Première réponse",
            "firstSub": "délai moyen",
            "resolved": "Résolues 30 jours"
        },
        "filterLabel": "Filtrer par statut",
        "filter": {
            "all": "Toutes",
            "new": "Nouvelles",
            "inProgress": "En cours",
            "waiting": "En attente",
            "resolved": "Résolues"
        },
        "empty": "Aucune demande dans cette vue",
        "col": {
            "id": "N°",
            "subject": "Sujet",
            "org": "Organisation",
            "requester": "Demandeur",
            "category": "Catégorie",
            "priority": "Priorité",
            "status": "Statut",
            "assignee": "Assigné",
            "age": "Âge"
        },
        "requester": {
            "admin": "Admin client",
            "exploitant": "Exploitant",
            "installateur": "Installateur"
        },
        "category": {
            "data": "Données",
            "account": "Compte",
            "bills": "Facture estimée",
            "ai": "IA"
        },
        "priority": {
            "high": "Haute",
            "normal": "Normale",
            "low": "Basse"
        },
        "status": {
            "new": "Nouvelle",
            "inProgress": "En cours",
            "waiting": "En attente",
            "escalated": "Escaladée",
            "resolved": "Résolue"
        },
        "ageNow": "< 1 h",
        "ageH": "{{count}} h",
        "ageD": "{{count}} j",
        "member": "Membre",
        "internalNote": "Note interne",
        "attachment": "Pièce jointe : {{name}}",
        "reply": "Répondre",
        "replyRequired": "Écrivez un message avant d’envoyer.",
        "internal": "Note interne (invisible pour l’organisation)",
        "changeStatus": "Changer le statut",
        "send": "Répondre",
        "addNote": "Ajouter la note",
        "context": "Contexte",
        "noteSaved": "Note interne enregistrée.",
        "replySent": "Réponse envoyée à {{org}}.",
        "statusChanged": "{{id}} : statut « {{status}} »."
    },
    "l2seed": {
        "l0142": {
            "subject": "Écart production Growatt vs compteur",
            "m1": "Sur Villa Hammamet, la production lue sur l’onduleur dépasse de 8 % celle du compteur depuis lundi. Capture jointe.",
            "m2": "Vérifier le rapport du transformateur de courant sur PZ-0192.",
            "m3": "Merci. Nous analysons les mesures de la semaine et revenons vers vous demain."
        },
        "l0141": {
            "subject": "Client ne reçoit pas l’invitation",
            "m1": "Notre client n’a reçu aucun e-mail d’invitation depuis deux heures."
        },
        "l0139": {
            "subject": "Facture estimée trop haute",
            "m1": "La facture estimée de novembre nous paraît trop haute par rapport au mois dernier.",
            "m2": "Pouvez-vous nous indiquer la date de la dernière facture STEG réelle ?"
        },
        "l0137": {
            "subject": "Assistant répond en anglais",
            "m1": "L’assistant répond en anglais alors que la langue de l’organisation est le français."
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/technicien.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "header": {
        "changeOrg": "Changer d'organisation, actuelle : {{name}}"
    },
    "tasks": {
        "title": "Mes tâches du jour",
        "stats": {
            "interventions_one": "intervention",
            "interventions_other": "interventions",
            "done_one": "terminée",
            "done_other": "terminées",
            "critical_one": "critique",
            "critical_other": "critiques"
        },
        "severity": {
            "critical": "Critique",
            "major": "Majeure",
            "done": "Terminée"
        },
        "titles": {
            "isolation": "Dépannage · défaut d’isolement",
            "meters": "Contrôle compteurs · site hors ligne",
            "mnt": "Maintenance préventive (MNT)",
            "inverterCheck": "Contrôle onduleur",
            "meterReading": "Relevé de compteur"
        },
        "addresses": {
            "korba": "Route de Menzel Bouzelfa, Korba",
            "hammamet": "Route touristique, Hammamet",
            "kelibia": "Rue de la Plage, Kélibia"
        },
        "doneAt": "Terminée à {{time}} · checklist envoyée",
        "start": "Démarrer l’intervention",
        "resume": "Reprendre l’intervention",
        "route": "Itinéraire",
        "routeToast": "Itinéraire vers {{site}} ({{address}}) ouvert dans votre application de cartes.",
        "emptyTitle": "Aucune tâche aujourd’hui",
        "emptyText": "Rien n’est prévu pour vous chez {{org}} aujourd’hui."
    },
    "more": {
        "kicker": "Compte et réglages",
        "title": "Plus",
        "work": "Travail",
        "myOrg": "Mon organisation",
        "change": "changer",
        "done": "Interventions terminées",
        "doneSub": "{{count}} ce mois",
        "doneMore": "{{shown}} dernières interventions affichées sur {{count}} ce mois.",
        "availability": "Mes disponibilités",
        "absent": "Absent le {{date}}",
        "noAbsence": "Aucune absence prévue",
        "docs": "Documents techniques",
        "docsSub": "Fiches onduleurs, schémas",
        "app": "Application",
        "notifications": "Notifications",
        "notificationsSub": "Alarmes critiques et nouvelles tâches",
        "language": "Langue",
        "offline": "Mode hors ligne",
        "offlineSub": "Tâches du jour téléchargées à {{time}}",
        "help": "Aide",
        "assistant": "Assistant IA",
        "assistantSub": "Généré par IA · à vérifier",
        "human": "Parler à un humain",
        "humanSub": "Support STARK, 08:00 – 18:00",
        "privacy": "Confidentialité",
        "logout": "Se déconnecter",
        "version": "STARK Technicien · version {{version}}"
    },
    "org": {
        "title": "Changer d'organisation",
        "lead": "Vos tâches, alarmes et sites changent selon l'organisation choisie.",
        "sub_one": "Technicien · {{count}} organisation",
        "sub_other": "Technicien · {{count}} organisations",
        "exploitant": "Exploitant",
        "today_one": "{{count}} intervention aujourd’hui",
        "today_other": "{{count}} interventions aujourd’hui",
        "noTask": "Aucune tâche aujourd’hui",
        "critical_one": "{{count}} critique",
        "critical_other": "{{count}} critiques",
        "invite": "Nouvelle demande : <b>{{name}}</b> vous invite à rejoindre son équipe.",
        "refuse": "Refuser",
        "accept": "Accepter",
        "account": "Mon compte",
        "sessions": "Mes sessions",
        "nav": "Mon compte",
        "back": "Retour à Plus",
        "switched": "Organisation active : {{name}}",
        "joined": "Vous avez rejoint {{name}}.",
        "declined": "Invitation de {{name}} refusée."
    },
    "availability": {
        "reasons": {
            "leave": "Congé",
            "training": "Formation",
            "other": "Autre"
        },
        "none": "Aucune absence prévue",
        "date": "Date d'absence",
        "reason": "Motif",
        "add": "Ajouter l'absence",
        "added": "Absence ajoutée le {{date}}.",
        "removed": "Absence supprimée.",
        "remove": "Supprimer",
        "removeAria": "Supprimer l'absence du {{date}}",
        "past": "Choisissez une date à partir d'aujourd'hui"
    },
    "docs": {
        "inverters": "Fiches onduleurs",
        "diagrams": "Schémas électriques",
        "checklist": "Checklist de maintenance",
        "download": "Télécharger",
        "downloaded": "{{name}} téléchargé.",
        "placeholder": "Document de démonstration (contenu fictif)."
    },
    "notif": {
        "critical": {
            "title": "Alarmes critiques",
            "sub": "Immédiat, même hors ligne"
        },
        "tasks": {
            "title": "Nouvelles tâches",
            "sub": "Dès qu'une intervention vous est affectée"
        }
    },
    "assistant": {
        "suggest1": "Que signifie un défaut d’isolement ?",
        "suggest2": "Que vérifier sur l’onduleur ?",
        "question": "Votre question",
        "placeholder": "Écrivez votre question…",
        "send": "Envoyer",
        "typing": "L'assistant écrit…",
        "log": "Conversation avec l'assistant",
        "suggestions": "Questions suggérées",
        "answers": {
            "isolation": "Un défaut d’isolement signifie qu’un courant s’échappe vers la terre. Coupez la production côté DC avant toute intervention et mesurez la résistance d’isolement de chaque chaîne.",
            "inverter": "Sur l’onduleur, vérifiez le voyant, le code défaut affiché et la tension des chaînes. Notez-les dans la checklist avant de redémarrer quoi que ce soit.",
            "noAction": "Je ne peux rien commander ni modifier sur l’installation : je réponds seulement. Pour une aide humaine, touchez « Parler à un humain ».",
            "fallback": "Je n’ai pas la réponse à cette question. Touchez « Parler à un humain » : le support STARK vous répond."
        }
    },
    "privacy": {
        "p1": "STARK n’affiche que les sites de votre organisation active et de votre périmètre.",
        "p2": "Vos positions et vos actions sont enregistrées dans le journal d’audit de votre organisation.",
        "p3": "L’assistant IA ne voit pas les données des autres organisations et n’exécute aucune action technique."
    },
    "sessions": {
        "places": {
            "korba": "Korba",
            "nabeul": "Nabeul"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/locales/fr/tickets.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"title\":\"Tickets et alarmes\",\"sub\":{\"admin\":\"Chaque alarme ouvre un ticket. L’exploitant les affecte à un technicien ; vous suivez et commentez.\",\"installateur\":\"Tickets qui concernent vos installations : réserves de mise en service, garantie et demandes de l’exploitant.\",\"exploitant\":\"Chaque alarme ouvre un ticket. Affectez-le à un technicien de votre équipe.\"},\"excelHint\":\"Tableau mis en forme, une feuille par site\",\"reportBtn\":\"+ Signaler un problème\",\"openBtn\":\"+ Ouvrir un ticket\",\"kpi\":{\"open\":\"Ouverts\",\"openSub_one\":\"dont {{count}} critique\",\"openSub_other\":\"dont {{count}} critiques\",\"unassigned\":\"Non affectés\",\"since\":\"depuis {{age}}\",\"none\":\"aucun\",\"inField\":\"En intervention\",\"inFieldSub\":\"technicien sur place ou planifié\",\"resolved\":\"Résolus ce mois\",\"avg\":\"délai moyen {{duration}}\"},\"tab\":{\"open\":\"Ouverts\",\"unassigned\":\"Non affectés\",\"inProgress\":\"En cours\",\"resolved\":\"Résolus\",\"all\":\"Tous\"},\"tabEx\":{\"toAssign\":\"À affecter\",\"assigned\":\"Affectés\",\"inProgress\":\"En cours\",\"waiting\":\"En attente\",\"resolved\":\"Résolus 7 j\"},\"tabsLabel\":\"Filtrer les tickets\",\"search\":\"Rechercher un ticket ou un site\",\"filter\":{\"site\":\"Site\",\"severity\":\"Sévérité\",\"exploitant\":\"Exploitant\",\"allSites\":\"Tous les sites\",\"allSeverities\":\"Toutes les sévérités\",\"allExploitants\":\"Tous les exploitants\"},\"col\":{\"severity\":\"Sévérité\",\"ticket\":\"Ticket\",\"site\":\"Site\",\"opened\":\"Ouvert\",\"status\":\"Statut\",\"assignee\":\"Affecté à\",\"age\":\"Âge\",\"technician\":\"Technicien\",\"date\":\"Date\",\"reason\":\"Motif\"},\"openLink\":\"Ouvrir ›\",\"ago\":\"il y a {{age}}\",\"toAssignLabel\":\"À affecter\",\"aiRule\":\"L’assistant IA ne peut ni créer ni fermer un ticket critique.\",\"warranty\":\"(garantie ?)\",\"severity\":{\"critical\":\"Critique\",\"major\":\"Majeure\",\"minor\":\"Mineure\",\"info\":\"Info\"},\"status\":{\"new\":\"Non affecté\",\"assigned\":\"Affecté\",\"in_progress\":\"En cours\",\"waiting\":\"En attente\",\"planned\":\"Intervention planifiée\",\"closed\":\"Résolu\"},\"statusEx\":{\"new\":\"Nouvelle\",\"assigned\":\"Affectée\",\"in_progress\":\"En cours\",\"waiting\":\"En attente\",\"planned\":\"Planifiée\",\"closed\":\"Résolue\"},\"kind\":{\"autoAlarm\":\"alarme automatique\",\"noData\":\"plus de mesures\",\"meter\":\"compteur\",\"request\":\"demande\",\"dataCheck\":\"contrôle données\",\"client\":\"client\",\"manual\":\"signalement\"},\"kindEx\":{\"autoAlarm\":\"alarme\",\"noData\":\"alarme\",\"meter\":\"compteur\",\"request\":\"demande\",\"dataCheck\":\"contrôle données\",\"client\":\"client\",\"manual\":\"signalement\"},\"empty\":{\"title\":\"Aucun ticket\",\"hint\":\"Modifiez les filtres ou l’onglet pour revoir d’autres tickets.\"},\"csv\":{\"title\":\"Objet\"},\"detail\":{\"label\":\"Détail du ticket\",\"drawerTitle\":\"Détail du ticket\",\"none\":\"Sélectionnez un ticket\",\"criticalRule\":\"Le client ne peut pas clôturer ce ticket lui-même (critique).\",\"closedOn\":\"Ticket clôturé le {{date}}.\"},\"tl\":{\"alarm\":\"Alarme reçue\",\"opened\":\"Ticket ouvert\",\"openedAuto\":\"Ticket ouvert automatiquement\",\"openedBy\":\"Ticket ouvert par {{name}}\",\"assigned\":\"Affecté à {{name}}\",\"started\":\"Pris en charge par {{name}}\",\"planned\":\"Intervention planifiée\",\"plannedFor\":\"Intervention prévue le {{date}}\",\"waiting\":\"Mis en attente\",\"closed\":\"Ticket clôturé\",\"unassigned\":\"Non affecté\",\"since\":\"depuis {{age}}\"},\"assign\":{\"to\":\"Affecter à\",\"note\":\"Note pour le technicien\",\"submit\":\"Affecter le ticket\",\"reassign\":\"Réaffecter le ticket\",\"placeholder\":\"Choisir un technicien\",\"error\":\"Choisissez un technicien\",\"busy\":\"en intervention, libre à {{time}}\",\"free\":\"disponible\",\"done\":\"Ticket {{ref}} affecté à {{name}}.\"},\"hold\":{\"button\":\"Mettre en attente\",\"reason\":\"En attente d’une pièce ou d’un accès\",\"done\":\"Ticket {{ref}} mis en attente.\"},\"close\":{\"button\":\"Clôturer le ticket\",\"title\":\"Clôturer le ticket\",\"resolution\":\"Résolution\",\"error\":\"Décrivez la résolution avant de clôturer\",\"submit\":\"Clôturer\",\"done\":\"Ticket {{ref}} clôturé.\",\"criticalNote\":\"Ticket critique : la clôture est inscrite au journal d’audit.\"},\"comment\":{\"title\":\"Commentaires\",\"none\":\"Aucun commentaire pour le moment.\",\"label\":\"Ajouter un commentaire\",\"placeholder\":\"Écrire un commentaire…\",\"submit\":\"Commenter\",\"error\":\"Saisissez un commentaire\",\"done\":\"Commentaire ajouté.\"},\"create\":{\"titleReport\":\"Signaler un problème\",\"titleOpen\":\"Ouvrir un ticket\",\"sub\":\"Un humain crée le ticket ; l’assistant IA ne peut pas le faire.\",\"site\":\"Site\",\"sitePlaceholder\":\"Choisir un site\",\"severity\":\"Sévérité\",\"subject\":\"Objet\",\"description\":\"Description\",\"descriptionHint\":\"Ce que vous observez, depuis quand, et l’impact.\",\"submitReport\":\"Signaler\",\"submitOpen\":\"Ouvrir le ticket\",\"done\":\"Ticket {{ref}} créé.\",\"errors\":{\"site\":\"Choisissez un site\",\"severity\":\"Choisissez une sévérité\",\"title\":\"Indiquez l’objet du ticket\",\"description\":\"Décrivez le problème\"}},\"intTitle\":\"Interventions\",\"intSub\":{\"admin\":\"Interventions des techniciens sur vos sites : planifiées, en cours et terminées.\",\"exploitant\":\"Interventions de votre équipe : vous les planifiez et suivez le travail des techniciens.\"},\"intTab\":{\"upcoming\":\"À venir\",\"ongoing\":\"En cours\",\"done\":\"Terminées\"},\"today\":\"Aujourd’hui\",\"toConfirm\":\"à confirmer\",\"unassigned\":\"Non affecté\",\"intStatus\":{\"enroute\":\"En route\",\"planned\":\"Planifiée\",\"toPlan\":\"À planifier\",\"done\":\"Terminée\"},\"intEmpty\":\"Aucune intervention\",\"intEmptyHint\":\"Rien dans cet onglet pour le moment.\",\"report\":{\"title\":\"Rapport d’intervention\",\"detail\":\"Détail de l’intervention\",\"motif\":\"Motif\",\"finding\":\"Constat\",\"duration\":\"Durée sur place\",\"result\":\"Résultat\",\"slot\":\"Créneau\",\"noReportYet\":\"Rapport\",\"noReportHint\":\"Disponible à la clôture de l’intervention.\",\"photos\":\"Voir les photos ({{count}})\",\"pdf\":\"Télécharger le PDF\",\"photosTitle\":\"Photos de l’intervention\",\"photoAlt\":\"Photo {{n}}\"},\"plan\":{\"plan\":\"Planifier…\",\"replan\":\"Replanifier…\",\"seeReport\":\"Voir le détail\",\"title\":\"Planifier l’intervention\",\"date\":\"Date\",\"from\":\"Début\",\"to\":\"Fin\",\"submit\":\"Planifier\",\"done\":\"Intervention {{ref}} planifiée.\",\"errors\":{\"date\":\"Choisissez une date\",\"time\":\"Indiquez l’heure\",\"order\":\"L’heure de fin doit suivre l’heure de début\"}},\"tech\":{\"alarmsTitle\":\"Alarmes et tickets\",\"all\":\"Tous\",\"sev\":{\"critical\":\"Critique\",\"major\":\"Majeure\",\"minor\":\"Mineure\"},\"filter\":\"Filtrer par gravité\",\"sorted\":\"Triés par gravité, puis par ancienneté · sites qui vous sont affectés\",\"empty\":\"Aucune alarme à traiter\",\"emptyHint\":\"Les nouvelles alarmes de vos sites apparaissent ici.\",\"take\":\"Prendre en charge\",\"taken\":\"Ticket {{ref}} pris en charge.\",\"openJob\":\"Ouvrir l’intervention ›\",\"orgPicker\":\"Changer d’organisation : {{org}}\"},\"techStatus\":{\"mine\":\"Affectée à vous\",\"unassigned\":\"Non affectée\",\"new\":\"Non affectée\",\"assigned\":\"Affectée\",\"in_progress\":\"En cours\",\"waiting\":\"En attente\",\"planned\":\"Planifiée\",\"closed\":\"Clôturée\"},\"job\":{\"back\":\"Mes tâches\",\"state\":{\"planned\":\"Planifiée\",\"in_progress\":\"En cours\",\"closed\":\"Terminée\"},\"duration\":\"Durée\",\"status\":\"Statut\",\"maintenance\":\"Maintenance\",\"maintenanceTitle\":\"Maintenance préventive\",\"checklist\":\"Checklist obligatoire\",\"required\":\"Obligatoire\",\"doneAt\":\"Fait à {{time}}\",\"photos\":\"Photos\",\"photosCount\":\"{{n}} sur {{min}} minimum\",\"addPhoto\":\"+ Photo\",\"parts\":\"Pièces utilisées\",\"noParts\":\"Aucune pièce utilisée.\",\"addPart\":\"+ Ajouter une pièce\",\"less\":\"Moins : {{part}}\",\"more\":\"Plus : {{part}}\",\"partAdded\":\"{{part}} ajoutée.\",\"report\":\"Compte rendu\",\"errors\":{\"report\":\"Rédigez le compte rendu avant de clôturer\"},\"reassign\":\"Demander une réaffectation\",\"reassignSub\":\"L’exploitant est prévenu et choisit un autre technicien.\",\"reassignReason\":\"Motif\",\"reassignSubmit\":\"Envoyer la demande\",\"reassignDone\":\"Demande de réaffectation envoyée à l’exploitant.\",\"reassignSent\":\"Réaffectation demandée : l’exploitant a été prévenu.\",\"close\":\"Clôturer l'intervention\",\"hintChecklist_one\":\"Terminez la checklist ({{count}} point restant) pour clôturer.\",\"hintChecklist_other\":\"Terminez la checklist ({{count}} points restants) pour clôturer.\",\"hintPhotos_one\":\"Ajoutez {{count}} photo pour clôturer.\",\"hintPhotos_other\":\"Ajoutez {{count}} photos pour clôturer.\",\"hintReady\":\"Tout est prêt : vous pouvez clôturer.\",\"start\":\"Démarrer l’intervention\",\"started\":\"Intervention démarrée.\",\"closedToast\":\"Intervention clôturée. Le ticket est résolu.\",\"closedAt\":\"Intervention clôturée à {{time}}.\",\"notFound\":\"Intervention introuvable\",\"durationFmt\":\"{{h}} h {{m}}\"},\"age\":{\"dh\":\"{{d}} j {{h}} h\",\"d\":\"{{d}} j\",\"hm\":\"{{h}} h {{m}}\",\"m\":\"{{m}} min\"},\"fx\":{\"isolation\":\"Défaut d’isolement onduleur\",\"offline\":\"Site hors ligne\",\"highVoltage\":\"Tension réseau élevée\",\"estimatedRepeated\":\"Valeurs estimées répétées\",\"estimatedBill\":\"Question sur la facture estimée\",\"phase3\":\"Phase 3 sans réponse\",\"commissioning\":\"Mise en service à terminer\",\"lowProduction\":\"Production en baisse\",\"meterOffline\":\"Compteur déconnecté\",\"inverterRestart\":\"Onduleur redémarré\",\"cleaning\":\"Nettoyage des panneaux\",\"safetyStop\":\"Onduleur en arrêt de sécurité\",\"noMeasure\":\"Plus de mesures reçues\",\"gridHigh\":\"Tension réseau au-dessus du seuil\",\"waitingPart\":\"En attente d’une pièce\",\"resolved\":\"Problème résolu\",\"gateway\":\"Passerelle\",\"meter\":\"Compteur\",\"fourSources\":\"4 sources\",\"megohmmeter\":\"Prévoir le mégohmmètre.\",\"maintenance\":\"Maintenance\",\"photoNew\":\"Photo ajoutée\",\"photoPanels\":\"Photo des panneaux\",\"photoInverter\":\"Photo de l'onduleur\",\"offlineGateway\":\"Site hors ligne · passerelle\",\"endCommissioning\":\"Fin de mise en service\",\"cleaningCheck\":\"Nettoyage des panneaux et contrôle des connecteurs\",\"dustConnectors\":\"Poussière importante, 2 connecteurs MC4 serrés\",\"prodUp\":\"Production +6 % le lendemain\",\"gatewayReset\":\"Redémarrage de la passerelle\",\"gatewayFound\":\"Passerelle bloquée, alimentation rétablie\",\"dataBack\":\"Mesures revenues en moins d’une heure\",\"meterReplace\":\"Remplacement du compteur\",\"meterFound\":\"Compteur défectueux\",\"readingsOk\":\"Relevés conformes\",\"inverterCheck\":\"Contrôle de l’onduleur\",\"inverterFound\":\"Ventilateur encrassé nettoyé\",\"noFault\":\"Aucun défaut après contrôle\",\"c\":{\"cutInverter\":\"Couper l’onduleur et le sectionneur DC\",\"measureIso\":\"Mesurer l’isolement de chaque chaîne\",\"chain2\":\"Chaîne 2 : 0,3 MΩ\",\"inspect\":\"Inspecter connecteurs et câbles\",\"defectFound\":\"Défaut trouvé\",\"replace\":\"Remplacer la pièce défectueuse\",\"mc4\":\"Connecteur MC4\",\"remeasure\":\"Mesurer à nouveau (≥ 1 MΩ)\",\"restart\":\"Redémarrer et vérifier la production\",\"powerGateway\":\"Vérifier l’alimentation de la passerelle\",\"checkRouter\":\"Contrôler le routeur et la connexion\",\"restartGateway\":\"Redémarrer la passerelle\",\"checkUplink\":\"Vérifier la remontée des mesures\",\"confirmData\":\"Confirmer la reprise avec l’exploitant\",\"visual\":\"Contrôle visuel des panneaux\",\"clean\":\"Nettoyer les panneaux\",\"torque\":\"Contrôler le serrage des connecteurs\",\"logs\":\"Relever les journaux de l’onduleur\"},\"p\":{\"mc4\":\"Connecteur MC4 (paire)\",\"fuse\":\"Fusible 10 A\",\"cable\":\"Câble solaire 6 mm² (m)\",\"spd\":\"Parafoudre DC\",\"breaker\":\"Disjoncteur DC\"}}}");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=src_1zm1cosxt7bu4._.js.map