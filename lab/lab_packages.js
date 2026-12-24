// =========================================================================
// LARAHEALTH - MODULER KAN TAHLILI PAKET YONETICISI (LabPackageStore v2.0)
// Hata toleransli, semali, kendini iyilestiren (self-healing), JSON yedekli
// ve sekmeler arasi senkronize ozel paket modulu.
// =========================================================================

(function () {
    'use strict';

    const STORE_KEY_V2 = 'lara_lab_packages_store_v2';
    const LEGACY_KEY_V1 = 'lara_lab_custom_packages_v1';
    const SCHEMA_VERSION = 2;

    const ALLOWED_ICONS = ['⭐', '🌸', '🌺', '🦋', '🤰', '⏳', '⚡', '🧬', '🩹', '🔬', '🩺', '💊', '📋'];

    let memoryFallback = { schemaVersion: SCHEMA_VERSION, updatedAt: null, packages: [] };
    const listeners = new Set();

    function nowIso() {
        try { return new Date().toISOString(); } catch (e) { return ''; }
    }

    function getCatalogMap() {
        const map = new Map();
        (window.LAB_CATALOG || []).forEach(t => {
            if (t && t.id) map.set(t.id, t);
        });
        return map;
    }

    function sanitizeString(val, maxLen, fallback) {
        const s = String(val == null ? '' : val).trim();
        if (!s) return fallback || '';
        return s.length > maxLen ? s.slice(0, maxLen) : s;
    }

    function sanitizeCustomTests(arr) {
        if (!Array.isArray(arr)) return [];
        const seen = new Set();
        const out = [];
        arr.forEach(item => {
            if (!item) return;
            const name = sanitizeString(typeof item === 'string' ? item : item.name, 140, '');
            if (!name) return;
            const key = name.toLowerCase();
            if (seen.has(key)) return;
            seen.add(key);
            out.push({
                id: sanitizeString(item.id, 64, 'ct_' + Math.random().toString(36).slice(2, 9)),
                name,
                note: sanitizeString(item.note, 200, '')
            });
        });
        return out;
    }

    function sanitizePackage(raw, catalogMap) {
        if (!raw || typeof raw !== 'object') return null;
        const name = sanitizeString(raw.name, 90, '');
        if (!name) return null;

        const uniqueIds = [];
        const idSet = new Set();
        const snapshots = Object.assign({}, (raw.testSnapshots && typeof raw.testSnapshots === 'object') ? raw.testSnapshots : {});

        if (Array.isArray(raw.testIds)) {
            raw.testIds.forEach(id => {
                const cleanId = sanitizeString(id, 80, '');
                if (!cleanId || idSet.has(cleanId)) return;
                idSet.add(cleanId);
                uniqueIds.push(cleanId);
                const catItem = catalogMap.get(cleanId);
                if (catItem) {
                    snapshots[cleanId] = catItem.name;
                }
            });
        }

        const customTests = sanitizeCustomTests(raw.customTests);
        if (uniqueIds.length === 0 && customTests.length === 0) return null;

        const icon = ALLOWED_ICONS.includes(raw.icon) ? raw.icon : '⭐';
        return {
            id: sanitizeString(raw.id, 80, 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
            name,
            icon,
            badge: sanitizeString(raw.badge, 24, 'Özel Paket'),
            desc: sanitizeString(raw.desc, 220, ''),
            isCustom: true,
            testIds: uniqueIds,
            customTests,
            testSnapshots: snapshots,
            createdAt: raw.createdAt || nowIso(),
            updatedAt: raw.updatedAt || nowIso()
        };
    }

    function readRawStore() {
        const catMap = getCatalogMap();
        try {
            const rawV2 = localStorage.getItem(STORE_KEY_V2);
            if (rawV2) {
                const parsed = JSON.parse(rawV2);
                if (parsed && Array.isArray(parsed.packages)) {
                    const cleanList = parsed.packages.map(p => sanitizePackage(p, catMap)).filter(Boolean);
                    memoryFallback = {
                        schemaVersion: SCHEMA_VERSION,
                        updatedAt: parsed.updatedAt || nowIso(),
                        packages: cleanList
                    };
                    return memoryFallback;
                }
            }
            // Migrate legacy v1 array safely if present
            const rawV1 = localStorage.getItem(LEGACY_KEY_V1);
            if (rawV1) {
                const parsedV1 = JSON.parse(rawV1);
                if (Array.isArray(parsedV1)) {
                    const cleanList = parsedV1.map(p => sanitizePackage(p, catMap)).filter(Boolean);
                    const migrated = { schemaVersion: SCHEMA_VERSION, updatedAt: nowIso(), packages: cleanList };
                    writeRawStore(migrated, false);
                    return migrated;
                }
            }
            // Storage works cleanly and has no saved packages yet
            memoryFallback = { schemaVersion: SCHEMA_VERSION, updatedAt: null, packages: [] };
            return memoryFallback;
        } catch (e) {
            console.warn('[LabPackageStore] Storage okuma yedek moda geçti:', e);
            return memoryFallback;
        }
    }

    function writeRawStore(storeObj, notify = true) {
        memoryFallback = {
            schemaVersion: SCHEMA_VERSION,
            updatedAt: nowIso(),
            packages: Array.isArray(storeObj.packages) ? storeObj.packages : []
        };
        try {
            localStorage.setItem(STORE_KEY_V2, JSON.stringify(memoryFallback));
        } catch (e) {
            console.warn('[LabPackageStore] localStorage yazma hatası (bellek modu aktif):', e);
        }
        if (notify) emitChange();
    }

    function emitChange() {
        listeners.forEach(fn => {
            try { fn(); } catch (e) { console.error(e); }
        });
    }

    // Cross-tab synchronization
    if (typeof window !== 'undefined' && window.addEventListener) {
        window.addEventListener('storage', function (ev) {
            if (ev.key === STORE_KEY_V2) {
                emitChange();
            }
        });
    }

    window.LabPackageStore = {
        SCHEMA_VERSION,
        ALLOWED_ICONS,

        onChange(fn) {
            if (typeof fn === 'function') listeners.add(fn);
            return () => listeners.delete(fn);
        },

        listCustom() {
            return readRawStore().packages.slice();
        },

        listDefault() {
            return (window.LAB_DEFAULT_PACKAGES || []).map(p => Object.assign({ isCustom: false, customTests: [] }, p));
        },

        listAll() {
            return [...this.listDefault(), ...this.listCustom()];
        },

        getById(pkgId) {
            return this.listAll().find(p => p.id === pkgId) || null;
        },

        /**
         * Self-healing resolver:
         * Returns { catalogTests: [...], customTests: [...], healedCount: N }
         * If any saved catalog ID is no longer in LAB_CATALOG, recovers it cleanly
         * via testSnapshots into customTests instead of crashing or losing it.
         */
        resolvePackage(pkg) {
            const catMap = getCatalogMap();
            const catalogTests = [];
            const customTests = sanitizeCustomTests(pkg && pkg.customTests);
            let healedCount = 0;

            if (pkg && Array.isArray(pkg.testIds)) {
                pkg.testIds.forEach(id => {
                    const found = catMap.get(id);
                    if (found) {
                        catalogTests.push(found);
                    } else if (pkg.testSnapshots && pkg.testSnapshots[id]) {
                        healedCount++;
                        customTests.push({
                            id: 'healed_' + id,
                            name: pkg.testSnapshots[id],
                            note: 'Arşiv paket kaydı'
                        });
                    }
                });
            }
            return { catalogTests, customTests, healedCount };
        },

        create(payload) {
            const catMap = getCatalogMap();
            const store = readRawStore();
            const clean = sanitizePackage(Object.assign({
                id: 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                createdAt: nowIso(),
                updatedAt: nowIso()
            }, payload), catMap);

            if (!clean) {
                return { ok: false, error: 'Paket adı veya en az bir tetkik gereklidir.' };
            }
            store.packages.unshift(clean);
            writeRawStore(store);
            return { ok: true, pkg: clean };
        },

        update(pkgId, patch) {
            const catMap = getCatalogMap();
            const store = readRawStore();
            const idx = store.packages.findIndex(p => p.id === pkgId);
            if (idx < 0) return { ok: false, error: 'Güncellenecek özel paket bulunamadı.' };

            const merged = Object.assign({}, store.packages[idx], patch, {
                id: store.packages[idx].id,
                isCustom: true,
                updatedAt: nowIso()
            });
            const clean = sanitizePackage(merged, catMap);
            if (!clean) return { ok: false, error: 'Geçersiz paket bilgisi (ad veya tetkik eksik).' };

            store.packages[idx] = clean;
            writeRawStore(store);
            return { ok: true, pkg: clean };
        },

        duplicateAsCustom(sourcePkgId, newName) {
            const src = this.getById(sourcePkgId);
            if (!src) return { ok: false, error: 'Kaynak paket bulunamadı.' };
            return this.create({
                name: sanitizeString(newName, 90, src.name + ' (Kopya)'),
                icon: src.icon || '⭐',
                badge: 'Özel Paket',
                desc: src.desc || '',
                testIds: Array.isArray(src.testIds) ? src.testIds.slice() : [],
                customTests: Array.isArray(src.customTests) ? src.customTests.slice() : []
            });
        },

        remove(pkgId) {
            const store = readRawStore();
            const before = store.packages.length;
            store.packages = store.packages.filter(p => p.id !== pkgId);
            if (store.packages.length === before) return { ok: false, error: 'Paket bulunamadı.' };
            writeRawStore(store);
            return { ok: true };
        },

        exportJsonString() {
            const store = readRawStore();
            return JSON.stringify({
                app: 'LaraHealth-KanTahlili-Paketler',
                schemaVersion: SCHEMA_VERSION,
                exportedAt: nowIso(),
                packages: store.packages
            }, null, 2);
        },

        importJsonString(jsonText) {
            const catMap = getCatalogMap();
            let parsed;
            try {
                parsed = JSON.parse(jsonText);
            } catch (e) {
                return { ok: false, error: 'JSON dosyası okunamadı (geçersiz biçim).' };
            }
            const incoming = Array.isArray(parsed)
                ? parsed
                : (parsed && Array.isArray(parsed.packages) ? parsed.packages : null);
            if (!incoming) {
                return { ok: false, error: 'Dosyada geçerli paket listesi bulunamadı.' };
            }

            const store = readRawStore();
            let added = 0, updated = 0, skipped = 0;

            incoming.forEach(raw => {
                const clean = sanitizePackage(raw, catMap);
                if (!clean) { skipped++; return; }
                const existingIdx = store.packages.findIndex(
                    p => p.id === clean.id || p.name.toLowerCase() === clean.name.toLowerCase()
                );
                if (existingIdx >= 0) {
                    store.packages[existingIdx] = Object.assign({}, clean, { id: store.packages[existingIdx].id });
                    updated++;
                } else {
                    store.packages.push(clean);
                    added++;
                }
            });

            writeRawStore(store);
            return { ok: true, added, updated, skipped };
        }
    };
})();
