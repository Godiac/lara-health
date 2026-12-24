// =========================================================================
// LARAHEALTH & PROF. DR. ARDA LEMBET - KAN TAHLILI ISTEM MOTORU (LabApp v1.0)
// Tamamen izole namespace (window.LabApp) — Faz 2 GitHub entegrasyonuna hazir
// =========================================================================

(function () {
    'use strict';

    const FIXED_DOCTOR_NAME = 'Prof. Dr. Arda Lembet';
    const FIXED_DOCTOR_TITLE = 'Kadın Hastalıkları, Doğum ve Perinatoloji Uzmanı';
    const DIETITIAN_NAME = 'Diyetisyen Betül Çetin';
    const DIETITIAN_TITLE = 'Longevity ve Bütüncül Sağlık Danışmanı';
    const TARGET_LAB_OTHER_VAL = '__OTHER__';
    const TARGET_LAB_PRESETS = [
        { val: 'Genel / Serbest Laboratuvar', label: 'Genel / Serbest Laboratuvar' },
        { val: 'Acıbadem Labmed', label: 'Acıbadem Labmed' },
        { val: 'Biruni Laboratuvarı', label: 'Biruni Laboratuvarı' },
        { val: 'Synevo Laboratuvarları', label: 'Synevo Laboratuvarları' },
        { val: TARGET_LAB_OTHER_VAL, label: '✏️ Diğer (Kendim Yazacağım)...' }
    ];

    let initialized = false;
    let pkgEditorState = { editId: null, icon: '⭐' };

    const state = {
        search1: '',
        search2: '',
        scope: 'ALL',        // ALL | CLASSIC | COMMON | F | M
        category: 'HEPSI',
        viewMode: 'table',   // table | classic | cards
        selectedIds: [],     // catalog ids
        customTests: [],     // [{ id, name, note }]
        meta: {
            letterhead: 'arda',       // 'arda' (VARSAYILAN / FIX) | 'lara' (OPSIYONEL)
            signatureMode: 'doctor',  // 'doctor' | 'dietitian' | 'dual'
            layout: 'selected',       // 'selected' (Kompakt Secili) | 'classic9' (9 Bolumlu Matbu)
            patientName: '',
            patientInfo: '',
            date: new Date().toLocaleDateString('tr-TR'),
            targetLab: 'Genel / Serbest Laboratuvar',
            customLabName: '',
            clinicalNote: '',
            includePrep: true,
            disabledPrepKeys: {}
        }
    };

    function getSignatureDisplayLabel() {
        if (state.meta.signatureMode === 'dietitian') return DIETITIAN_NAME;
        if (state.meta.signatureMode === 'dual') return `${FIXED_DOCTOR_NAME} & ${DIETITIAN_NAME}`;
        return FIXED_DOCTOR_NAME;
    }

    function getEffectiveTargetLab() {
        if (state.meta.targetLab === TARGET_LAB_OTHER_VAL) {
            return (state.meta.customLabName || '').trim();
        }
        if (!state.meta.targetLab || state.meta.targetLab === 'Genel / Serbest Laboratuvar') {
            return '';
        }
        return state.meta.targetLab;
    }

    // ---------- HELPERS ----------
    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escXml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    function normTr(str) {
        return String(str || '')
            .replace(/İ/g, 'i').replace(/I/g, 'i').replace(/ı/g, 'i')
            .replace(/Ğ/g, 'g').replace(/ğ/g, 'g')
            .replace(/Ü/g, 'u').replace(/ü/g, 'u')
            .replace(/Ş/g, 's').replace(/ş/g, 's')
            .replace(/Ö/g, 'o').replace(/ö/g, 'o')
            .replace(/Ç/g, 'c').replace(/ç/g, 'c')
            .toLowerCase()
            .trim();
    }

    function getById(id) {
        return (window.LAB_CATALOG || []).find(t => t.id === id) || null;
    }

    function getSelectedCatalogTests() {
        return state.selectedIds.map(getById).filter(Boolean);
    }

    function getTotalSelectedCount() {
        return state.selectedIds.length + state.customTests.length;
    }

    function showToast(msg) {
        const el = document.getElementById('labToast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
    }

    // ---------- MODULAR PACKAGE STORE BRIDGE ----------
    function getAllPackages() {
        if (window.LabPackageStore) {
            return window.LabPackageStore.listAll();
        }
        return (window.LAB_DEFAULT_PACKAGES || []).slice();
    }

    function resolvePackageSafe(pkg) {
        if (window.LabPackageStore) {
            return window.LabPackageStore.resolvePackage(pkg);
        }
        return {
            catalogTests: (pkg && pkg.testIds ? pkg.testIds : []).map(getById).filter(Boolean),
            customTests: Array.isArray(pkg && pkg.customTests) ? pkg.customTests : [],
            healedCount: 0
        };
    }

    // ---------- FILTERING ----------
    function matchesTerm(test, qNorm) {
        if (!qNorm) return true;
        const hay = normTr([
            test.name, test.code, test.classicLabel || '', test.category,
            test.purpose, test.sample, (test.aliases || []).join(' ')
        ].join(' '));
        const tokens = qNorm.split(/\s+/).filter(Boolean);
        return tokens.every(tk => hay.includes(tk));
    }

    function getFilteredTests() {
        const q1 = normTr(state.search1);
        const q2 = normTr(state.search2);
        return (window.LAB_CATALOG || []).filter(t => {
            if (state.scope === 'CLASSIC' && !t.classicSection) return false;
            if (state.scope === 'COMMON' && !t.common) return false;
            if (state.scope === 'F' && t.gender === 'M') return false;
            if (state.scope === 'M' && t.gender === 'F') return false;
            if (state.category !== 'HEPSI' && t.category !== state.category) return false;

            if (q1 && q2) {
                return matchesTerm(t, q1) || matchesTerm(t, q2);
            }
            if (q1) return matchesTerm(t, q1);
            if (q2) return matchesTerm(t, q2);
            return true;
        });
    }

    // ---------- SMART COMPANIONS & PREP RULES ----------
    function getActiveCompanionSuggestions() {
        const selSet = new Set(state.selectedIds);
        const out = [];
        (window.LAB_COMPANION_RULES || []).forEach(rule => {
            const triggered = rule.triggerAny.some(id => selSet.has(id));
            if (!triggered) return;
            const missing = rule.suggestIds.filter(id => !selSet.has(id)).map(getById).filter(Boolean);
            if (missing.length > 0) {
                out.push({ id: rule.id, message: rule.message, missing });
            }
        });
        return out;
    }

    function getActivePrepRules() {
        const selTests = getSelectedCatalogTests();
        return (window.LAB_PREP_RULES || []).filter(r => r.match(selTests));
    }

    function getEnabledPrepRules() {
        if (!state.meta.includePrep) return [];
        return getActivePrepRules().filter(r => !state.meta.disabledPrepKeys[r.key]);
    }

    // ---------- RENDER: PACKAGES ----------
    function renderPackages() {
        const wrap = document.getElementById('labPackagesStrip');
        if (!wrap) return;
        const pkgs = getAllPackages();
        wrap.innerHTML = pkgs.map(pkg => {
            const resolved = resolvePackageSafe(pkg);
            const totalInPkg = resolved.catalogTests.length + resolved.customTests.length;
            const alreadyCount = resolved.catalogTests.filter(t => state.selectedIds.includes(t.id)).length;
            const isCustom = !!pkg.isCustom;
            return `
                <div class="lab-pkg-chip ${isCustom ? 'is-custom' : ''}">
                    <div>
                        <div class="lab-pkg-top">
                            <div class="lab-pkg-name">${esc(pkg.icon || '📦')} ${esc(pkg.name)}</div>
                            <span class="lab-pkg-tag">${esc(pkg.badge || (isCustom ? 'Özel' : 'Paket'))}</span>
                        </div>
                        <div class="lab-pkg-desc" style="margin-top:4px;">${esc(pkg.desc || '')}</div>
                    </div>
                    <div class="lab-pkg-bottom">
                        <span class="lab-pkg-count">${totalInPkg} test${alreadyCount > 0 ? ` (${alreadyCount} seçili)` : ''}</span>
                        <div class="lab-pkg-btns">
                            <button type="button" class="lab-pkg-view-btn" onclick="LabApp.openPackageModal('${esc(pkg.id)}')" title="Paket içeriğini gör">👁️</button>
                            ${isCustom ? `<button type="button" class="lab-pkg-view-btn" onclick="LabApp.openPackageEditor('${esc(pkg.id)}')" title="Özel paketi düzenle">✏️</button>` : ''}
                            ${isCustom ? `<button type="button" class="lab-pkg-view-btn" onclick="LabApp.deleteCustomPackage('${esc(pkg.id)}')" title="Özel paketi sil">🗑️</button>` : ''}
                            <button type="button" class="lab-pkg-add-btn" onclick="LabApp.applyPackage('${esc(pkg.id)}')">+ Ekle</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // ---------- RENDER: CATEGORIES ----------
    function renderCategories() {
        const bar = document.getElementById('labCategoriesBar');
        if (!bar) return;
        bar.innerHTML = (window.LAB_CATEGORIES || []).map(cat => {
            const active = state.category === cat.id;
            const selInCat = cat.id === 'HEPSI'
                ? state.selectedIds.length
                : state.selectedIds.filter(id => {
                    const t = getById(id);
                    return t && t.category === cat.id;
                }).length;
            return `
                <button type="button" class="lab-cat-tab ${active ? 'active' : ''}" onclick="LabApp.setCategory('${esc(cat.id)}')">
                    <span>${cat.icon} ${esc(cat.label)}</span>
                    ${selInCat > 0 ? `<span class="lab-cat-sel-dot">${selInCat}</span>` : ''}
                </button>
            `;
        }).join('');
    }

    // ---------- RENDER: MAIN CONTENT ----------
    function renderBadges(t) {
        const parts = [`<span class="lab-tag lab-tag-sample">${esc(t.sample)}</span>`];
        if (t.fasting) parts.push(`<span class="lab-tag lab-tag-fast">🍽️ Açlık</span>`);
        if (t.biotin) parts.push(`<span class="lab-tag lab-tag-biotin">💊 Biyotin</span>`);
        if (t.timingTag === 'cycle_d2_4') parts.push(`<span class="lab-tag lab-tag-cycle">🌸 Adet 2-4. Gün</span>`);
        if (t.timingTag === 'cycle_d21') parts.push(`<span class="lab-tag lab-tag-cycle">📅 21. Gün</span>`);
        if (t.timingTag === 'thyroid_med') parts.push(`<span class="lab-tag lab-tag-cycle">🦋 İlaçsız Sabah</span>`);
        if (t.timingTag === 'morning_08') parts.push(`<span class="lab-tag lab-tag-cycle">⏰ 08:00</span>`);
        return `<div class="lab-badges-wrap">${parts.join('')}</div>`;
    }

    function renderMainList() {
        const list = getFilteredTests();
        const total = (window.LAB_CATALOG || []).length;
        const classicCount = (window.LAB_CATALOG || []).filter(t => !!t.classicSection).length;
        const commonCount = (window.LAB_CATALOG || []).filter(t => !!t.common).length;

        const bAll = document.getElementById('badgeScopeAll');
        const bCls = document.getElementById('badgeScopeClassic');
        const bCom = document.getElementById('badgeScopeCommon');
        if (bAll) bAll.textContent = total;
        if (bCls) bCls.textContent = classicCount;
        if (bCom) bCom.textContent = commonCount;

        const metaEl = document.getElementById('labResultsMeta');
        if (metaEl) {
            metaEl.innerHTML = `Gösterilen: <strong>${list.length}</strong> / ${total} tetkik &nbsp;•&nbsp; Seçili: <strong style="color: var(--burgundy);">${getTotalSelectedCount()}</strong>`;
        }

        const tableWrap = document.getElementById('labTableContainer');
        const classicWrap = document.getElementById('labClassicContainer');
        const cardsWrap = document.getElementById('labCardsContainer');

        tableWrap.style.display = state.viewMode === 'table' ? 'block' : 'none';
        classicWrap.style.display = state.viewMode === 'classic' ? 'block' : 'none';
        cardsWrap.style.display = state.viewMode === 'cards' ? 'grid' : 'none';

        document.getElementById('btnViewTable').classList.toggle('active', state.viewMode === 'table');
        document.getElementById('btnViewClassic').classList.toggle('active', state.viewMode === 'classic');
        document.getElementById('btnViewCards').classList.toggle('active', state.viewMode === 'cards');

        if (state.viewMode === 'table') {
            renderTableRows(list);
        } else if (state.viewMode === 'classic') {
            renderInteractiveClassicForm();
        } else {
            renderCardsGrid(list);
        }
    }

    function renderTableRows(list) {
        const tbody = document.getElementById('labTableBody');
        if (!tbody) return;
        if (list.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 36px; color: var(--text-muted);">
                Aramanızla eşleşen tetkik bulunamadı. <button type="button" class="lab-btn-mini" style="margin-left:8px;" onclick="LabApp.addCustomTestPrompt()">+ Özel Tetkik Olarak Ekle</button>
            </td></tr>`;
            return;
        }
        tbody.innerHTML = list.map(t => {
            const isSel = state.selectedIds.includes(t.id);
            return `
                <tr class="${isSel ? 'is-selected' : ''}">
                    <td style="font-size: 12px; font-weight: 700; color: var(--text-muted);">${esc(t.category)}</td>
                    <td>
                        <button type="button" class="lab-test-name-btn" onclick="LabApp.openTestDetail('${t.id}')">
                            <span>${esc(t.name)}</span>
                        </button>
                        <div style="display:flex; gap:5px; margin-top:4px; align-items:center; flex-wrap:wrap;">
                            <span class="lab-code-pill">${esc(t.code)}</span>
                            ${t.classicSection ? `<span class="lab-classic-pill">Form ${t.classicSection}. Bölüm</span>` : ''}
                        </div>
                    </td>
                    <td>${renderBadges(t)}</td>
                    <td>
                        <div style="font-size: 12.5px; color: var(--text-body); line-height: 1.38;">${esc(t.purpose)}</div>
                        <div class="lab-opt-hint">Optimal: ${esc(t.optRef)}</div>
                    </td>
                    <td style="text-align: center;">
                        <button type="button" class="lab-btn-add ${isSel ? 'added' : ''}" onclick="LabApp.toggleTest('${t.id}')">
                            ${isSel ? '✓ Seçildi' : '+ Ekle'}
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function renderCardsGrid(list) {
        const wrap = document.getElementById('labCardsContainer');
        if (!wrap) return;
        if (list.length === 0) {
            wrap.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding: 36px; color: var(--text-muted);">Tetkik bulunamadı.</div>`;
            return;
        }
        wrap.innerHTML = list.map(t => {
            const isSel = state.selectedIds.includes(t.id);
            return `
                <div class="lab-card ${isSel ? 'is-selected' : ''}">
                    <div>
                        <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
                            <span style="font-size:11px; font-weight:700; color:var(--text-muted);">${esc(t.category)}</span>
                            <span class="lab-code-pill">${esc(t.code)}</span>
                        </div>
                        <button type="button" class="lab-test-name-btn" style="margin-top:6px;" onclick="LabApp.openTestDetail('${t.id}')">
                            ${esc(t.name)}
                        </button>
                        <div style="margin-top:8px;">${renderBadges(t)}</div>
                        <div style="font-size:12px; color:var(--text-body); margin-top:8px; line-height:1.4;">${esc(t.purpose)}</div>
                        <div class="lab-opt-hint" style="margin-top:5px;">Optimal: ${esc(t.optRef)}</div>
                    </div>
                    <button type="button" class="lab-btn-add ${isSel ? 'added' : ''}" style="width:100%;" onclick="LabApp.toggleTest('${t.id}')">
                        ${isSel ? '✓ İsteme Eklendi (Kaldır)' : '+ İsteme Ekle'}
                    </button>
                </div>
            `;
        }).join('');
    }

    function renderInteractiveClassicForm() {
        const wrap = document.getElementById('labClassicContainer');
        if (!wrap) return;

        const cols = [1, 2, 3].map(colNum => {
            const secs = (window.LAB_CLASSIC_SECTIONS || []).filter(s => s.col === colNum);
            return `<div class="lab-classic-col">` + secs.map(sec => {
                const allSel = sec.ids.every(id => state.selectedIds.includes(id));
                const itemsHtml = sec.ids.map(id => {
                    const t = getById(id);
                    if (!t) return '';
                    const checked = state.selectedIds.includes(id);
                    return `
                        <label class="lab-classic-item ${checked ? 'checked' : ''}">
                            <input type="checkbox" ${checked ? 'checked' : ''} onchange="LabApp.toggleTest('${id}')">
                            <span>${esc(t.classicLabel || t.name)}</span>
                        </label>
                    `;
                }).join('');
                return `
                    <div class="lab-classic-sec">
                        <div class="lab-classic-sec-hdr">
                            <span class="lab-classic-sec-title">${esc(sec.title)}</span>
                            <button type="button" class="lab-classic-sec-all" onclick="LabApp.toggleClassicSection(${sec.num})">
                                ${allSel ? 'Tümünü Kaldır' : 'Tümünü Seç'}
                            </button>
                        </div>
                        <div>${itemsHtml}</div>
                    </div>
                `;
            }).join('') + `</div>`;
        }).join('');

        wrap.innerHTML = `
            <div class="lab-classic-banner">
                <div>
                    <h2>☑️ TETKİK İSTEK FORMU — 9 BÖLÜMLÜ İNTERAKTİF MATBU GÖRÜNÜM</h2>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                        Kutucukları doğrudan işaretleyin; seçimleriniz otomatik olarak sağdaki Tetkik İstemi Paneline aktarılır.
                    </div>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="lab-btn-mini" onclick="LabApp.addCustomTestPrompt()">➕ Ek Tetkik Ekle</button>
                    <button type="button" class="lab-btn-mini" style="background: var(--burgundy); color:#fff; border-color: var(--burgundy);" onclick="LabApp.openLetterheadPreview('classic9')">👁️ Matbu Antet Önizle</button>
                </div>
            </div>
            <div class="lab-classic-grid">${cols}</div>
        `;
    }

    // ---------- RENDER: DRAWER ----------
    function renderDrawer() {
        const badge = document.getElementById('labHeaderCount');
        if (badge) badge.textContent = getTotalSelectedCount();

        const body = document.getElementById('labDrawerBody');
        if (!body) return;

        const selCatalog = getSelectedCatalogTests();
        const companions = getActiveCompanionSuggestions();
        const prepRules = getActivePrepRules();

        // Group selected catalog tests by category
        const grouped = new Map();
        selCatalog.forEach(t => {
            if (!grouped.has(t.category)) grouped.set(t.category, []);
            grouped.get(t.category).push(t);
        });

        let selectedHtml = '';
        if (getTotalSelectedCount() === 0) {
            selectedHtml = `
                <div style="text-align:center; padding: 20px 10px; color: var(--text-muted); font-size: 12.5px;">
                    Henüz tetkik seçilmedi.<br>Listeden tek tek <strong>+ Ekle</strong> yapabilir veya yukarıdan <strong>Hazır Klinik Paket</strong> seçebilirsiniz.
                </div>
            `;
        } else {
            grouped.forEach((items, cat) => {
                selectedHtml += `<div class="lab-sel-group">
                    <div class="lab-sel-group-title">${esc(cat)} (${items.length})</div>
                    ${items.map(t => `
                        <div class="lab-sel-item">
                            <div>
                                <strong style="color:var(--text-heading);">${esc(t.name)}</strong>
                                <span class="lab-code-pill" style="margin-left:5px;">${esc(t.code)}</span>
                            </div>
                            <button type="button" class="lab-sel-remove" onclick="LabApp.toggleTest('${t.id}')" title="Kaldır">✕</button>
                        </div>
                    `).join('')}
                </div>`;
            });
            if (state.customTests.length > 0) {
                selectedHtml += `<div class="lab-sel-group">
                    <div class="lab-sel-group-title">Ek / Özel Tetkikler (${state.customTests.length})</div>
                    ${state.customTests.map((ct, idx) => `
                        <div class="lab-sel-item">
                            <div>
                                <strong style="color:var(--text-heading);">${esc(ct.name)}</strong>
                                ${ct.note ? `<div style="font-size:11px; color:var(--text-muted);">${esc(ct.note)}</div>` : ''}
                            </div>
                            <button type="button" class="lab-sel-remove" onclick="LabApp.removeCustomTest(${idx})" title="Kaldır">✕</button>
                        </div>
                    `).join('')}
                </div>`;
            }
        }

        const companionHtml = companions.length === 0 ? '' : `
            <div class="lab-companion-box">
                <div style="font-size:11.5px; font-weight:800; color:#92400E;">💡 Akıllı Klinik Çapraz Öneriler</div>
                ${companions.map(c => `
                    <div class="lab-companion-item">
                        <div class="lab-companion-msg">${esc(c.message)}</div>
                        <div class="lab-companion-chips">
                            ${c.missing.map(m => `
                                <button type="button" class="lab-companion-btn" onclick="LabApp.toggleTest('${m.id}')">+ ${esc(m.code)} (${esc(m.classicLabel || m.name)})</button>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        const prepHtml = prepRules.length === 0 ? '' : `
            <div class="lab-drawer-box">
                <div class="lab-drawer-box-title">
                    <span>⚠️ Otomatik Hasta Hazırlık Talimatları (${prepRules.length})</span>
                    <label style="font-size:11px; font-weight:700; color:var(--teal-clinical); text-transform:none; cursor:pointer; display:flex; align-items:center; gap:5px;">
                        <input type="checkbox" ${state.meta.includePrep ? 'checked' : ''} onchange="LabApp.setMeta('includePrep', this.checked)">
                        Çıktıda Göster
                    </label>
                </div>
                ${state.meta.includePrep ? prepRules.map(r => {
                    const checked = !state.meta.disabledPrepKeys[r.key];
                    return `
                        <label class="lab-prep-item" style="cursor:pointer;">
                            <input type="checkbox" ${checked ? 'checked' : ''} onchange="LabApp.togglePrepKey('${r.key}', this.checked)">
                            <div><strong>${r.icon} ${esc(r.title)}:</strong> ${esc(r.text)}</div>
                        </label>
                    `;
                }).join('') : `<div style="font-size:11.5px; color:var(--text-muted);">Hazırlık talimatları belge çıktısında gizlenecek.</div>`}
            </div>
        `;

        body.innerHTML = `
            <!-- 1. ANTETLI KAGIT & SABIT IMZA -->
            <div class="lab-drawer-box">
                <div class="lab-drawer-box-title"><span>🏛️ Antetli Kağıt Seçimi</span></div>
                <div class="lab-choice-grid">
                    <button type="button" class="lab-choice-card ${state.meta.letterhead === 'arda' ? 'active-arda' : ''}" onclick="LabApp.setMeta('letterhead', 'arda')">
                        <div class="lab-choice-title"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#5E0A26;"></span> Prof. Dr. Arda Lembet</div>
                        <div class="lab-choice-desc">Varsayılan (Fix) • Bordo-Altın Resmi Klinik Anteti & QR Alt Bant</div>
                    </button>
                    <button type="button" class="lab-choice-card ${state.meta.letterhead === 'lara' ? 'active-lara' : ''}" onclick="LabApp.setMeta('letterhead', 'lara')">
                        <div class="lab-choice-title"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#C59B27;"></span> LaraHealth Anteti</div>
                        <div class="lab-choice-desc">Opsiyonel • Resmi LaraHealth Altın Çerçeveli Antetli Kağıt</div>
                    </button>
                </div>
                <div style="margin-top: 10px;">
                    <div style="font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px;">🩺 Yetkili İmza Seçimi</div>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;">
                        <button type="button" class="lab-choice-card ${state.meta.signatureMode === 'doctor' ? 'active-arda' : ''}" style="padding: 8px 7px; text-align: center;" onclick="LabApp.setMeta('signatureMode', 'doctor')">
                            <div class="lab-choice-title" style="justify-content:center; font-size:11.5px;">🩺 Arda Hoca</div>
                            <div class="lab-choice-desc" style="font-size:9.8px;">Prof. Dr. Arda Lembet</div>
                        </button>
                        <button type="button" class="lab-choice-card ${state.meta.signatureMode === 'dietitian' ? 'active-lara' : ''}" style="padding: 8px 7px; text-align: center;" onclick="LabApp.setMeta('signatureMode', 'dietitian')">
                            <div class="lab-choice-title" style="justify-content:center; font-size:11.5px;">🌿 Dyt. Betül</div>
                            <div class="lab-choice-desc" style="font-size:9.8px;">Dyt. Betül Çetin</div>
                        </button>
                        <button type="button" class="lab-choice-card ${state.meta.signatureMode === 'dual' ? 'active-mode' : ''}" style="padding: 8px 7px; text-align: center;" onclick="LabApp.setMeta('signatureMode', 'dual')">
                            <div class="lab-choice-title" style="justify-content:center; font-size:11.5px;">🤝 Her İkisi</div>
                            <div class="lab-choice-desc" style="font-size:9.8px;">Ortak İmza</div>
                        </button>
                    </div>
                </div>
            </div>

            <!-- 2. CIKTI DUZENI SECIMI -->
            <div class="lab-drawer-box">
                <div class="lab-drawer-box-title"><span>📄 Belge Çıktı Düzeni</span></div>
                <div class="lab-choice-grid">
                    <button type="button" class="lab-choice-card ${state.meta.layout === 'selected' ? 'active-mode' : ''}" onclick="LabApp.setMeta('layout', 'selected')">
                        <div class="lab-choice-title">📋 Seçilen Tetkikler</div>
                        <div class="lab-choice-desc">Sadece seçtiğiniz tetkikler kategorize kutucuklu liste + hazırlık kuralları</div>
                    </button>
                    <button type="button" class="lab-choice-card ${state.meta.layout === 'classic9' ? 'active-mode' : ''}" onclick="LabApp.setMeta('layout', 'classic9')">
                        <div class="lab-choice-title">☑️ 9 Bölümlü Matbu Form</div>
                        <div class="lab-choice-desc">Klasik 9 bölümlü tam A4 form (seçtikleriniz ☑ işaretli, ekler altta)</div>
                    </button>
                </div>
            </div>

            <!-- 3. HASTA & ISTEM BILGILERI -->
            <div class="lab-drawer-box">
                <div class="lab-drawer-box-title"><span>👤 Hasta &amp; İstem Bilgileri</span></div>
                <div class="lab-form-grid">
                    <div class="lab-field">
                        <label>Hasta Adı Soyadı</label>
                        <input type="text" value="${esc(state.meta.patientName)}" placeholder="Örn: Aysu Akagündüz" oninput="LabApp.setMetaSilent('patientName', this.value)">
                    </div>
                    <div class="lab-field">
                        <label>Tarih</label>
                        <input type="text" value="${esc(state.meta.date)}" placeholder="GG.AA.YYYY" oninput="LabApp.setMetaSilent('date', this.value)">
                    </div>
                    <div class="lab-field">
                        <label>Doğum Tarihi / Yaş / TC (Opsiyonel)</label>
                        <input type="text" value="${esc(state.meta.patientInfo)}" placeholder="Örn: 34 Yaş / Kadın" oninput="LabApp.setMetaSilent('patientInfo', this.value)">
                    </div>
                    <div class="lab-field">
                        <label>Hedef Laboratuvar</label>
                        <select onchange="LabApp.onTargetLabSelect(this.value)">
                            ${TARGET_LAB_PRESETS.map(opt =>
                                `<option value="${esc(opt.val)}" ${state.meta.targetLab === opt.val ? 'selected' : ''}>${esc(opt.label)}</option>`
                            ).join('')}
                        </select>
                    </div>
                    ${state.meta.targetLab === TARGET_LAB_OTHER_VAL ? `
                    <div class="lab-field full">
                        <label style="color: var(--burgundy);">✏️ Özel Laboratuvar / Hastane Adı Yazınız</label>
                        <input type="text" id="labCustomTargetInput" value="${esc(state.meta.customLabName)}" placeholder="Örn: Düzen Laboratuvarı, Amerikan Hastanesi, Aile Hekimliği..." oninput="LabApp.setMetaSilent('customLabName', this.value)">
                    </div>
                    ` : ''}
                    <div class="lab-field full">
                        <label>Klinik Not / Hekim Yazısı (Opsiyonel — Belge Altına Eklenir)</label>
                        <textarea rows="2" placeholder="Örn: Adetin 3. günü sabah aç karnına alınması rica olunur..." oninput="LabApp.setMetaSilent('clinicalNote', this.value)">${esc(state.meta.clinicalNote)}</textarea>
                    </div>
                </div>
            </div>

            ${companionHtml}

            <!-- 4. SECILI TETKIKLER -->
            <div class="lab-drawer-box">
                <div class="lab-drawer-box-title">
                    <span>🩸 Seçilen Tetkikler (${getTotalSelectedCount()})</span>
                    <div style="display:flex; gap:6px;">
                        <button type="button" class="lab-btn-mini" onclick="LabApp.addCustomTestPrompt()">+ Ek Tetkik</button>
                        <button type="button" class="lab-btn-mini" onclick="LabApp.openPackageEditor()">💾 Paket Yap</button>
                        ${getTotalSelectedCount() > 0 ? `<button type="button" class="lab-btn-mini" style="color:var(--danger);" onclick="LabApp.clearAll()">Temizle</button>` : ''}
                    </div>
                </div>
                ${selectedHtml}
            </div>

            ${prepHtml}
        `;
    }

    // ---------- BUILD A4 PRINT / PDF / PREVIEW HTML ----------
    function collectExtraTestsForClassic9() {
        const classicIds = new Set();
        (window.LAB_CLASSIC_SECTIONS || []).forEach(s => s.ids.forEach(id => classicIds.add(id)));
        const nonClassicSelected = state.selectedIds
            .filter(id => !classicIds.has(id))
            .map(getById)
            .filter(Boolean)
            .map(t => t.name);
        const customs = state.customTests.map(c => c.note ? `${c.name} (${c.note})` : c.name);
        return [...nonClassicSelected, ...customs];
    }

    function buildA4DocumentHtml(overrideLayout) {
        const isArda = state.meta.letterhead === 'arda';
        const layout = overrideLayout || state.meta.layout;
        const accent = isArda ? '#5E0A26' : '#8A6914';
        const accentLight = isArda ? '#FAF3F5' : '#FAF6EB';
        const borderCol = isArda ? '#DFCCD2' : '#E3D5B4';
        const goldLine = isArda ? '#C8A763' : '#BBA66C';

        const patient = (state.meta.patientName || '').trim() || '____________________________________________';
        const dateStr = (state.meta.date || '').trim() || '____ / ____ / ______';
        const pInfo = (state.meta.patientInfo || '').trim();
        const labStr = getEffectiveTargetLab();
        const noteStr = (state.meta.clinicalNote || '').trim();

        const bgStyle = isArda
            ? `background-image: url('${window.LAB_TEMPLATES.ARDA_ANTET_IMG}'); background-size: 210mm 297mm; background-position: top left; background-repeat: no-repeat;`
            : `background: #FFFFFF; border: 2px solid #BBA66C;`;

        const topPad = isArda ? '35mm' : '11mm';
        const botPad = isArda ? '33mm' : '12mm';

        const sigMode = state.meta.signatureMode || 'doctor';
        const laraTopHeader = isArda ? '' : `
            <div style="display:flex; align-items:center; justify-content:space-between; border-bottom: 2px solid #BBA66C; padding-bottom: 8px; margin-bottom: 10px;">
                <img src="${window.LAB_TEMPLATES.LARA_LOGO_IMG}" alt="LaraHealth" style="height: 36px; width: auto; object-fit: contain;">
                <div style="text-align:right;">
                    <div style="font-size: 10.5px; font-weight: 800; color: #1C1917;">${esc(getSignatureDisplayLabel())}</div>
                    <div style="font-size: 8px; color: #78716C;">${esc(sigMode === 'dietitian' ? DIETITIAN_TITLE : (sigMode === 'dual' ? 'LaraHealth Bütüncül Sağlık & Klinik Takip' : FIXED_DOCTOR_TITLE))}</div>
                </div>
            </div>
        `;

        const laraFooter = isArda ? '' : `
            <div style="position:absolute; left:12mm; right:12mm; bottom:6mm; border-top:1px solid #E5D8B8; padding-top:5px; display:flex; justify-content:space-between; font-size:8px; color:#78716C;">
                <span>LaraHealth Klinik • Bağdat Cad. / Kadıköy, İstanbul</span>
                <span>0216 912 07 02 • www.larahealth.com</span>
            </div>
        `;

        let bodyContent = '';

        if (layout === 'classic9') {
            // 9 BOLUMLU KLASIK MATBU FORM (pdf_on_letterhead_sim.png ile birebir!)
            const extras = collectExtraTestsForClassic9();
            const colsHtml = [1, 2, 3].map(colNum => {
                const secs = (window.LAB_CLASSIC_SECTIONS || []).filter(s => s.col === colNum);
                return `<div style="display:flex; flex-direction:column; gap:6px;">` + secs.map(sec => {
                    const rows = sec.ids.map(id => {
                        const t = getById(id);
                        if (!t) return '';
                        const sel = state.selectedIds.includes(id);
                        return `
                            <div style="display:flex; align-items:center; gap:5px; padding:2.3px 6px; border-bottom:0.5px solid #EFEAE8; background:${sel ? accentLight : 'transparent'};">
                                <span style="display:inline-flex; align-items:center; justify-content:center; width:10px; height:10px; border:1px solid ${sel ? accent : '#64748B'}; border-radius:1.5px; font-size:8.5px; font-weight:800; color:#FFFFFF; background:${sel ? accent : '#FFFFFF'}; flex-shrink:0;">${sel ? '✓' : ''}</span>
                                <span style="font-size:7.6px; font-weight:${sel ? '800' : '500'}; color:${sel ? accent : '#1E293B'}; line-height:1.2;">${esc(t.classicLabel || t.name)}</span>
                            </div>
                        `;
                    }).join('');
                    return `
                        <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.92);">
                            <div style="background:${accentLight}; border-left:3px solid ${accent}; border-bottom:0.8px solid ${borderCol}; padding:3px 6px; font-size:7.8px; font-weight:800; color:${accent}; letter-spacing:0.02em;">
                                ${esc(sec.title)}
                            </div>
                            ${rows}
                        </div>
                    `;
                }).join('') + `</div>`;
            }).join('');

            const extraLeft = [0, 1, 2, 3].map(i => `
                <div style="border-bottom:0.6px solid #E2D9DC; padding:2.5px 4px; font-size:7.6px; min-height:14px; color:#1E293B;">
                    <strong style="color:${accent};">${i + 1}.</strong> ${esc(extras[i] || '')}
                </div>
            `).join('');
            const extraRight = [4, 5, 6, 7].map(i => `
                <div style="border-bottom:0.6px solid #E2D9DC; padding:2.5px 4px; font-size:7.6px; min-height:14px; color:#1E293B;">
                    <strong style="color:${accent};">${i + 1}.</strong> ${esc(extras[i] || '')}
                </div>
            `).join('');
            const overflowNote = extras.length > 8
                ? `<div style="font-size:7.2px; color:${accent}; padding:3px 5px; font-weight:700;">Diğer Ek Tetkikler: ${esc(extras.slice(8).join(', '))}</div>`
                : '';

            bodyContent = `
                <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:7px; align-items:start;">
                    ${colsHtml}
                </div>
                <div style="display:grid; grid-template-columns: 2fr 1fr; gap:8px; margin-top:7px;">
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.94);">
                        <div style="background:${accentLight}; border-left:3px solid ${accent}; border-bottom:0.8px solid ${borderCol}; padding:3px 6px; font-size:7.8px; font-weight:800; color:${accent};">
                            EK TETKİKLER / DİĞER İSTEKLER
                        </div>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0 8px; padding:2px 4px;">
                            <div>${extraLeft}</div>
                            <div>${extraRight}</div>
                        </div>
                        ${overflowNote}
                        ${noteStr ? `<div style="border-top:0.6px dashed ${borderCol}; padding:3px 6px; font-size:7.3px; color:#334155;"><strong>Not:</strong> ${esc(noteStr)}</div>` : ''}
                    </div>
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.94); display:flex; flex-direction:column; justify-content:space-between;">
                        <div style="background:${accentLight}; border-left:3px solid ${accent}; border-bottom:0.8px solid ${borderCol}; padding:3px 6px; font-size:7.8px; font-weight:800; color:${accent}; text-align:center;">
                            KAŞE / İMZA
                        </div>
                        <div style="padding:8px 8px 7px; text-align:center; margin-top:auto;">
                            ${sigMode === 'dual' ? `
                                <div style="font-size:8.6px; font-weight:800; color:#1E293B;">${FIXED_DOCTOR_NAME}</div>
                                <div style="font-size:6.4px; color:#64748B;">${FIXED_DOCTOR_TITLE}</div>
                                <div style="height:1px; background:${borderCol}; margin:5px 10px;"></div>
                                <div style="font-size:8.6px; font-weight:800; color:#1E293B;">${DIETITIAN_NAME}</div>
                                <div style="font-size:6.4px; color:#64748B;">${DIETITIAN_TITLE}</div>
                            ` : sigMode === 'dietitian' ? `
                                <div style="font-size:9.5px; font-weight:800; color:#1E293B;">${DIETITIAN_NAME}</div>
                                <div style="font-size:7px; color:#64748B; margin-top:2px;">${DIETITIAN_TITLE}</div>
                            ` : `
                                <div style="font-size:9.5px; font-weight:800; color:#1E293B;">${FIXED_DOCTOR_NAME}</div>
                                <div style="font-size:7px; color:#64748B; margin-top:2px;">${FIXED_DOCTOR_TITLE}</div>
                            `}
                        </div>
                    </div>
                </div>
            `;
        } else {
            // SECILEN TETKIKLER KOMPAKT ISTEM FORMU
            const selCatalog = getSelectedCatalogTests();
            const grouped = new Map();
            selCatalog.forEach(t => {
                if (!grouped.has(t.category)) grouped.set(t.category, []);
                grouped.get(t.category).push(t);
            });
            if (state.customTests.length > 0) {
                grouped.set('Ek / Özel Tetkikler', state.customTests.map(c => ({
                    name: c.name, code: 'ÖZEL', timingNote: c.note || '', fasting: false, timingTag: null
                })));
            }

            let sectionsHtml = '';
            if (grouped.size === 0) {
                sectionsHtml = `<div style="border:1px dashed ${borderCol}; padding:24px; text-align:center; font-size:10px; color:#64748B; background:rgba(255,255,255,0.9);">Henüz tetkik seçilmedi.</div>`;
            } else {
                const blocks = [];
                grouped.forEach((items, catName) => {
                    const rows = items.map(t => {
                        const tags = [];
                        if (t.fasting) tags.push('Açlık');
                        if (t.timingTag === 'cycle_d2_4') tags.push('Adet 2-4. Gün');
                        if (t.timingTag === 'cycle_d21') tags.push('21. Gün');
                        if (t.timingTag === 'thyroid_med') tags.push('İlaçsız Sabah');
                        if (t.timingTag === 'morning_08') tags.push('08:00');
                        const tagStr = tags.length ? `<span style="font-size:7.5px; color:${accent}; font-weight:700; margin-left:4px;">[${tags.join(' • ')}]</span>` : '';
                        return `
                            <div style="display:flex; align-items:flex-start; gap:6px; padding:4px 7px; border-bottom:0.5px solid #EFECE8;">
                                <span style="display:inline-flex; align-items:center; justify-content:center; width:11px; height:11px; border:1px solid ${accent}; border-radius:2px; font-size:8.5px; font-weight:800; color:#FFFFFF; background:${accent}; margin-top:1px; flex-shrink:0;">✓</span>
                                <div style="font-size:9px; color:#1E293B; line-height:1.3;">
                                    <strong>${esc(t.name)}</strong>${tagStr}
                                    ${t.code === 'ÖZEL' && t.timingNote ? `<div style="font-size:8px; color:#64748B;">${esc(t.timingNote)}</div>` : ''}
                                </div>
                            </div>
                        `;
                    }).join('');
                    blocks.push(`
                        <div style="border:0.8px solid ${borderCol}; border-radius:4px; overflow:hidden; background:rgba(255,255,255,0.95); break-inside:avoid;">
                            <div style="background:${accentLight}; border-left:3.5px solid ${accent}; border-bottom:0.8px solid ${borderCol}; padding:4px 8px; font-size:8.8px; font-weight:800; color:${accent}; text-transform:uppercase;">
                                ${esc(catName)} (${items.length})
                            </div>
                            <div>${rows}</div>
                        </div>
                    `);
                });
                sectionsHtml = `<div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px; align-items:start;">${blocks.join('')}</div>`;
            }

            const enabledPreps = getEnabledPrepRules();
            const prepBoxHtml = enabledPreps.length === 0 ? '' : `
                <div style="margin-top:10px; border:0.8px solid #E5C378; background:rgba(255, 251, 235, 0.94); border-radius:4px; padding:7px 10px; break-inside:avoid;">
                    <div style="font-size:8.5px; font-weight:800; color:#7A5707; margin-bottom:4px; text-transform:uppercase;">
                        HASTA HAZIRLIK TALİMATLARI
                    </div>
                    ${enabledPreps.map(r => `
                        <div style="font-size:8px; color:#44403C; line-height:1.35; margin-bottom:2.5px;">
                            • <strong>${esc(r.title)}:</strong> ${esc(r.text)}
                        </div>
                    `).join('')}
                </div>
            `;

            const noteBoxHtml = !noteStr ? '' : `
                <div style="margin-top:9px; border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.95); border-radius:4px; padding:7px 10px; break-inside:avoid;">
                    <div style="font-size:8.3px; font-weight:800; color:${accent}; margin-bottom:3px; text-transform:uppercase;">KLİNİK NOT / HEKİM YAZISI</div>
                    <div style="font-size:8.8px; color:#1E293B; line-height:1.45; white-space:pre-line;">${esc(noteStr)}</div>
                </div>
            `;

            const sigBoxesHtml = sigMode === 'dual' ? `
                <div style="display:flex; justify-content:space-between; gap:12px; margin-top:16px; break-inside:avoid;">
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.95); border-radius:4px; flex:1; text-align:center; overflow:hidden;">
                        <div style="background:${accentLight}; border-bottom:0.8px solid ${borderCol}; padding:3px 8px; font-size:7.8px; font-weight:800; color:${accent};">KAŞE / İMZA</div>
                        <div style="padding:14px 10px 10px;">
                            <div style="font-size:10px; font-weight:800; color:#1E293B;">${FIXED_DOCTOR_NAME}</div>
                            <div style="font-size:7.2px; color:#64748B; margin-top:2px;">${FIXED_DOCTOR_TITLE}</div>
                        </div>
                    </div>
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.95); border-radius:4px; flex:1; text-align:center; overflow:hidden;">
                        <div style="background:${accentLight}; border-bottom:0.8px solid ${borderCol}; padding:3px 8px; font-size:7.8px; font-weight:800; color:${accent};">KAŞE / İMZA</div>
                        <div style="padding:14px 10px 10px;">
                            <div style="font-size:10px; font-weight:800; color:#1E293B;">${DIETITIAN_NAME}</div>
                            <div style="font-size:7.2px; color:#64748B; margin-top:2px;">${DIETITIAN_TITLE}</div>
                        </div>
                    </div>
                </div>
            ` : `
                <div style="display:flex; justify-content:flex-end; margin-top:16px; break-inside:avoid;">
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.95); border-radius:4px; min-width:64mm; text-align:center; overflow:hidden;">
                        <div style="background:${accentLight}; border-bottom:0.8px solid ${borderCol}; padding:3px 8px; font-size:7.8px; font-weight:800; color:${accent};">KAŞE / İMZA</div>
                        <div style="padding:14px 12px 10px;">
                            <div style="font-size:10.5px; font-weight:800; color:#1E293B;">${sigMode === 'dietitian' ? DIETITIAN_NAME : FIXED_DOCTOR_NAME}</div>
                            <div style="font-size:7.5px; color:#64748B; margin-top:2px;">${sigMode === 'dietitian' ? DIETITIAN_TITLE : FIXED_DOCTOR_TITLE}</div>
                        </div>
                    </div>
                </div>
            `;

            bodyContent = `
                ${sectionsHtml}
                ${noteBoxHtml}
                ${prepBoxHtml}
                ${sigBoxesHtml}
            `;
        }

        return `
            <div class="a4-sheet" style="width:210mm; min-height:297mm; position:relative; box-sizing:border-box; padding:${topPad} 12mm ${botPad} 12mm; font-family:'Montserrat','Plus Jakarta Sans',Arial,sans-serif; color:#1E293B; ${bgStyle}">
                ${laraTopHeader}

                <!-- TITLE -->
                <div style="text-align:center; margin-bottom:7px;">
                    <div style="font-size:13.5px; font-weight:800; color:${accent}; letter-spacing:0.06em;">TETKİK İSTEK FORMU</div>
                    <div style="height:2px; background:${goldLine}; margin-top:4px; width:100%;"></div>
                </div>

                <!-- PATIENT META ROW -->
                <div style="display:grid; grid-template-columns: 2.2fr 1fr; gap:8px; margin-bottom:8px;">
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.94); padding:5px 9px; font-size:9px; display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                        <strong style="color:${accent};">Hasta Adı Soyadı:</strong>
                        <span style="font-weight:700; color:#1E293B;">${esc(patient)}</span>
                        ${pInfo ? `<span style="color:#64748B; font-size:8.2px;">(${esc(pInfo)})</span>` : ''}
                        ${labStr ? `<span style="margin-left:auto; font-size:7.8px; font-weight:700; color:${accent}; background:${accentLight}; padding:1px 6px; border-radius:4px;">Lab: ${esc(labStr)}</span>` : ''}
                    </div>
                    <div style="border:0.8px solid ${borderCol}; background:rgba(255,255,255,0.94); padding:5px 9px; font-size:9px; display:flex; align-items:center; justify-content:space-between;">
                        <strong style="color:${accent};">Tarih:</strong>
                        <span style="font-weight:700; color:#1E293B;">${esc(dateStr)}</span>
                    </div>
                </div>

                ${bodyContent}
                ${laraFooter}
            </div>
        `;
    }

    // ---------- BUILD REAL WORD (.DOCX) OOXML BODY ----------
    function buildDocxBodyXml() {
        const isArda = state.meta.letterhead === 'arda';
        const layout = state.meta.layout;
        const accentHex = isArda ? '5E0A26' : '8A6914';
        const tintHex = isArda ? 'FAF3F5' : 'FAF6EB';
        const borderHex = isArda ? 'DFCCD2' : 'E3D5B4';
        const goldHex = isArda ? 'C8A763' : 'BBA66C';
        const font = isArda ? 'Montserrat' : 'Poppins';
        // Usable width: Arda (210 - 26 = 184mm = 10433 twips), Lara (11906 - 2722 = 9184 twips)
        const totalW = isArda ? 10430 : 9180;

        const patient = (state.meta.patientName || '').trim() || '........................................................';
        const dateStr = (state.meta.date || '').trim() || '____ / ____ / ______';
        const pInfo = (state.meta.patientInfo || '').trim();
        const labStr = getEffectiveTargetLab();
        const noteStr = (state.meta.clinicalNote || '').trim();

        const rPr = (sz, color, bold) =>
            `<w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/>${bold ? '<w:b/>' : ''}<w:sz w:val="${sz}"/><w:color w:val="${color}"/></w:rPr>`;

        const para = (text, sz, color, bold, align, spBefore = 0, spAfter = 60, bdrBottom = null) => {
            const bdr = bdrBottom ? `<w:pBdr><w:bottom w:val="single" w:sz="12" w:space="4" w:color="${bdrBottom}"/></w:pBdr>` : '';
            return `<w:p><w:pPr>${align ? `<w:jc w:val="${align}"/>` : ''}<w:spacing w:before="${spBefore}" w:after="${spAfter}"/>${bdr}</w:pPr><w:r>${rPr(sz, color, bold)}<w:t xml:space="preserve">${escXml(text)}</w:t></w:r></w:p>`;
        };

        const cellXml = (w, contentXml, fillHex, bdrCol, padV = 60, padH = 100, leftAccentHex = null) => {
            const leftBdr = leftAccentHex
                ? `<w:left w:val="single" w:sz="18" w:space="0" w:color="${leftAccentHex}"/>`
                : `<w:left w:val="single" w:sz="4" w:space="0" w:color="${bdrCol}"/>`;
            return `<w:tc>
                <w:tcPr>
                    <w:tcW w:w="${w}" w:type="dxa"/>
                    ${fillHex ? `<w:shd w:val="clear" w:color="auto" w:fill="${fillHex}"/>` : ''}
                    <w:tcBorders>
                        <w:top w:val="single" w:sz="4" w:space="0" w:color="${bdrCol}"/>
                        ${leftBdr}
                        <w:bottom w:val="single" w:sz="4" w:space="0" w:color="${bdrCol}"/>
                        <w:right w:val="single" w:sz="4" w:space="0" w:color="${bdrCol}"/>
                    </w:tcBorders>
                    <w:tcMar><w:top w:w="${padV}" w:type="dxa"/><w:bottom w:w="${padV}" w:type="dxa"/><w:left w:w="${padH}" w:type="dxa"/><w:right w:w="${padH}" w:type="dxa"/></w:tcMar>
                </w:tcPr>
                ${contentXml}
            </w:tc>`;
        };

        let xml = '';
        // Title
        xml += para('TETKİK İSTEK FORMU', 28, accentHex, true, 'center', 0, 120, goldHex);

        // Patient & Date table
        const wPat = Math.round(totalW * 0.70);
        const wDat = totalW - wPat;
        const patLine = `Hasta Adı Soyadı: ${patient}${pInfo ? '  (' + pInfo + ')' : ''}${labStr ? '   |   Lab: ' + labStr : ''}`;
        xml += `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
            <w:tblGrid><w:gridCol w:w="${wPat}"/><w:gridCol w:w="${wDat}"/></w:tblGrid>
            <w:tr>
                ${cellXml(wPat, para(patLine, 19, '1E293B', true, 'left', 0, 0), 'FFFFFF', borderHex, 80, 120, accentHex)}
                ${cellXml(wDat, para(`Tarih: ${dateStr}`, 19, '1E293B', true, 'right', 0, 0), 'FFFFFF', borderHex, 80, 120)}
            </w:tr>
        </w:tbl>`;
        xml += para('', 10, 'FFFFFF', false, 'left', 0, 60);

        if (layout === 'classic9') {
            // 3-column classic 9-section Word layout
            const colW = Math.floor(totalW / 3);
            const makeSecXml = (sec) => {
                let s = `<w:p><w:pPr><w:shd w:val="clear" w:color="auto" w:fill="${tintHex}"/><w:spacing w:before="60" w:after="30"/><w:pBdr><w:left w:val="single" w:sz="18" w:space="4" w:color="${accentHex}"/><w:bottom w:val="single" w:sz="4" w:space="2" w:color="${borderHex}"/></w:pBdr></w:pPr><w:r>${rPr(16, accentHex, true)}<w:t>${escXml(sec.title)}</w:t></w:r></w:p>`;
                sec.ids.forEach(id => {
                    const t = getById(id);
                    if (!t) return;
                    const sel = state.selectedIds.includes(id);
                    const box = sel ? '☑ ' : '☐ ';
                    s += `<w:p><w:pPr><w:spacing w:before="15" w:after="15"/>${sel ? `<w:shd w:val="clear" w:color="auto" w:fill="${tintHex}"/>` : ''}</w:pPr><w:r>${rPr(15, sel ? accentHex : '1E293B', sel)}<w:t xml:space="preserve">${escXml(box + (t.classicLabel || t.name))}</w:t></w:r></w:p>`;
                });
                return s;
            };
            const colCells = [1, 2, 3].map(c => {
                const secs = (window.LAB_CLASSIC_SECTIONS || []).filter(s => s.col === c);
                return cellXml(colW, secs.map(makeSecXml).join(''), 'FFFFFF', borderHex, 40, 80);
            }).join('');

            xml += `<w:tbl><w:tblPr><w:tblW w:w="${colW * 3}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
                <w:tblGrid><w:gridCol w:w="${colW}"/><w:gridCol w:w="${colW}"/><w:gridCol w:w="${colW}"/></w:tblGrid>
                <w:tr>${colCells}</w:tr>
            </w:tbl>`;

            xml += para('', 8, 'FFFFFF', false, 'left', 0, 50);

            const extras = collectExtraTestsForClassic9();
            const wEx = Math.round(totalW * 0.66);
            const wSig = totalW - wEx;
            let exXml = para('EK TETKİKLER / DİĞER İSTEKLER', 16, accentHex, true, 'left', 0, 40, borderHex);
            for (let i = 0; i < Math.max(4, Math.min(8, extras.length)); i++) {
                exXml += para(`${i + 1}. ${extras[i] || '........................................................'}`, 16, '1E293B', !!extras[i], 'left', 10, 20);
            }
            if (extras.length > 8) {
                exXml += para(`Diğer: ${extras.slice(8).join(', ')}`, 15, accentHex, true, 'left', 20, 20);
            }
            if (noteStr) {
                exXml += para(`Not: ${noteStr}`, 15, '334155', false, 'left', 40, 0);
            }
            const sigMode = state.meta.signatureMode || 'doctor';
            const sigXml = para('KAŞE / İMZA', 16, accentHex, true, 'center', 0, 80, borderHex)
                + (sigMode === 'dual'
                    ? para(FIXED_DOCTOR_NAME, 18, '1E293B', true, 'center', 40, 10)
                      + para(FIXED_DOCTOR_TITLE, 13, '64748B', false, 'center', 0, 60)
                      + para(DIETITIAN_NAME, 18, '1E293B', true, 'center', 30, 10)
                      + para(DIETITIAN_TITLE, 13, '64748B', false, 'center', 0, 0)
                    : sigMode === 'dietitian'
                        ? para(DIETITIAN_NAME, 20, '1E293B', true, 'center', 80, 20)
                          + para(DIETITIAN_TITLE, 14, '64748B', false, 'center', 0, 0)
                        : para(FIXED_DOCTOR_NAME, 20, '1E293B', true, 'center', 80, 20)
                          + para(FIXED_DOCTOR_TITLE, 14, '64748B', false, 'center', 0, 0));

            xml += `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
                <w:tblGrid><w:gridCol w:w="${wEx}"/><w:gridCol w:w="${wSig}"/></w:tblGrid>
                <w:tr>
                    ${cellXml(wEx, exXml, 'FFFFFF', borderHex, 60, 100, accentHex)}
                    ${cellXml(wSig, sigXml, 'FFFFFF', borderHex, 60, 100)}
                </w:tr>
            </w:tbl>`;
        } else {
            // KOMPAKT SECILEN TETKIKLER (2 Sutunlu Temiz Tablo)
            const selCatalog = getSelectedCatalogTests();
            const grouped = new Map();
            selCatalog.forEach(t => {
                if (!grouped.has(t.category)) grouped.set(t.category, []);
                grouped.get(t.category).push(t);
            });
            if (state.customTests.length > 0) {
                grouped.set('Ek / Özel Tetkikler', state.customTests.map(c => ({
                    name: c.note ? `${c.name} (${c.note})` : c.name, fasting: false, timingTag: null
                })));
            }

            const halfW = Math.floor(totalW / 2);
            grouped.forEach((items, catName) => {
                xml += para(`${catName.toUpperCase()} (${items.length})`, 18, accentHex, true, 'left', 100, 40, borderHex);
                let rowsXml = '';
                for (let i = 0; i < items.length; i += 2) {
                    const fmt = (t) => {
                        if (!t) return para('', 16, 'FFFFFF', false, 'left', 0, 0);
                        const tags = [];
                        if (t.fasting) tags.push('Açlık');
                        if (t.timingTag === 'cycle_d2_4') tags.push('Adet 2-4. Gün');
                        if (t.timingTag === 'cycle_d21') tags.push('21. Gün');
                        if (t.timingTag === 'thyroid_med') tags.push('İlaçsız Sabah');
                        const suf = tags.length ? `  [${tags.join(', ')}]` : '';
                        return para(`☑  ${t.name}${suf}`, 18, '1E293B', false, 'left', 10, 10);
                    };
                    rowsXml += `<w:tr>
                        ${cellXml(halfW, fmt(items[i]), i % 4 === 0 ? 'FFFFFF' : 'FCFBF9', borderHex, 50, 90)}
                        ${cellXml(totalW - halfW, fmt(items[i + 1]), i % 4 === 0 ? 'FFFFFF' : 'FCFBF9', borderHex, 50, 90)}
                    </w:tr>`;
                }
                xml += `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
                    <w:tblGrid><w:gridCol w:w="${halfW}"/><w:gridCol w:w="${totalW - halfW}"/></w:tblGrid>
                    ${rowsXml}
                </w:tbl>`;
            });

            if (noteStr) {
                xml += para('', 8, 'FFFFFF', false, 'left', 0, 60);
                const noteInner = para('KLİNİK NOT / HEKİM YAZISI', 17, accentHex, true, 'left', 0, 40)
                    + noteStr.split(/\r?\n/).map(ln => para(ln, 18, '1E293B', false, 'left', 0, 30)).join('');
                xml += `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
                    <w:tblGrid><w:gridCol w:w="${totalW}"/></w:tblGrid>
                    <w:tr>${cellXml(totalW, noteInner, 'FFFFFF', borderHex, 80, 120, accentHex)}</w:tr>
                </w:tbl>`;
            }

            const preps = getEnabledPrepRules();
            if (preps.length > 0) {
                xml += para('', 8, 'FFFFFF', false, 'left', 0, 60);
                const prepInner = para('HASTA HAZIRLIK TALİMATLARI', 17, '7A5707', true, 'left', 0, 40)
                    + preps.map(r => para(`• ${r.title}: ${r.text}`, 16, '44403C', false, 'left', 0, 25)).join('');
                xml += `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
                    <w:tblGrid><w:gridCol w:w="${totalW}"/></w:tblGrid>
                    <w:tr>${cellXml(totalW, prepInner, 'FFFBEB', 'E5C378', 80, 120, 'C59B27')}</w:tr>
                </w:tbl>`;
            }

            // Signature Block (Doctor / Dietitian / Dual)
            const sigMode = state.meta.signatureMode || 'doctor';
            xml += para('', 10, 'FFFFFF', false, 'left', 140, 0);
            if (sigMode === 'dual') {
                const halfSig = Math.floor(totalW / 2);
                const leftSig = para(FIXED_DOCTOR_NAME, 21, '1E293B', true, 'center', 60, 20)
                    + para(FIXED_DOCTOR_TITLE, 15, '64748B', false, 'center', 0, 0);
                const rightSig = para(DIETITIAN_NAME, 21, '1E293B', true, 'center', 60, 20)
                    + para(DIETITIAN_TITLE, 15, '64748B', false, 'center', 0, 0);
                xml += `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>
                    <w:tblGrid><w:gridCol w:w="${halfSig}"/><w:gridCol w:w="${totalW - halfSig}"/></w:tblGrid>
                    <w:tr>
                        ${cellXml(halfSig, leftSig, 'FFFFFF', borderHex, 80, 100)}
                        ${cellXml(totalW - halfSig, rightSig, 'FFFFFF', borderHex, 80, 100)}
                    </w:tr>
                </w:tbl>`;
            } else if (sigMode === 'dietitian') {
                xml += para(DIETITIAN_NAME, 22, '1E293B', true, 'right', 60, 20);
                xml += para(DIETITIAN_TITLE, 16, '64748B', false, 'right', 0, 0);
            } else {
                xml += para(FIXED_DOCTOR_NAME, 22, '1E293B', true, 'right', 60, 20);
                xml += para(FIXED_DOCTOR_TITLE, 16, '64748B', false, 'right', 0, 0);
            }
        }

        return xml;
    }

    function buildFileName(ext) {
        const cleanName = (state.meta.patientName || 'Danisan')
            .trim()
            .replace(/[\\/:*?"<>|]+/g, '')
            .replace(/\s+/g, '_');
        const lhTag = state.meta.letterhead === 'arda' ? 'ArdaLembet' : 'LaraHealth';
        const dTag = (state.meta.date || new Date().toLocaleDateString('tr-TR')).replace(/[./]/g, '-');
        return `${cleanName}_Tetkik_Istemi_${lhTag}_${dTag}.${ext}`;
    }

    // ---------- EXPORT: WORD (.DOCX) ----------
    async function downloadWord() {
        if (state.meta.layout === 'selected' && getTotalSelectedCount() === 0) {
            alert('Lütfen önce en az bir tetkik seçiniz (veya "9 Bölümlü Matbu Form" düzenini seçiniz).');
            return;
        }
        const btn = document.getElementById('btnDownloadDocx');
        if (btn) { btn.disabled = true; btn.innerHTML = '<span>⏳</span> <span>Word Hazırlanıyor...</span>'; }

        try {
            const tplB64 = state.meta.letterhead === 'arda'
                ? window.LAB_TEMPLATES.ARDA_DOCX_B64
                : window.LAB_TEMPLATES.LARA_DOCX_B64;

            const binStr = atob(tplB64);
            const bytes = new Uint8Array(binStr.length);
            for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);

            const zip = await JSZip.loadAsync(bytes);
            let docXml = await zip.file('word/document.xml').async('string');
            const sectMatch = docXml.match(/<w:sectPr[\s\S]*?<\/w:sectPr>/);
            const sectPr = sectMatch ? sectMatch[0] : '';
            const bodyXml = buildDocxBodyXml();

            docXml = docXml.replace(/<w:body>[\s\S]*<\/w:body>/, `<w:body>${bodyXml}${sectPr}</w:body>`);
            zip.file('word/document.xml', docXml);

            const blob = await zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = buildFileName('docx');
            document.body.appendChild(a);
            a.click();
            setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 30000);
            showToast('📄 Antetli Word (.docx) indirildi!');
        } catch (err) {
            console.error(err);
            alert('Word oluşturulurken hata oluştu: ' + err.message);
        } finally {
            if (btn) { btn.disabled = false; btn.innerHTML = '<span>📄</span> <span>Word İndir (.docx)</span>'; }
        }
    }

    // ---------- EXPORT: PDF (.PDF) ----------
    async function downloadPdf() {
        if (state.meta.layout === 'selected' && getTotalSelectedCount() === 0) {
            alert('Lütfen önce en az bir tetkik seçiniz (veya "9 Bölümlü Matbu Form" düzenini seçiniz).');
            return;
        }
        const btn = document.getElementById('btnDownloadPdf');
        if (btn) { btn.disabled = true; btn.innerHTML = '<span>⏳</span> <span>PDF Hazırlanıyor...</span>'; }

        try {
            const container = document.createElement('div');
            container.style.cssText = 'position:fixed; left:-9999px; top:0; width:210mm; background:#FFFFFF;';
            container.innerHTML = buildA4DocumentHtml();
            document.body.appendChild(container);
            const target = container.querySelector('.a4-sheet');

            const opt = {
                margin: 0,
                filename: buildFileName('pdf'),
                image: { type: 'jpeg', quality: 0.96 },
                html2canvas: { scale: 2, useCORS: true, logging: false },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };
            await html2pdf().set(opt).from(target).save();
            container.remove();
            showToast('📥 Antetli PDF (.pdf) indirildi!');
        } catch (err) {
            console.error(err);
            alert('PDF oluşturulurken hata oluştu: ' + err.message);
        } finally {
            if (btn) { btn.disabled = false; btn.innerHTML = '<span>📥</span> <span>PDF İndir (.pdf)</span>'; }
        }
    }

    // ---------- EXPORT: PRINT ----------
    function printOrder() {
        if (state.meta.layout === 'selected' && getTotalSelectedCount() === 0) {
            alert('Lütfen önce en az bir tetkik seçiniz (veya "9 Bölümlü Matbu Form" düzenini seçiniz).');
            return;
        }
        const w = window.open('', '_blank', 'width=900,height=1050');
        if (!w) { alert('Açılır pencere engellendi. Lütfen tarayıcı izni veriniz.'); return; }
        w.document.write(`
            <!DOCTYPE html>
            <html lang="tr">
            <head>
                <meta charset="UTF-8">
                <title>Tetkik İstek Formu • ${esc(getSignatureDisplayLabel())}</title>
                <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
                <style>
                    @page { size: A4; margin: 0; }
                    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    body { margin: 0; padding: 0; background: #FFFFFF; }
                </style>
            </head>
            <body>
                ${buildA4DocumentHtml()}
                <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 350); };<\/script>
            </body>
            </html>
        `);
        w.document.close();
    }

    // ---------- EXPORT: WHATSAPP TEXT ----------
    function copyWhatsApp() {
        if (getTotalSelectedCount() === 0) {
            alert('Kopyalamak için önce en az bir tetkik seçiniz.');
            return;
        }
        const lhTitle = state.meta.letterhead === 'arda'
            ? 'PROF. DR. ARDA LEMBET KLİNİĞİ'
            : 'LARAHEALTH KLİNİK';
        let txt = `*🩸 TETKİK İSTEK LİSTESİ*\n*${lhTitle}*\n`;
        if (state.meta.patientName) txt += `Hasta: ${state.meta.patientName}\n`;
        txt += `Tarih: ${state.meta.date}\n`;
        const effLab = getEffectiveTargetLab();
        if (effLab) {
            txt += `Laboratuvar: ${effLab}\n`;
        }
        txt += `\n`;

        const grouped = new Map();
        getSelectedCatalogTests().forEach(t => {
            if (!grouped.has(t.category)) grouped.set(t.category, []);
            grouped.get(t.category).push(t.name);
        });
        grouped.forEach((names, cat) => {
            txt += `*${cat}*\n`;
            names.forEach(n => { txt += `☑ ${n}\n`; });
            txt += `\n`;
        });
        if (state.customTests.length > 0) {
            txt += `*Ek / Özel Tetkikler*\n`;
            state.customTests.forEach(c => { txt += `☑ ${c.name}${c.note ? ' (' + c.note + ')' : ''}\n`; });
            txt += `\n`;
        }
        if (state.meta.clinicalNote) {
            txt += `*Klinik Not:*\n${state.meta.clinicalNote}\n\n`;
        }
        const preps = getEnabledPrepRules();
        if (preps.length > 0) {
            txt += `*⚠️ Hazırlık Talimatları:*\n`;
            preps.forEach(r => { txt += `• ${r.title}: ${r.text}\n`; });
            txt += `\n`;
        }
        txt += `_${getSignatureDisplayLabel()}_`;

        navigator.clipboard.writeText(txt).then(() => {
            showToast('💬 WhatsApp / E-posta tetkik listesi kopyalandı!');
        }).catch(() => {
            prompt('Metni kopyalamak için Ctrl+C yapınız:', txt);
        });
    }

    // ---------- MODALS ----------
    function openTestDetail(id) {
        const t = getById(id);
        if (!t) return;
        const isSel = state.selectedIds.includes(id);
        const comps = (t.companions || []).map(getById).filter(Boolean);

        document.getElementById('detailModalBadge').textContent = `${t.category} • ${t.code}${t.loinc ? ' • LOINC: ' + t.loinc : ''}`;
        document.getElementById('detailModalTitle').textContent = t.name;
        document.getElementById('detailModalBody').innerHTML = `
            <div style="margin-bottom:12px;">${renderBadges(t)}</div>
            <div style="background:#FAF8F5; border:1px solid var(--border-warm); border-radius:10px; padding:12px; margin-bottom:12px;">
                <div style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Klinik Amaç</div>
                <div style="font-size:13.5px; color:var(--text-heading); margin-top:4px; font-weight:600;">${esc(t.purpose)}</div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
                <div style="background:#FFFFFF; border:1px solid var(--border-warm); border-radius:10px; padding:10px;">
                    <div style="font-size:11px; font-weight:800; color:var(--text-muted);">Konvansiyonel Lab Aralığı</div>
                    <div style="font-size:12.5px; font-weight:700; color:var(--text-heading); margin-top:4px;">${esc(t.convRef)}</div>
                </div>
                <div style="background:var(--teal-light); border:1px solid #99F6E4; border-radius:10px; padding:10px;">
                    <div style="font-size:11px; font-weight:800; color:var(--teal-clinical);">Fonksiyonel Optimal Hedef</div>
                    <div style="font-size:12.5px; font-weight:800; color:#0F766E; margin-top:4px;">${esc(t.optRef)}</div>
                </div>
            </div>
            <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:10px; padding:10px 12px; margin-bottom:14px; font-size:12.5px; color:#78350F;">
                <strong>⏰ Numune &amp; Zamanlama (${esc(t.tube)}):</strong> ${esc(t.timingNote)}
            </div>
            ${comps.length > 0 ? `
                <div style="margin-bottom:16px;">
                    <div style="font-size:11.5px; font-weight:800; color:var(--text-muted); margin-bottom:7px;">Birlikte İstenmesi Önerilen Eşlenik Tetkikler:</div>
                    <div style="display:flex; flex-wrap:wrap; gap:6px;">
                        ${comps.map(c => {
                            const cSel = state.selectedIds.includes(c.id);
                            return `<button type="button" class="lab-btn-mini" style="${cSel ? 'background:var(--teal-light); border-color:var(--teal-clinical); color:#0F766E;' : ''}" onclick="LabApp.toggleTest('${c.id}'); LabApp.openTestDetail('${t.id}');">
                                ${cSel ? '✓' : '+'} ${esc(c.name)}
                            </button>`;
                        }).join('')}
                    </div>
                </div>
            ` : ''}
            <button type="button" class="lab-btn-add ${isSel ? 'added' : ''}" style="width:100%; padding:12px; font-size:14px;" onclick="LabApp.toggleTest('${t.id}'); LabApp.openTestDetail('${t.id}');">
                ${isSel ? '✓ Tetkik İstemi Panelinde (Kaldır)' : '+ Tetkik İstemi Paneline Ekle'}
            </button>
        `;
        document.getElementById('labDetailModal').classList.add('open');
    }

    function openPackageModal(pkgId) {
        const pkg = getAllPackages().find(p => p.id === pkgId);
        if (!pkg) return;
        const resolved = resolvePackageSafe(pkg);
        const totalCount = resolved.catalogTests.length + resolved.customTests.length;
        document.getElementById('detailModalBadge').textContent = `${pkg.isCustom ? 'ÖZEL KLİNİK PAKETİ' : 'HAZIR KLİNİK PAKET'} • ${totalCount} TETKİK`;
        document.getElementById('detailModalTitle').textContent = `${pkg.icon || '📦'} ${pkg.name}`;
        document.getElementById('detailModalBody').innerHTML = `
            <div style="font-size:13px; color:var(--text-body); margin-bottom:12px;">${esc(pkg.desc || '')}</div>
            <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:14px; max-height:44vh; overflow-y:auto;">
                ${resolved.catalogTests.map(t => {
                    const sel = state.selectedIds.includes(t.id);
                    return `
                        <div style="display:flex; align-items:center; justify-content:space-between; padding:7px 10px; border:1px solid var(--border-warm); border-radius:8px; background:${sel ? '#F0FDF9' : '#FFFFFF'};">
                            <div>
                                <strong style="font-size:13px; color:var(--text-heading);">${esc(t.name)}</strong>
                                <span class="lab-code-pill" style="margin-left:6px;">${esc(t.code)}</span>
                            </div>
                            <button type="button" class="lab-btn-mini" onclick="LabApp.toggleTest('${t.id}'); LabApp.openPackageModal('${esc(pkg.id)}');">
                                ${sel ? '✓ Seçili' : '+ Ekle'}
                            </button>
                        </div>
                    `;
                }).join('')}
                ${resolved.customTests.map(ct => `
                    <div style="display:flex; align-items:center; justify-content:space-between; padding:7px 10px; border:1px dashed var(--border-gold); border-radius:8px; background:#FFFDF5;">
                        <div>
                            <strong style="font-size:13px; color:var(--text-heading);">${esc(ct.name)}</strong>
                            <span class="lab-code-pill" style="margin-left:6px;">EK TETKİK</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="lab-btn-add" style="flex:1; padding:12px; font-size:13.5px;" onclick="LabApp.applyPackage('${esc(pkg.id)}'); LabApp.closeDetailModal();">
                    📦 Paketteki Tüm Testleri (${totalCount}) İsteme Ekle
                </button>
                ${!pkg.isCustom ? `
                    <button type="button" class="lab-btn-mini" style="padding:10px 14px;" onclick="LabApp.duplicatePackageAsCustom('${esc(pkg.id)}')">
                        📑 Özelleştirmek İçin Kopyala
                    </button>
                ` : `
                    <button type="button" class="lab-btn-mini" style="padding:10px 14px;" onclick="LabApp.openPackageEditor('${esc(pkg.id)}')">
                        ✏️ Düzenle
                    </button>
                `}
            </div>
        `;
        document.getElementById('labDetailModal').classList.add('open');
    }

    function openPackageEditor(editPkgId) {
        if (!window.LabPackageStore) {
            alert('Paket modülü yüklenemedi.');
            return;
        }
        const editing = editPkgId ? window.LabPackageStore.getById(editPkgId) : null;
        if (!editing && getTotalSelectedCount() === 0) {
            alert('Özel paket oluşturmak için önce en az bir tetkik seçiniz (veya ek tetkik ekleyiniz).');
            return;
        }
        pkgEditorState.editId = editing ? editing.id : null;
        pkgEditorState.icon = editing ? (editing.icon || '⭐') : '⭐';

        const icons = window.LabPackageStore.ALLOWED_ICONS || ['⭐', '🌸', '🦋', '🤰', '⏳', '⚡'];
        const curSelCount = getTotalSelectedCount();
        const existingCount = editing ? ((editing.testIds || []).length + (editing.customTests || []).length) : 0;

        document.getElementById('detailModalBadge').textContent = editing ? 'MODÜLER PAKET DÜZENLEYİCİ' : 'YENİ ÖZEL KLİNİK PAKETİ';
        document.getElementById('detailModalTitle').textContent = editing ? `✏️ Paketi Düzenle: ${editing.name}` : '💾 Mevcut Seçimi Özel Paket Olarak Kaydet';
        document.getElementById('detailModalBody').innerHTML = `
            <div style="display:flex; flex-direction:column; gap:12px;">
                <div class="lab-field">
                    <label>Paket Adı *</label>
                    <input type="text" id="pkgEditName" value="${esc(editing ? editing.name : '')}" placeholder="Örn: Arda Hoca Rutin Kadın Kontrol Paketi">
                </div>
                <div class="lab-field">
                    <label>Kısa Açıklama (Opsiyonel)</label>
                    <input type="text" id="pkgEditDesc" value="${esc(editing ? (editing.desc || '') : `${curSelCount} seçili tetkik`)}" placeholder="Örn: Adet 2-4. gün hormon + tam tiroid + temel biyokimya">
                </div>
                <div class="lab-field">
                    <label>Paket İkonu</label>
                    <div class="lab-icon-picker" id="pkgIconPicker">
                        ${icons.map(ic => `
                            <button type="button" class="lab-icon-opt ${ic === pkgEditorState.icon ? 'active' : ''}" onclick="LabApp.pickPkgIcon('${ic}')">${ic}</button>
                        `).join('')}
                    </div>
                </div>
                ${editing ? `
                    <label style="display:flex; align-items:center; gap:8px; padding:10px 12px; border-radius:9px; background:#FFFBEB; border:1px solid #FCD34D; font-size:12px; color:#78350F; cursor:pointer;">
                        <input type="checkbox" id="pkgOverwriteTests" ${curSelCount > 0 ? '' : 'disabled'}>
                        <span>Paketin içindeki <strong>${existingCount} testi</strong> şu an seçili olan <strong>${curSelCount} test</strong> ile güncelle</span>
                    </label>
                ` : `
                    <div style="padding:10px 12px; border-radius:9px; background:var(--teal-light); border:1px solid #99F6E4; font-size:12px; color:#0F766E; font-weight:600;">
                        🛡️ Modüler Koruma: <strong>${state.selectedIds.length} katalog tetkiki</strong>${state.customTests.length ? ` + <strong>${state.customTests.length} ek tetkik</strong>` : ''} anlık ad yedeğiyle (snapshot) güvenle kaydedilecektir.
                    </div>
                `}
                <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:4px;">
                    <button type="button" class="lab-btn-mini" style="padding:10px 14px;" onclick="LabApp.closeDetailModal()">İptal</button>
                    <button type="button" class="lab-btn-add" style="padding:10px 20px;" onclick="LabApp.submitPackageEditor()">
                        ${editing ? '✓ Değişiklikleri Kaydet' : '💾 Paketi Kaydet'}
                    </button>
                </div>
            </div>
        `;
        document.getElementById('labDetailModal').classList.add('open');
        setTimeout(() => { const inp = document.getElementById('pkgEditName'); if (inp) inp.focus(); }, 60);
    }

    function openPackageManager() {
        if (!window.LabPackageStore) return;
        const customPkgs = window.LabPackageStore.listCustom();
        document.getElementById('detailModalBadge').textContent = 'MODÜLER PAKET MERKEZİ & YEDEKLEME (v2)';
        document.getElementById('detailModalTitle').textContent = '⚙️ Özel Paket Yönetimi & Cihazlar Arası Senkronizasyon';
        document.getElementById('detailModalBody').innerHTML = `
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px; padding:12px; border-radius:10px; background:#FAF8F5; border:1px solid var(--border-warm);">
                <button type="button" class="lab-btn-add" onclick="LabApp.openPackageEditor()">💾 Seçimi Yeni Paket Yap</button>
                <button type="button" class="lab-btn-mini" style="padding:8px 12px;" onclick="LabApp.exportPackagesJson()">⬇️ Paketleri Yedekle (.json)</button>
                <button type="button" class="lab-btn-mini" style="padding:8px 12px;" onclick="LabApp.triggerImportPackagesJson()">⬆️ JSON Paket Yükle</button>
                <input type="file" id="labPkgImportInput" accept=".json,application/json" style="display:none;" onchange="LabApp.handleImportPackagesFile(this)">
            </div>
            <div style="font-size:12px; font-weight:800; color:var(--text-muted); margin-bottom:8px;">KAYITLI ÖZEL PAKETLERİNİZ (${customPkgs.length})</div>
            ${customPkgs.length === 0 ? `
                <div style="padding:20px; text-align:center; border:1px dashed var(--border-warm); border-radius:10px; color:var(--text-muted); font-size:12.5px;">
                    Henüz özel paketiniz yok. Ana ekrandan tetkikleri seçip <strong>"Seçimi Paket Yap"</strong> butonuna basarak veya hazır bir paketi kopyalayarak oluşturabilirsiniz.
                </div>
            ` : `
                <div style="display:flex; flex-direction:column; gap:8px; max-height:44vh; overflow-y:auto;">
                    ${customPkgs.map(p => {
                        const res = resolvePackageSafe(p);
                        const cnt = res.catalogTests.length + res.customTests.length;
                        return `
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border:1px solid var(--border-warm); border-radius:10px; background:#FFFFFF;">
                                <div>
                                    <div style="font-weight:800; font-size:13px; color:var(--text-heading);">${esc(p.icon || '⭐')} ${esc(p.name)}</div>
                                    <div style="font-size:11.5px; color:var(--text-muted);">${cnt} tetkik • ${esc(p.desc || 'Açıklama yok')}</div>
                                </div>
                                <div style="display:flex; gap:5px; flex-shrink:0;">
                                    <button type="button" class="lab-btn-mini" onclick="LabApp.applyPackage('${esc(p.id)}'); LabApp.closeDetailModal();">+ Uygula</button>
                                    <button type="button" class="lab-btn-mini" onclick="LabApp.openPackageEditor('${esc(p.id)}')">✏️</button>
                                    <button type="button" class="lab-btn-mini" style="color:var(--danger);" onclick="LabApp.deleteCustomPackage('${esc(p.id)}'); LabApp.openPackageManager();">🗑️</button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `}
            <div style="margin-top:12px; font-size:11px; color:var(--text-muted); line-height:1.4;">
                💡 <strong>Senkronizasyon İpucu:</strong> Bir bilgisayarda oluşturduğunuz özel paketleri <strong>.json</strong> olarak dışa aktarıp diğer klinik bilgisayarlarında veya iPad'de <strong>JSON Paket Yükle</strong> ile tek tıkla aktarabilirsiniz.
            </div>
        `;
        document.getElementById('labDetailModal').classList.add('open');
    }

    function openLetterheadPreview(forceLayout) {
        if (forceLayout) state.meta.layout = forceLayout;
        const lhName = state.meta.letterhead === 'arda' ? 'Prof. Dr. Arda Lembet Resmi Anteti' : 'LaraHealth Resmi Anteti';
        const layName = state.meta.layout === 'classic9' ? '9 Bölümlü Matbu Form' : 'Seçilen Tetkikler (Kompakt)';
        document.getElementById('previewModalMeta').textContent = `${lhName} • ${layName} • İmza: ${getSignatureDisplayLabel()}`;

        const btnArda = document.getElementById('prevBtnArda');
        const btnLara = document.getElementById('prevBtnLara');
        if (btnArda) btnArda.style.cssText = state.meta.letterhead === 'arda' ? 'background:#5E0A26; color:#fff; border-color:#5E0A26;' : '';
        if (btnLara) btnLara.style.cssText = state.meta.letterhead === 'lara' ? 'background:#C59B27; color:#fff; border-color:#C59B27;' : '';

        document.getElementById('labPreviewStage').innerHTML = `
            <div style="box-shadow: 0 18px 45px rgba(0,0,0,0.45); background:#fff; transform-origin: top center;">
                ${buildA4DocumentHtml()}
            </div>
        `;
        document.getElementById('labPreviewModal').classList.add('open');
    }

    // ---------- PUBLIC API ----------
    function renderAll() {
        renderPackages();
        renderCategories();
        renderMainList();
        renderDrawer();
    }

    window.LabApp = {
        init() {
            const logoEl = document.getElementById('headerLaraLogo');
            if (logoEl && window.LAB_TEMPLATES && window.LAB_TEMPLATES.LARA_LOGO_IMG) {
                logoEl.src = window.LAB_TEMPLATES.LARA_LOGO_IMG;
            }
            if (!initialized && window.LabPackageStore) {
                window.LabPackageStore.onChange(() => renderPackages());
            }
            initialized = true;
            renderAll();
        },
        syncPatientName(name) {
            if (name && typeof name === 'string' && name.trim() && !state.meta.patientName.trim()) {
                state.meta.patientName = name.trim();
                renderDrawer();
            }
        },
        onTargetLabSelect(val) {
            state.meta.targetLab = val;
            renderDrawer();
            if (val === TARGET_LAB_OTHER_VAL) {
                setTimeout(() => {
                    const inp = document.getElementById('labCustomTargetInput');
                    if (inp) inp.focus();
                }, 40);
            }
        },
        showIntegrationNotice() {
            showToast('ℹ️ Şu an izole yerel HTML denemesindesiniz. Beğendiğinizde GitHub uygulamasındaki bu sekmeden İlaç & Takviye ile tek tıkla geçiş yapılacak.');
        },
        onSearchInput() {
            state.search1 = document.getElementById('labSearch1').value || '';
            state.search2 = document.getElementById('labSearch2').value || '';
            document.getElementById('labClear1').style.display = state.search1 ? 'inline-flex' : 'none';
            document.getElementById('labClear2').style.display = state.search2 ? 'inline-flex' : 'none';
            document.getElementById('labResetBtn').style.display = (state.search1 || state.search2 || state.category !== 'HEPSI' || state.scope !== 'ALL') ? 'inline-flex' : 'none';
            if (state.viewMode === 'classic' && (state.search1 || state.search2)) {
                state.viewMode = 'table';
            }
            renderMainList();
        },
        clearSearch(which) {
            const el = document.getElementById(which === 1 ? 'labSearch1' : 'labSearch2');
            if (el) el.value = '';
            this.onSearchInput();
        },
        resetFilters() {
            state.search1 = '';
            state.search2 = '';
            state.scope = 'ALL';
            state.category = 'HEPSI';
            const i1 = document.getElementById('labSearch1');
            const i2 = document.getElementById('labSearch2');
            if (i1) i1.value = '';
            if (i2) i2.value = '';
            document.getElementById('labClear1').style.display = 'none';
            document.getElementById('labClear2').style.display = 'none';
            document.getElementById('labResetBtn').style.display = 'none';
            document.querySelectorAll('#labQuickFilterGroup .lab-filter-btn').forEach(b => {
                b.classList.toggle('active', b.dataset.scope === 'ALL');
            });
            renderAll();
        },
        setScope(scope) {
            state.scope = scope;
            document.querySelectorAll('#labQuickFilterGroup .lab-filter-btn').forEach(b => {
                b.classList.toggle('active', b.dataset.scope === scope);
            });
            document.getElementById('labResetBtn').style.display = (state.search1 || state.search2 || state.category !== 'HEPSI' || state.scope !== 'ALL') ? 'inline-flex' : 'none';
            renderMainList();
        },
        setCategory(cat) {
            state.category = cat;
            if (state.viewMode === 'classic' && cat !== 'HEPSI') state.viewMode = 'table';
            document.getElementById('labResetBtn').style.display = (state.search1 || state.search2 || state.category !== 'HEPSI' || state.scope !== 'ALL') ? 'inline-flex' : 'none';
            renderCategories();
            renderMainList();
        },
        setViewMode(mode) {
            state.viewMode = mode;
            renderMainList();
        },
        toggleTest(id) {
            const idx = state.selectedIds.indexOf(id);
            const t = getById(id);
            if (idx >= 0) {
                state.selectedIds.splice(idx, 1);
            } else {
                state.selectedIds.push(id);
                if (t) showToast(`✓ ${t.code} (${t.classicLabel || t.name}) eklendi`);
            }
            renderAll();
        },
        toggleClassicSection(secNum) {
            const sec = (window.LAB_CLASSIC_SECTIONS || []).find(s => s.num === secNum);
            if (!sec) return;
            const allSel = sec.ids.every(id => state.selectedIds.includes(id));
            if (allSel) {
                state.selectedIds = state.selectedIds.filter(id => !sec.ids.includes(id));
                showToast(`${sec.title} kaldırıldı.`);
            } else {
                sec.ids.forEach(id => { if (!state.selectedIds.includes(id)) state.selectedIds.push(id); });
                showToast(`✓ ${sec.title} (${sec.ids.length} test) eklendi.`);
            }
            renderAll();
        },
        applyPackage(pkgId) {
            const pkg = getAllPackages().find(p => p.id === pkgId);
            if (!pkg) return;
            const resolved = resolvePackageSafe(pkg);
            let added = 0;
            resolved.catalogTests.forEach(t => {
                if (!state.selectedIds.includes(t.id)) {
                    state.selectedIds.push(t.id);
                    added++;
                }
            });
            resolved.customTests.forEach(ct => {
                const exists = state.customTests.some(x => x.name.toLowerCase() === ct.name.toLowerCase());
                if (!exists) {
                    state.customTests.push({ id: 'ct_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: ct.name, note: ct.note || '' });
                    added++;
                }
            });
            showToast(added > 0
                ? `📦 "${pkg.name}" uygulandı (+${added} yeni test eklendi).`
                : `ℹ️ "${pkg.name}" içindeki tüm testler zaten seçili.`);
            renderAll();
        },
        pickPkgIcon(ic) {
            pkgEditorState.icon = ic;
            document.querySelectorAll('#pkgIconPicker .lab-icon-opt').forEach(btn => {
                btn.classList.toggle('active', btn.textContent === ic);
            });
        },
        submitPackageEditor() {
            if (!window.LabPackageStore) return;
            const name = (document.getElementById('pkgEditName')?.value || '').trim();
            const desc = (document.getElementById('pkgEditDesc')?.value || '').trim();
            if (!name) {
                alert('Lütfen bir paket adı giriniz.');
                return;
            }
            let res;
            if (pkgEditorState.editId) {
                const overwrite = !!document.getElementById('pkgOverwriteTests')?.checked;
                const patch = { name, desc, icon: pkgEditorState.icon };
                if (overwrite && getTotalSelectedCount() > 0) {
                    patch.testIds = [...state.selectedIds];
                    patch.customTests = state.customTests.map(c => ({ id: c.id, name: c.name, note: c.note }));
                }
                res = window.LabPackageStore.update(pkgEditorState.editId, patch);
            } else {
                res = window.LabPackageStore.create({
                    name,
                    desc,
                    icon: pkgEditorState.icon,
                    badge: 'Özel Paket',
                    testIds: [...state.selectedIds],
                    customTests: state.customTests.map(c => ({ id: c.id, name: c.name, note: c.note }))
                });
            }
            if (!res.ok) {
                alert(res.error || 'Paket kaydedilemedi.');
                return;
            }
            this.closeDetailModal();
            renderPackages();
            showToast(pkgEditorState.editId ? `✓ "${name}" paketi güncellendi!` : `💾 "${name}" özel paket olarak kaydedildi!`);
        },
        duplicatePackageAsCustom(pkgId) {
            if (!window.LabPackageStore) return;
            const res = window.LabPackageStore.duplicateAsCustom(pkgId);
            if (res.ok) {
                renderPackages();
                openPackageEditor(res.pkg.id);
                showToast(`📑 "${res.pkg.name}" özel kopya olarak oluşturuldu.`);
            }
        },
        exportPackagesJson() {
            if (!window.LabPackageStore) return;
            const jsonStr = window.LabPackageStore.exportJsonString();
            const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const dTag = new Date().toISOString().slice(0, 10);
            a.href = url;
            a.download = `LaraHealth_KanTahlili_Paketleri_${dTag}.json`;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 15000);
            showToast('⬇️ Özel paket yedeği (.json) indirildi!');
        },
        triggerImportPackagesJson() {
            const inp = document.getElementById('labPkgImportInput');
            if (inp) { inp.value = ''; inp.click(); }
        },
        handleImportPackagesFile(inputEl) {
            const file = inputEl && inputEl.files && inputEl.files[0];
            if (!file || !window.LabPackageStore) return;
            const reader = new FileReader();
            reader.onload = () => {
                const res = window.LabPackageStore.importJsonString(String(reader.result || ''));
                if (!res.ok) {
                    alert(res.error || 'Yükleme başarısız.');
                    return;
                }
                renderPackages();
                openPackageManager();
                showToast(`⬆️ Paket senkronizasyonu tamamlandı (+${res.added} yeni, ${res.updated} güncellendi).`);
            };
            reader.readAsText(file, 'UTF-8');
        },
        openPackageEditor,
        openPackageManager,
        saveCustomPackage() {
            openPackageEditor(null);
        },
        deleteCustomPackage(pkgId) {
            if (!confirm('Bu özel paketi silmek istediğinize emin misiniz?')) return;
            if (window.LabPackageStore) {
                window.LabPackageStore.remove(pkgId);
            }
            renderPackages();
            showToast('🗑️ Özel paket silindi.');
        },
        addCustomTestPrompt() {
            const name = prompt('Ek / Özel Tetkik Adı Giriniz (Örn: Anti-Müllerian Kontrol, MTHFR Genotipleme, B6 Düzeyi):');
            if (!name || !name.trim()) return;
            const note = prompt('Kısa Not (Opsiyonel — Örn: Aç karnına / Soğuk zincir):', '') || '';
            state.customTests.push({ id: 'ct_' + Date.now(), name: name.trim(), note: note.trim() });
            renderDrawer();
            renderMainList();
            showToast(`➕ "${name.trim()}" ek tetkik olarak eklendi.`);
        },
        removeCustomTest(idx) {
            state.customTests.splice(idx, 1);
            renderDrawer();
            renderMainList();
        },
        clearAll() {
            if (!confirm('Seçili tüm tetkikleri temizlemek istediğinize emin misiniz?')) return;
            state.selectedIds = [];
            state.customTests = [];
            renderAll();
            showToast('🧹 Seçili tetkikler temizlendi.');
        },
        toggleDrawer(force) {
            const d = document.getElementById('labDrawer');
            const o = document.getElementById('labDrawerOverlay');
            const shouldOpen = typeof force === 'boolean' ? force : !d.classList.contains('open');
            d.classList.toggle('open', shouldOpen);
            o.classList.toggle('open', shouldOpen);
            if (shouldOpen) renderDrawer();
        },
        setMeta(key, val) {
            state.meta[key] = val;
            renderDrawer();
        },
        setMetaSilent(key, val) {
            state.meta[key] = val;
        },
        togglePrepKey(key, enabled) {
            state.meta.disabledPrepKeys[key] = !enabled;
        },
        switchLetterheadFromPreview(lh) {
            state.meta.letterhead = lh;
            renderDrawer();
            openLetterheadPreview();
        },
        openTestDetail,
        openPackageModal,
        openLetterheadPreview,
        closeDetailModal(e) {
            if (!e || e.target.id === 'labDetailModal') {
                document.getElementById('labDetailModal').classList.remove('open');
            }
        },
        closePreviewModal(e) {
            if (!e || e.target.id === 'labPreviewModal') {
                document.getElementById('labPreviewModal').classList.remove('open');
            }
        },
        downloadWord,
        downloadPdf,
        printOrder,
        copyWhatsApp
    };

    document.addEventListener('DOMContentLoaded', () => window.LabApp.init());
})();
