module.exports=[(()=>{"use strict";return["[project]/src/app/v2/[role]/[[...slug]]/page.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page,
    "dynamicParams",
    ()=>dynamicParams,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$registry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/screens/registry.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$ScreenHost$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/ScreenHost.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/locales/fr/common.json.[json].cjs [app-rsc] (ecmascript)");
;
;
;
;
;
const dynamicParams = false;
function generateStaticParams() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$registry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["allStaticParams"])();
}
const lookup = (key)=>key.split('.').reduce((o, k)=>o ? o[k] : undefined, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$locales$2f$fr$2f$common$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]);
async function generateMetadata({ params }) {
    const { role, slug = [] } = await params;
    const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$registry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolve"])(role, slug);
    return {
        title: r ? lookup(r.entry.title) || 'STARK' : 'Page introuvable'
    };
}
async function Page({ params }) {
    const { role, slug = [] } = await params; // Next 16: params is a Promise
    const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$registry$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolve"])(role, slug);
    if (!r) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    // a (dynamic) screen component cannot be passed as a prop to a client component: render it here
    const Screen = r.Component;
    if (Screen) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Screen, {
        role: role,
        params: r.params
    }, void 0, false, {
        fileName: "[project]/src/app/v2/[role]/[[...slug]]/page.jsx",
        lineNumber: 24,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$ScreenHost$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        role: role,
        path: r.entry.path,
        title: r.entry.title,
        params: r.params
    }, void 0, false, {
        fileName: "[project]/src/app/v2/[role]/[[...slug]]/page.jsx",
        lineNumber: 25,
        columnNumber: 10
    }, this);
}
}),"[project]/src/mocks/data.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/screens/ScreenHost.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/ScreenHost.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/ScreenHost.jsx", "default");
}),"[project]/src/screens/ScreenHost.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$ScreenHost$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/ScreenHost.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$ScreenHost$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/AiSettings.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/admin/AiSettings.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/admin/AiSettings.jsx", "default");
}),"[project]/src/screens/admin/AiSettings.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$AiSettings$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/admin/AiSettings.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$AiSettings$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/Dashboard.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/admin/Dashboard.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/admin/Dashboard.jsx", "default");
}),"[project]/src/screens/admin/Dashboard.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Dashboard$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Dashboard.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Dashboard$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/ExpertSpec.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/admin/ExpertSpec.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/admin/ExpertSpec.jsx", "default");
}),"[project]/src/screens/admin/ExpertSpec.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$ExpertSpec$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/admin/ExpertSpec.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$ExpertSpec$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/Languages.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/admin/Languages.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/admin/Languages.jsx", "default");
}),"[project]/src/screens/admin/Languages.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Languages$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Languages.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Languages$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/Organisation.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/admin/Organisation.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/admin/Organisation.jsx", "default");
}),"[project]/src/screens/admin/Organisation.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Organisation$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Organisation.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Organisation$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/Users.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/admin/Users.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/admin/Users.jsx", "default");
}),"[project]/src/screens/admin/Users.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Users$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Users.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Users$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/admin/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « admin » family (Admin client: dashboard, users, AI of my organisation, my organisation, language + expert-mode specs).
// Plain imports of 'use client' modules (client references): the page is a Server Component and cannot pass a next/dynamic loader down.
// AssistantDrawer.jsx belongs to the « sites » stream and is not registered here.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Dashboard$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Dashboard.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Users$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Users.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$AiSettings$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/AiSettings.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Organisation$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Organisation.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Languages$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/Languages.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$ExpertSpec$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/ExpertSpec.jsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
const screens = {
    'admin:': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Dashboard$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:utilisateurs': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Users$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:ia': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$AiSettings$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:organisation': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Organisation$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:langues': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$Languages$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:mode-expert': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$ExpertSpec$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
};
}),"[project]/src/screens/bills/ClientBill.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/bills/ClientBill.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/bills/ClientBill.jsx", "default");
}),"[project]/src/screens/bills/ClientBill.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientBill$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/bills/ClientBill.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientBill$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/bills/ClientReport.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/bills/ClientReport.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/bills/ClientReport.jsx", "default");
}),"[project]/src/screens/bills/ClientReport.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientReport$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/bills/ClientReport.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientReport$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/bills/EstimatedBills.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/bills/EstimatedBills.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/bills/EstimatedBills.jsx", "default");
}),"[project]/src/screens/bills/EstimatedBills.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimatedBills$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/bills/EstimatedBills.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimatedBills$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/bills/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « bills » family (estimated STEG bills, P2).
// One shared component for the three back-office roles (prop `role`); the client has its own phone screens.
// NB: plain imports of 'use client' modules (client references): the page is a Server Component and cannot
// pass a next/dynamic loader function down to <ScreenHost>.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimatedBills$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/EstimatedBills.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientBill$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/ClientBill.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientReport$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/ClientReport.jsx [app-rsc] (ecmascript)");
;
;
;
const screens = {
    'admin:factures': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimatedBills$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'exploitant:factures': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimatedBills$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'super-admin:factures': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$EstimatedBills$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'client:facture': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientBill$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'client:facture/report': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$ClientReport$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
};
}),"[project]/src/screens/client/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « client » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
// Energy / bills screens of the Client app belong to the « energy » and « bills » families.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const screens = {
    'client:': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/client/HomePage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/client/HomePage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'client:alerte': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/client/AlertPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/client/AlertPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'client:assistant': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/client/AssistantPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/client/AssistantPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'client:maintenances': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/client/MaintenancesPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/client/MaintenancesPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'client:demandes': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/client/RequestsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/client/RequestsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'client:compte': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/client/AccountPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/client/AccountPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
}),"[project]/src/screens/energy/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « energy » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
;
const EnergyAnalysis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/energy/EnergyAnalysis.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/energy/EnergyAnalysis.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const DataExplorer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/energy/DataExplorer.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/energy/DataExplorer.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const screens = {
    'admin:energie': EnergyAnalysis,
    'exploitant:energie': EnergyAnalysis,
    'installateur:energie': EnergyAnalysis,
    'super-admin:energie': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/energy/SuperAdminEnergy.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/energy/SuperAdminEnergy.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'client:energie': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/energy/ClientEnergy.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/energy/ClientEnergy.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'admin:explorateur': DataExplorer,
    'technicien:explorateur': DataExplorer
};
}),"[project]/src/screens/exploitant/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « exploitant » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
;
const screens = {
    'exploitant:': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/exploitant/DashboardPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/exploitant/DashboardPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'exploitant:equipe': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/exploitant/TeamPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/exploitant/TeamPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'exploitant:validation-mes': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/exploitant/ValidationMesPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/exploitant/ValidationMesPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'exploitant:controle-donnees': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/exploitant/DataControlPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/exploitant/DataControlPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
}),"[project]/src/screens/installateur/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « installateur » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
;
const screens = {
    'installateur:': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/installateur/DashboardPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/installateur/DashboardPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'installateur:clients': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/installateur/ClientsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/installateur/ClientsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'installateur:sites/nouveau': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/installateur/NewSitePage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/installateur/NewSitePage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'installateur:mise-en-service': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/installateur/CommissioningPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/installateur/CommissioningPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
}),"[project]/src/screens/logs/AccessHistory.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/logs/AccessHistory.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/logs/AccessHistory.jsx", "default");
}),"[project]/src/screens/logs/AccessHistory.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AccessHistory$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/logs/AccessHistory.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AccessHistory$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/logs/AuditLog.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/screens/logs/AuditLog.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/screens/logs/AuditLog.jsx", "default");
}),"[project]/src/screens/logs/AuditLog.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AuditLog$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/screens/logs/AuditLog.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AuditLog$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/screens/logs/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « logs » family (access history + audit log): ONE component each, prop `role`.
// Plain imports of 'use client' modules (client references): the page is a Server Component and cannot pass a next/dynamic loader down.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AccessHistory$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/logs/AccessHistory.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AuditLog$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/logs/AuditLog.jsx [app-rsc] (ecmascript)");
;
;
const screens = {
    'super-admin:acces': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AccessHistory$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:acces': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AccessHistory$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'exploitant:acces': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AccessHistory$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'super-admin:audit': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AuditLog$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    'admin:audit': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$AuditLog$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
};
}),"[project]/src/screens/planning/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « planning » family (planning MES/MNT, reports, technician planning).
// Map: '<role>:<path>' → component (code-split with next/dynamic). Each page receives { role, params } — see docs/CONVENTIONS.md.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
const Planning = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/planning/PlanningPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/planning/PlanningPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const Reports = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/planning/ReportsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/planning/ReportsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const screens = {
    'admin:planning': Planning,
    'exploitant:planning': Planning,
    'installateur:planning': Planning,
    'admin:rapports': Reports,
    'exploitant:rapports': Reports,
    'installateur:rapports': Reports,
    'technicien:planning': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/planning/TechPlanningPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/planning/TechPlanningPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
}),"[project]/src/screens/registry.js [app-rsc] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "allStaticParams",
    ()=>allStaticParams,
    "resolve",
    ()=>resolve,
    "routesOf",
    ()=>routesOf
]);
// (role, slug[]) → screen. Unknown role/slug → null → the page calls notFound() (real 404).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/route-table.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$super$2d$admin$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/super-admin/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/admin/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$exploitant$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/exploitant/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$installateur$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/installateur/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$technicien$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/technicien/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$client$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/client/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/sites/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$tickets$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/tickets/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$planning$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/planning/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/energy/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/logs/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/bills/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$support$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/support/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$match$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/route-match.js [app-rsc] (ecmascript)");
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
const SCREENS = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$super$2d$admin$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$admin$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$exploitant$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$installateur$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$technicien$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$client$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$sites$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$tickets$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$planning$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$energy$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$logs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$bills$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$support$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["screens"]
};
;
function resolve(role, slug = []) {
    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$match$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["matchRoute"])(role, slug);
    if (!m) return null;
    return {
        ...m,
        Component: SCREENS[`${role}:${m.entry.path}`] || null
    };
}
function allStaticParams() {
    const out = [];
    for (const e of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ROUTE_TABLE"]){
        const lists = e.params ? e.params() : [
            {}
        ];
        for (const p of lists)out.push({
            role: e.role,
            slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$match$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["segs"])(e.path).map((s)=>s.startsWith(':') ? p[s.slice(1)] : s)
        });
    }
    return out;
}
const routesOf = (role)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ROUTE_TABLE"].filter((e)=>e.role === role);
;
}),"[project]/src/screens/route-match.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "matchPath",
    ()=>matchPath,
    "matchRoute",
    ()=>matchRoute,
    "segs",
    ()=>segs
]);
// Route matching without importing any screen (safe for the client shell).
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/screens/route-table.js [app-rsc] (ecmascript)");
;
const segs = (p)=>p ? p.split('/') : [];
function match(entry, slug) {
    const want = segs(entry.path);
    if (want.length !== slug.length) return null;
    const params = {};
    for(let i = 0; i < want.length; i++){
        if (want[i].startsWith(':')) params[want[i].slice(1)] = decodeURIComponent(slug[i]);
        else if (want[i] !== slug[i]) return null;
    }
    return params;
}
function matchRoute(role, slug = []) {
    for (const entry of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$screens$2f$route$2d$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ROUTE_TABLE"]){
        if (entry.role !== role) continue;
        const params = match(entry, slug);
        if (params) {
            if (entry.params && !entry.params().some((p)=>Object.entries(params).every(([k, v])=>p[k] === v))) return null;
            return {
                entry,
                params
            };
        }
    }
    return null;
}
function matchPath(role, pathname) {
    const base = `/v2/${role}`;
    const rest = pathname.startsWith(base) ? pathname.slice(base.length).replace(/^\/|\/$/g, '') : '';
    return matchRoute(role, rest ? rest.split('/') : []);
}
;
}),"[project]/src/screens/route-table.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ROUTE_TABLE",
    ()=>ROUTE_TABLE
]);
// Canonical list of every app route (derived from scripts/route-map.mjs).
//   role   : one of ROLE_IDS
//   path   : segments under /v2/<role>/ ('' = index); ':param' = dynamic segment
//   family : which screens/<family>/ folder owns it
//   title  : i18n key (common namespace) shown in the header / <title>
//   states : values accepted by ?etat= (variant screens are STATES of this route)
//   views  : values accepted by ?vue=, tabs: values accepted by ?onglet=
//   params : () => [{ param: 'value' }, …] to enumerate dynamic segments for static generation
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/mocks/data.js [app-rsc] (ecmascript)");
;
const R = (role, path, family, title, extra = {})=>({
        role,
        path,
        family,
        title,
        ...extra
    });
