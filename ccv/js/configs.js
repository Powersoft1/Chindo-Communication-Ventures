// ============================================================
// configs.js
// ------------------------------------------------------------
// External configuration file for db.js.
// Exposes:
//   • window.FIREBASE_CONFIGS   → all software + project configs
//   • window.DEFAULT_BUSINESS   → fallback business info
//   • window.POWERSOFT_LOGO     → PowerSoft logo URL
//
// Automatically injected by db.js — no <script> tag required.
// ============================================================

// ============================================================
// SITE-LEVEL CONFIG — edit per website
// ------------------------------------------------------------
//   softwareId          : if set, db.js uses it and IGNORES the
//                         URL softwareId for this site.
//                         if null → URL / localStorage are used.
//   projectId           : if set, db.js uses it and IGNORES the
//                         URL project for this site.
//                         if null → URL / localStorage are used.
//   allowSoftwareChange : false → softwareId LOCKED.
//                         true  → softwareId default, but localStorage
//                                 can still override.
//   allowProjectChange  : false → projectId LOCKED.
//                         true  → projectId default, but localStorage
//                                 can still override.
//
//   enforceAuthGuard    : true  → on every auth state change, verify
//                                 the user doc:
//                                   • must exist
//                                   • status must be 'active'
//                                   • user.project must match the
//                                     currently selected project
//                                   • user.selectedSection must match the
//                                     section in localStorage
//                                   • UNLESS role is in authGuardAdminRoles
//                                 If any check fails → show error,
//                                 sign out, and (optionally) redirect.
//                         false → skip the guard entirely.
//   authGuardRedirect   : page to redirect to after logout when the
//                         guard fails (default: 'login.html').
//                         Set to null to stay on the current page.
//   authGuardAdminRoles : roles that BYPASS the project-match check.
//                         They still must exist and be 'active'.
//                         Matched case-insensitively.
// ============================================================
var dbjsConfig = {
    softwareId: 'WAP/COMP/25012',           // e.g. 'POWERSOFT/PCP/DEV'  |  null
    projectId:  null,           // e.g. 'development1'       |  null
    allowSoftwareChange: true,  // false → LOCKED, true → default (localStorage can override)
    allowProjectChange:  true,   // false → LOCKED, true → default (localStorage can override)

    // ----- AUTH GUARD -----
    enforceAuthGuard: true,
    authGuardRedirect: 'login.html',
    authGuardAdminRoles: ['admin', 'project manager']
};