const siteIds = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mocks$2f$data$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITES"].map((s)=>({
            siteId: s.id
        }));
const ROUTE_TABLE = [
    // Super Admin
    R('super-admin', '', 'super-admin', 'nav.super-admin.dashboard'),
    R('super-admin', 'energie', 'energy', 'nav.super-admin.energy'),
    R('super-admin', 'organisations', 'super-admin', 'nav.super-admin.organisations'),
    R('super-admin', 'organisations/nouvelle', 'super-admin', 'titles.newOrganisation'),
    R('super-admin', 'organisations/:orgId', 'super-admin', 'titles.organisation', {
        params: ()=>[
                {
                    orgId: 'cap-bon-energie'
                },
                {
                    orgId: 'djerba-sun-install'
                },
                {
                    orgId: 'sahel-solaire-services'
                }
            ]
    }),
    R('super-admin', 'sources', 'super-admin', 'nav.super-admin.sources'),
    R('super-admin', 'factures', 'bills', 'nav.super-admin.bills'),
    R('super-admin', 'referentiels', 'super-admin', 'nav.super-admin.referentials', {
        tabs: [
            'codes-defauts',
            'tarifs-steg'
        ]
    }),
    R('super-admin', 'support', 'support', 'nav.super-admin.support'),
    R('super-admin', 'ia', 'super-admin', 'nav.super-admin.ai', {
        tabs: [
            'configuration',
            'sous-traitants'
        ]
    }),
    R('super-admin', 'acces', 'logs', 'nav.super-admin.access'),
    R('super-admin', 'audit', 'logs', 'nav.super-admin.audit'),
    // Admin client
    R('admin', '', 'admin', 'nav.admin.dashboard'),
    R('admin', 'energie', 'energy', 'nav.admin.energy'),
    R('admin', 'sites', 'sites', 'nav.admin.sites', {
        views: [
            'liste',
            'carte'
        ],
        drawers: [
            'assistant'
        ]
    }),
    R('admin', 'sites/:siteId', 'sites', 'titles.siteFile', {
        params: siteIds
    }),
    R('admin', 'utilisateurs', 'admin', 'nav.admin.users'),
    R('admin', 'tickets', 'tickets', 'nav.admin.tickets'),
    R('admin', 'interventions', 'tickets', 'nav.admin.interventions'),
    R('admin', 'planning', 'planning', 'nav.admin.planning'),
    R('admin', 'factures', 'bills', 'nav.admin.bills'),
    R('admin', 'rapports', 'planning', 'nav.admin.reports'),
    R('admin', 'support', 'support', 'nav.admin.support'),
    R('admin', 'ia', 'admin', 'nav.admin.ai'),
    R('admin', 'acces', 'logs', 'nav.admin.access'),
    R('admin', 'audit', 'logs', 'nav.admin.audit'),
    R('admin', 'organisation', 'admin', 'nav.admin.organisation'),
    R('admin', 'explorateur', 'energy', 'titles.explorer'),
    R('admin', 'mode-expert', 'admin', 'titles.expertRules'),
    R('admin', 'langues', 'admin', 'titles.languages'),
    // Exploitant
    R('exploitant', '', 'exploitant', 'nav.exploitant.dashboard'),
    R('exploitant', 'energie', 'energy', 'nav.exploitant.energy'),
    R('exploitant', 'sites', 'sites', 'nav.exploitant.sites', {
        views: [
            'liste',
            'carte'
        ]
    }),
    R('exploitant', 'sites/:siteId', 'sites', 'titles.siteFile', {
        params: siteIds
    }),
    R('exploitant', 'equipe', 'exploitant', 'nav.exploitant.team'),
    R('exploitant', 'tickets', 'tickets', 'nav.exploitant.tickets'),
    R('exploitant', 'interventions', 'tickets', 'nav.exploitant.interventions'),
    R('exploitant', 'planning', 'planning', 'nav.exploitant.planning'),
    R('exploitant', 'validation-mes', 'exploitant', 'nav.exploitant.mesValidation'),
    R('exploitant', 'factures', 'bills', 'nav.exploitant.bills'),
    R('exploitant', 'controle-donnees', 'exploitant', 'nav.exploitant.dataControl'),
    R('exploitant', 'rapports', 'planning', 'nav.exploitant.reports'),
    R('exploitant', 'acces', 'logs', 'nav.exploitant.access'),
    R('exploitant', 'support', 'support', 'nav.exploitant.support'),
    // Installateur
    R('installateur', '', 'installateur', 'nav.installateur.dashboard'),
    R('installateur', 'clients', 'installateur', 'nav.installateur.clients'),
    R('installateur', 'sites', 'sites', 'nav.installateur.sites', {
        views: [
            'liste',
            'carte'
        ]
    }),
    R('installateur', 'sites/nouveau', 'installateur', 'titles.newSite'),
    R('installateur', 'sites/:siteId', 'sites', 'titles.siteFile', {
        params: siteIds
    }),
    R('installateur', 'mise-en-service', 'installateur', 'nav.installateur.commissioning'),
    R('installateur', 'tickets', 'tickets', 'nav.installateur.tickets'),
    R('installateur', 'planning', 'planning', 'nav.installateur.planning'),
    R('installateur', 'energie', 'energy', 'nav.installateur.energy'),
    R('installateur', 'rapports', 'planning', 'nav.installateur.reports'),
    R('installateur', 'support', 'support', 'nav.installateur.support'),
    // Technicien (phone)
    R('technicien', '', 'technicien', 'nav.technicien.today'),
    R('technicien', 'alarmes', 'tickets', 'nav.technicien.alarms'),
    R('technicien', 'planning', 'planning', 'nav.technicien.planning'),
    R('technicien', 'sites', 'sites', 'nav.technicien.sites'),
    R('technicien', 'plus', 'technicien', 'nav.technicien.more', {
        states: [
            'organisation'
        ]
    }),
    R('technicien', 'interventions/:interventionId', 'tickets', 'titles.intervention', {
        params: ()=>[
                {
                    interventionId: 'int-2041'
                },
                {
                    interventionId: 'int-2042'
                },
                {
                    interventionId: 'int-2043'
                }
            ]
    }),
    R('technicien', 'explorateur', 'energy', 'titles.explorer'),
    // Client (phone)
    R('client', '', 'client', 'nav.client.home'),
    R('client', 'energie', 'energy', 'nav.client.energy'),
    R('client', 'facture', 'bills', 'nav.client.bill', {
        states: [
            'vide',
            'chargement',
            'erreur',
            'lecture-seule',
            'report-en-attente',
            'comparee'
        ]
    }),
    R('client', 'facture/report', 'bills', 'titles.addReport'),
    R('client', 'demandes', 'client', 'nav.client.requests'),
    R('client', 'maintenances', 'client', 'titles.maintenances'),
    R('client', 'alerte', 'client', 'titles.alert'),
    R('client', 'assistant', 'client', 'titles.assistant'),
    R('client', 'compte', 'client', 'nav.client.account')
];
}),"[project]/src/screens/sites/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « sites » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Sites list / fiche site are ONE component each, shared by admin · exploitant · installateur (prop `role`).
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
const SitesPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/sites/SitesPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/sites/SitesPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const SiteFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/sites/SiteFile.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/sites/SiteFile.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const TechSitesPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/sites/TechSitesPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/sites/TechSitesPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const screens = {
    'admin:sites': SitesPage,
    'exploitant:sites': SitesPage,
    'installateur:sites': SitesPage,
    'technicien:sites': TechSitesPage,
    'admin:sites/:siteId': SiteFile,
    'exploitant:sites/:siteId': SiteFile,
    'installateur:sites/:siteId': SiteFile
};
}),"[project]/src/screens/super-admin/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « super-admin » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params } — see docs/CONVENTIONS.md.
// (energie, factures, support, acces, audit of the Super Admin are shared pages owned by other streams)
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
const screens = {
    'super-admin:': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/DashboardPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/DashboardPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'super-admin:organisations': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/OrganisationsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/OrganisationsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'super-admin:organisations/nouvelle': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/CreateOrganisationPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/CreateOrganisationPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'super-admin:organisations/:orgId': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/OrganisationFichePage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/OrganisationFichePage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'super-admin:sources': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/SourcesPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/SourcesPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'super-admin:referentiels': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/ReferentielsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/ReferentielsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'super-admin:ia': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/super-admin/IaPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/super-admin/IaPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
}),"[project]/src/screens/support/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « support » family. ONE component for the four roles (prop `role`):
// admin · exploitant · installateur (member view) and super-admin (« Support niveau 2 »).
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
const SupportPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/support/SupportPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/support/SupportPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const screens = {
    'admin:support': SupportPage,
    'exploitant:support': SupportPage,
    'installateur:support': SupportPage,
    'super-admin:support': SupportPage
};
}),"[project]/src/screens/technicien/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « technicien » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
// Alarms / planning / sites / interventions / explorer of the Technicien app belong to other families.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
const screens = {
    'technicien:': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/technicien/TasksPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/technicien/TasksPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'technicien:plus': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/technicien/MorePage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/technicien/MorePage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
}),"[project]/src/screens/tickets/index.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "screens",
    ()=>screens
]);
// Screens of the « tickets » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-rsc] (ecmascript)");
;
;
;
;
;
const Tickets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/tickets/TicketsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/tickets/TicketsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const Interventions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/tickets/InterventionsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/screens/tickets/InterventionsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    }
});
const screens = {
    'admin:tickets': Tickets,
    'exploitant:tickets': Tickets,
    'installateur:tickets': Tickets,
    'admin:interventions': Interventions,
    'exploitant:interventions': Interventions,
    'technicien:alarmes': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/tickets/TechAlarmsPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/tickets/TechAlarmsPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    }),
    'technicien:interventions/:interventionId': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/screens/tickets/TechInterventionPage.jsx [app-rsc] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/screens/tickets/TechInterventionPage.jsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        }
    })
};
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/v2/[role]/[[...slug]]/page.jsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/v2/[role]/[[...slug]]/page.jsx [app-rsc] (ecmascript)"));
}),"[project]/src/locales/fr/common.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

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
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0oh2a58-cgdxg._.js.map