(function () {
    'use strict';

    // ============================================================
    // FIREBASE CONFIGURATIONS
    // ============================================================
    window.FIREBASE_CONFIGS = {

        'POWERSOFT/PCP/DEV': {
            businessName: "PowerSoft Developers (CCV)",
            shortName: "PowerSoft Dev",
            logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbSBQA7xl8Brx73qcKRD4Wpxsln1Kbtb_5EOzDBWI2N1WCzE3N0cFJFgRE3R_g93iM2ffZlEKcp9H4TRNpr3iQBoR-y4KR7HTlbO6__UUcWJ5Q9Ru98Sz4AmHfh3ncK_g0bY8Uyor4ViLpQwz3F96amDK_NJFYUYaFcyh9jLluM5OwJiOI2QfiLFpQyBk/s2000/logo9_20_115022.jpeg",
            address: "NO23 PowerSoft Office, Abuja, Nigeria",
            email: "developers@powersoft1.site",
            phone: "08134675678",
            
            // POWER SOFT PWA CONFIGURATION
pwa: {
    enabled: true,

    installPrompt: true,
    offlineMode: true,
    offlineDownload: true,
    autoUpdate: true,
    deviceFeatures: true,
    applicationMenu: true,

    offline: {
        strategy: 'all-pages',
        discoverPages: true,
        downloadAllPages: true,

        maxPages: 0,       // 0 = no configured page-count limit
        maxFileSize: 0,    // 0 = no configured individual file-size limit

        includeAssets: true,
        includeCss: true,
        includeJavaScript: true,
        includeImages: true,
        includeFonts: true,

        exclude: [
            '/api/',
            '/admin/private/'
        ]
    },

    menu: {
        refresh: true,
        openInChrome: true,
        copyUrl: true,
        share: true,
        offlineDownload: true,
        update: true,
        appInfo: true
    },
},
            projects: {
                development1: {
                    apiKey: "AIzaSyADLJW6p_H4BiYaPS8Yx4HhqFGEda9z9tw",
                    authDomain: "testing-project-b88c4.firebaseapp.com",
                    databaseURL: "https://testing-project-b88c4-default-rtdb.firebaseio.com",
                    projectId: "testing-project-b88c4",
                    storageBucket: "testing-project-b88c4.firebasestorage.app",
                    messagingSenderId: "277304232672",
                    appId: "1:277304232672:web:a00bf74f956836b5bade85",
                    businessName: "PowerSoft Developers (CCV) Development1",
                    shortName: "PowerSoft Development",
                    logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcEBOOP0BPBvipJJ3dBQBdDn5FqvUETGR07UA9whjS31Ebg3PYsXnx-0WVyNBKnjMupt3Dgy6kcQW6hsJ6c1r96g7S2ss1JYWwCRNZBbDGnDSddKp68KcaBSkM8KG3mhqz8RNEr0hcgd0UoLo5A7rkfldpN6CjMI99BgBb6wfkAs3zgpuIopqdd8HcYFI/s320/Gemini_Generated_Image_sbginjsbginjsbgi.png",
                    address: "No25 PowerSoft Office, Abuja, Nigeria",
                    email: "developers@powersoft1.site",
                    phone: "08134675678"
                }
            }
        },

        'WAP/COMP/25012': {
            businessName: "Chindo Communication Ventures",
            shortName: "CCV",
            logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbSBQA7xl8Brx73qcKRD4Wpxsln1Kbtb_5EOzDBWI2N1WCzE3N0cFJFgRE3R_g93iM2ffZlEKcp9H4TRNpr3iQBoR-y4KR7HTlbO6__UUcWJ5Q9Ru98Sz4AmHfh3ncK_g0bY8Uyor4ViLpQwz3F96amDK_NJFYUYaFcyh9jLluM5OwJiOI2QfiLFpQyBk/s2000/logo9_20_115022.jpeg",
            address: "Funtua yasha road; Funtua yasha road; Malumfashi; Katsina; Nigeria",
            email: "lawaltukurlawalmlf@gmail.com",
            phone: "07026145264",

            // POWER SOFT PWA CONFIGURATION
pwa: {
    enabled: true,

    installPrompt: true,
    offlineMode: true,
    offlineDownload: true,
    autoUpdate: true,
    deviceFeatures: true,
    applicationMenu: true,

    offline: {
        strategy: 'all-pages',
        discoverPages: true,
        downloadAllPages: true,

        maxPages: 0,       // 0 = no configured page-count limit
        maxFileSize: 0,    // 0 = no configured individual file-size limit

        includeAssets: true,
        includeCss: true,
        includeJavaScript: true,
        includeImages: true,
        includeFonts: true,

        exclude: [
            '/api/',
            '/admin/private/'
        ]
    },

    menu: {
        refresh: true,
        openInChrome: true,
        copyUrl: true,
        share: true,
        offlineDownload: true,
        update: true,
        appInfo: true
    },
},
            projects: {
                Main: {
                    apiKey: "AIzaSyCnhGOC4W80gSBjGhC_DdzeYZxalHkkrTQ",
                    authDomain: "chindo-communication-ventures.firebaseapp.com",
                    databaseURL: "https://chindo-communication-ventures-default-rtdb.firebaseio.com",
                    projectId: "chindo-communication-ventures",
                    storageBucket: "chindo-communication-ventures.firebasestorage.app",
                    messagingSenderId: "319470226437",
                    appId: "1:319470226437:web:32fab5ed59075d4094206c",
                    measurementId: "G-FY0YG8PPBL",
                    businessName: "Chindo Communication Ventures Main",
                    shortName: "CCV Main",
                    logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbSBQA7xl8Brx73qcKRD4Wpxsln1Kbtb_5EOzDBWI2N1WCzE3N0cFJFgRE3R_g93iM2ffZlEKcp9H4TRNpr3iQBoR-y4KR7HTlbO6__UUcWJ5Q9Ru98Sz4AmHfh3ncK_g0bY8Uyor4ViLpQwz3F96amDK_NJFYUYaFcyh9jLluM5OwJiOI2QfiLFpQyBk/s2000/logo9_20_115022.jpeg",
                    address: "Funtua yasha road; Funtua yasha road; Malumfashi; Katsina; Nigeria",
                    email: "lawaltukurlawalmlf@gmail.com",
                    phone: "07026145264"
                },
            }
        }

    };

    // ============================================================
    // DEFAULT BUSINESS (fallback when no software/project chosen)
    // ============================================================
    window.DEFAULT_BUSINESS = {
        businessName: "Chindo Communication Ventures",
        shortName: "CCV",
        logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbSBQA7xl8Brx73qcKRD4Wpxsln1Kbtb_5EOzDBWI2N1WCzE3N0cFJFgRE3R_g93iM2ffZlEKcp9H4TRNpr3iQBoR-y4KR7HTlbO6__UUcWJ5Q9Ru98Sz4AmHfh3ncK_g0bY8Uyor4ViLpQwz3F96amDK_NJFYUYaFcyh9jLluM5OwJiOI2QfiLFpQyBk/s2000/logo9_20_115022.jpeg",
        address: "Funtua yasha road; Funtua yasha road; Malumfashi; Katsina; Nigeria",
        email: "lawaltukurlawalmlf@gmail.com",
        phone: "07026145264"
    };

    // ============================================================
    // POWERSOFT LOGO
    // ============================================================
    window.POWERSOFT_LOGO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcEBOOP0BPBvipJJ3dBQBdDn5FqvUETGR07UA9whjS31Ebg3PYsXnx-0WVyNBKnjMupt3Dgy6kcQW6hsJ6c1r96g7S2ss1JYWwCRNZBbDGnDSddKp68KcaBSkM8KG3mhqz8RNEr0hcgd0UoLo5A7rkfldpN6CjMI99BgBb6wfkAs3zgpuIopqdd8HcYFI/s320/Gemini_Generated_Image_sbginjsbginjsbgi.png";

})();
