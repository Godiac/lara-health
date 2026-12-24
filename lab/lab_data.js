// =========================================================================
// LARAHEALTH & PROF. DR. ARDA LEMBET - KAN TAHLILI & TETKIK KATALOGU (v1.0)
// 145+ Klinik & Fonksiyonel Tetkik + 9 Bolumlu Matbu Form Eslemesi
// + 11 Hazir Klinik Paket + Akilli Capraz Oneri & Preanalitik Hazirlik Motoru
// =========================================================================

window.LAB_CATEGORIES = [
    { id: "HEPSI", label: "Tümü", icon: "🩸" },
    { id: "Hormonlar & Over/PCOS", label: "Hormonlar & Over/PCOS", icon: "🌸" },
    { id: "Tiroid Fonksiyonları", label: "Tiroid Fonksiyonları", icon: "🦋" },
    { id: "Hemogram & Demir/Anemi", label: "Hemogram & Demir/Anemi", icon: "🔴" },
    { id: "Metabolizma & Şeker Yükleme", label: "Metabolizma & Şeker", icon: "⚖️" },
    { id: "Karaciğer, Safra & Böbrek", label: "Karaciğer & Böbrek", icon: "🫁" },
    { id: "Kardiyovasküler & Longevity", label: "Lipid & Longevity", icon: "❤️" },
    { id: "Vitamin, Mineral & Elektrolit", label: "Vitamin & Mineral", icon: "🧬" },
    { id: "Gebelik, Tarama & TORCH", label: "Gebelik, Tarama & TORCH", icon: "🤰" },
    { id: "İdrar Testleri", label: "İdrar Testleri", icon: "💧" },
    { id: "Antifosfolipit & Koagülasyon", label: "Antifosfolipit & Pıhtı", icon: "🩹" },
    { id: "Tümör Belirteçleri", label: "Tümör Belirteçleri", icon: "🔬" },
    { id: "Enflamasyon & Otoimmünite", label: "Enflamasyon & Otoimmün", icon: "🛡️" },
    { id: "Adrenal, Erkek & İleri Testler", label: "Adrenal, Erkek & İleri", icon: "⚡" }
];

// 9 Bolumlu Klasik Matbu Form Sablonu (Prof. Dr. Arda Lembet Klinigi)
window.LAB_CLASSIC_SECTIONS = [
    { num: 1, col: 1, title: "1. TARAMA TESTLERİ", ids: ["lab_ikili_test", "lab_dortlu_test", "lab_afp"] },
    { num: 2, col: 2, title: "2. İDRAR TESTLERİ", ids: ["lab_tit", "lab_idrar_kulturu", "lab_idrar_prot_kreat", "lab_24h_idrar_prot", "lab_idrar_iyot"] },
    { num: 3, col: 3, title: "3. ŞEKER YÜKLEME TESTLERİ", ids: ["lab_ogtt_50", "lab_ogtt_75", "lab_ogtt_100"] },
    { num: 4, col: 1, title: "4. BÖLÜM", ids: [
        "lab_hemogram", "lab_b12", "lab_vit_d", "lab_ferritin", "lab_demir", "lab_tdbk", "lab_crp",
        "lab_beta_hcg", "lab_alt", "lab_ast", "lab_urik_asit", "lab_bun", "lab_kreatinin",
        "lab_bil_direkt", "lab_bil_indirekt", "lab_safra_asitleri", "lab_ldh",
        "lab_total_kol", "lab_hdl", "lab_ldl", "lab_trigliserit",
        "lab_aclik_glukoz", "lab_aclik_insulin", "lab_hba1c", "lab_mg", "lab_folat", "lab_homosistein"
    ]},
    { num: 5, col: 2, title: "5. GEBELİK", ids: [
        "lab_rubella_igg", "lab_rubella_igm", "lab_toxo_igg", "lab_toxo_igm",
        "lab_cmv_igg", "lab_cmv_igm", "lab_kan_grubu", "lab_indirekt_coombs",
        "lab_vdrl", "lab_anti_hcv", "lab_anti_hbs", "lab_anti_hiv", "lab_hbsag"
    ]},
    { num: 6, col: 2, title: "6. TİROİD FONKSİYON TESTLERİ", ids: ["lab_tsh", "lab_st3", "lab_st4", "lab_anti_tpo", "lab_anti_tg"] },
    { num: 7, col: 3, title: "7. HORMONLAR", ids: [
        "lab_amh", "lab_fsh", "lab_lh", "lab_e2", "lab_progesteron", "lab_prolaktin",
        "lab_shbg", "lab_total_testo", "lab_serbest_testo", "lab_dheas", "lab_17oh_prog", "lab_androstenedion"
    ]},
    { num: 8, col: 3, title: "8. BÖLÜM", ids: ["lab_cea", "lab_ca125", "lab_ca199", "lab_ca153"] },
    { num: 9, col: 3, title: "9. ANTİFOSFOLİPİTLER", ids: [
        "lab_lupus_antikoag", "lab_antikardiyolipin", "lab_antibeta2_gp",
        "lab_antitrombin3", "lab_protein_c", "lab_protein_s"
    ]}
];

window.LAB_CATALOG = [
    // =========================================================================
    // 1. HORMONLAR & OVER / PCOS (7. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_amh", code: "AMH", loinc: "83104-0", name: "AMH (Anti-Müllerian Hormon)", classicLabel: "AMH", classicSection: 7,
        aliases: ["amh", "anti mullerian", "antimullerian", "over rezervi", "yumurta rezervi", "fertilite", "pcos"],
        category: "Hormonlar & Over/PCOS", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Siklüsün herhangi bir gününde bakılabilir.",
        convRef: "1.0 – 3.5 ng/mL (yaşa bağlı)", optRef: "1.5 – 3.0 ng/mL",
        purpose: "Over folikül rezervinin en güvenilir belirteci; <1.0 azalmış rezerv, >4.0 PCOS bulgusudur.",
        companions: ["lab_fsh", "lab_lh", "lab_e2"]
    },
    {
        id: "lab_fsh", code: "FSH", loinc: "15067-2", name: "FSH (Folikül Uyarıcı Hormon)", classicLabel: "FSH", classicSection: 7,
        aliases: ["fsh", "folikul", "menopoz", "over", "hormon", "adet"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "cycle_d2_4",
        timingNote: "Adet gören kadınlarda adetin 2–4. günü sabah bakılmalıdır.",
        convRef: "Foliküler: 3.5–12.5 | Menopoz: 25.8–134.8 mIU/mL", optRef: "Fertil 2-4. gün: 4.0 – 7.0 mIU/mL",
        purpose: "Over rezervi, perimenopoz/menopoz geçişi, PCOS (LH/FSH oranı) ve erkek spermatogenez değerlendirmesi.",
        companions: ["lab_lh", "lab_e2", "lab_amh"]
    },
    {
        id: "lab_lh", code: "LH", loinc: "10501-5", name: "LH (Lüteinleştirici Hormon)", classicLabel: "LH", classicSection: 7,
        aliases: ["lh", "luteinlestirici", "pcos", "ovulasyon", "hormon"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "cycle_d2_4",
        timingNote: "Adetin 2–4. günü FSH ve E2 ile birlikte bakılmalıdır.",
        convRef: "Foliküler: 2.4–12.6 | Pik: 14–95.6 mIU/mL", optRef: "Foliküler: 3.0 – 6.0 (LH/FSH ~1:1)",
        purpose: "Ovulasyon aksı ve PCOS tanısı (LH/FSH > 2:1).",
        companions: ["lab_fsh", "lab_e2", "lab_amh"]
    },
    {
        id: "lab_e2", code: "E2", loinc: "2243-4", name: "Östradiol (E2)", classicLabel: "E2", classicSection: 7,
        aliases: ["e2", "estradiol", "ostradiol", "ostrojen", "estrogen", "hrt", "menopoz", "hormon"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "cycle_d2_4",
        timingNote: "Bazal değerlendirmede adetin 2–4. günü; HRT takibinde hekim planına göre.",
        convRef: "Foliküler: 12.5–166 | Luteal: 43–211 | Menopoz: <30 pg/mL", optRef: "Foliküler: 30–60 | Luteal: 100–200 | Erkek: 15–25 pg/mL",
        purpose: "Baskın östrojen düzeyi; over fonksiyonu, östrojen dominansı, menopoz ve HRT doz titrasyonu.",
        companions: ["lab_fsh", "lab_lh", "lab_progesteron"]
    },
    {
        id: "lab_progesteron", code: "P4", loinc: "2839-9", name: "Progesteron", classicLabel: "PROGESTERON", classicSection: 7,
        aliases: ["progesteron", "p4", "luteal", "21. gun", "ovulasyon", "pms", "hormon"],
        category: "Hormonlar & Over/PCOS", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "cycle_d21",
        timingNote: "Beklenen adetten 7 gün önce (28 günlük siklüste 21. gün) luteal fazda bakılmalıdır.",
        convRef: "Foliküler: 0.1–0.8 | Luteal: 1.8–23.9 ng/mL", optRef: "Luteal tepe (21. gün): 12 – 20 ng/mL",
        purpose: "Ovulasyonun doğrulanması, luteal faz yetmezliği, PMS ve P4/E2 oranı değerlendirmesi.",
        companions: ["lab_e2"]
    },
    {
        id: "lab_prolaktin", code: "PRL", loinc: "2842-3", name: "Prolaktin", classicLabel: "PROLAKTİN", classicSection: 7,
        aliases: ["prolaktin", "prl", "sut hormonu", "hipofiz", "adet duzensizligi"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: "prolactin_rest",
        timingNote: "Uyandıktan 2–3 saat sonra, dinlenmiş ve stressiz ortamda sabah verilmelidir.",
        convRef: "K: 4.8–23.3 | E: 4.0–15.2 ng/mL", optRef: "5.0 – 15.0 ng/mL",
        purpose: "Hiperprolaktinemi, amenore, galaktore ve hipofiz aksı değerlendirmesi (TSH ile birlikte).",
        companions: ["lab_tsh"]
    },
    {
        id: "lab_shbg", code: "SHBG", loinc: "13967-5", name: "SHBG (Seks Hormon Bağlayıcı Globulin)", classicLabel: "SHBG", classicSection: 7,
        aliases: ["shbg", "seks hormon", "baglayici", "androjen", "pcos", "testosteron", "insülin"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: "morning_08",
        timingNote: "Sabah aç karnına Total Testosteron ile birlikte verilmelidir.",
        convRef: "K: 20–130 | E: 15–50 nmol/L", optRef: "K: 50–80 | E: 30–45 nmol/L",
        purpose: "Serbest androjen indeksi (FAI) ve serbest testosteron hesabı; insülin direncinde düşer.",
        companions: ["lab_total_testo", "lab_serbest_testo"]
    },
    {
        id: "lab_total_testo", code: "TT", loinc: "2986-8", name: "Total Testosteron", classicLabel: "TOTAL TESTOSTERON", classicSection: 7,
        aliases: ["testosteron", "testesteron", "total testosteron", "testo", "androjen", "pcos", "libido"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: "morning_08",
        timingNote: "Sabah 08:00–10:00 arasında aç karnına verilmelidir.",
        convRef: "K: 15–70 | E: 300–1000 ng/dL", optRef: "K: 25–45 | E: 550–850 ng/dL",
        purpose: "Kadında PCOS/hiperandrojenizm ve menopozal libido; erkekte hipogonadizm ve metabolik sağlık.",
        companions: ["lab_serbest_testo", "lab_shbg"]
    },
    {
        id: "lab_serbest_testo", code: "FT", loinc: "2991-8", name: "Serbest Testosteron", classicLabel: "SERBEST TESTOSTERON", classicSection: 7,
        aliases: ["serbest testosteron", "free testosterone", "testo", "testesteron", "tuylenme", "sac dokulmesi"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: "morning_08",
        timingNote: "Sabah 08:00–10:00 arası, Total Testosteron ve SHBG ile eşzamanlı.",
        convRef: "K: 0.5–2.5 | E: 8.5–25.0 pg/mL", optRef: "K: 1.0–1.8 | E: 15.0–22.0 pg/mL",
        purpose: "Dokuda biyolojik aktif androjen düzeyi (hirsutizm, akne, alopesi ve erkek performansı).",
        companions: ["lab_total_testo", "lab_shbg"]
    },
    {
        id: "lab_dheas", code: "DHEA-S", loinc: "2191-5", name: "DHEA-SO4 (DHEA-Sülfat)", classicLabel: "DHEA-S", classicSection: 7,
        aliases: ["dhea", "dheas", "dhea-s", "dhea-so4", "adrenal", "stres", "pcos"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Gün içi stabil seyreder; sabah hormon paneliyle birlikte alınır.",
        convRef: "K: 60–340 | E: 100–490 µg/dL", optRef: "K: 150–250 | E: 250–380 µg/dL",
        purpose: "Adrenal kaynaklı androjen üretimi (stres tipi PCOS ve adrenal rezerv değerlendirmesi).",
        companions: ["lab_kortizol", "lab_total_testo"]
    },
    {
        id: "lab_17oh_prog", code: "17-OHP", loinc: "1668-3", name: "17-Alfa Hidroksiprogesteron (17-OHP)", classicLabel: "17-ALFA HİDROKSİPROGESTERON", classicSection: 7,
        aliases: ["17-oh", "17 oh", "17-alfa", "hidroksiprogesteron", "kah", "adrenal", "pcos"],
        category: "Hormonlar & Over/PCOS", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: "cycle_d2_4",
        timingNote: "Adetin 2–4. günü sabah 08:00'de alınmalıdır.",
        convRef: "Foliküler: 0.2–1.3 ng/mL", optRef: "< 1.0 ng/mL (geç başlangıçlı KAH dışlama)",
        purpose: "PCOS ayırıcı tanısında non-klasik konjenital adrenal hiperplazinin (21-hidroksilaz eksikliği) dışlanması.",
        companions: ["lab_dheas", "lab_androstenedion"]
    },
    {
        id: "lab_androstenedion", code: "A4", loinc: "1854-9", name: "Androstenedion", classicLabel: "ANDROSTENEDİON", classicSection: 7,
        aliases: ["androstenedion", "androjen", "pcos", "hirsutizm", "akne"],
        category: "Hormonlar & Over/PCOS", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: "cycle_d2_4",
        timingNote: "Adetin 2–4. günü sabah alınmalıdır.",
        convRef: "K: 0.3–3.3 ng/mL", optRef: "0.8 – 2.2 ng/mL",
        purpose: "Over ve adrenal kökenli hiperandrojenizmin duyarlı belirteci.",
        companions: ["lab_total_testo", "lab_dheas", "lab_17oh_prog"]
    },
    {
        id: "lab_dht", code: "DHT", loinc: "2185-7", name: "Dihidrotestosteron (DHT)", classicLabel: null, classicSection: null,
        aliases: ["dht", "dihidrotestosteron", "sac dokulmesi", "alopesi", "akne", "prostat"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: "morning_08",
        timingNote: "Sabah aç karnına alınmalıdır.",
        convRef: "K: 24–368 | E: 250–990 pg/mL", optRef: "K: 50–150 | E: 300–600 pg/mL",
        purpose: "5-alfa redüktaz aktivitesi; androgenetik saç dökülmesi, kistik akne ve BPH değerlendirmesi.",
        companions: ["lab_total_testo", "lab_shbg"]
    },
    {
        id: "lab_makroprolaktin", code: "MPRL", loinc: "48966-6", name: "Makroprolaktin (PEG Presipitasyon)", classicLabel: null, classicSection: null,
        aliases: ["makroprolaktin", "peg", "prolaktin"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: "prolactin_rest",
        timingNote: "Yüksek prolaktin saptanan hastalarda monomerik ayrım için istenir.",
        convRef: "Geri kazanım > %60 (Negatif)", optRef: "Negatif",
        purpose: "Yalancı prolaktin yüksekliğinin (makroprolaktinemi) dışlanması.",
        companions: ["lab_prolaktin"]
    },
    {
        id: "lab_dhea_serbest", code: "DHEA", loinc: "2193-1", name: "Serbest DHEA (Dihidroepiandrosteron)", classicLabel: null, classicSection: null,
        aliases: ["serbest dhea", "dhea", "adrenal"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: "morning_08",
        timingNote: "Sabah aç karnına alınır.",
        convRef: "< 600 ng/dL", optRef: "150 – 450 ng/dL",
        purpose: "DHEA-S ile birlikte adrenal steroidogenez takibi.",
        companions: ["lab_dheas"]
    },
    {
        id: "lab_inhibin_b", code: "INHB", loinc: "38478-4", name: "İnhibin B", classicLabel: null, classicSection: null,
        aliases: ["inhibin", "over rezervi", "fertilite"],
        category: "Hormonlar & Over/PCOS", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: "cycle_d2_4",
        timingNote: "Kadında adetin 3. günü bakılır.",
        convRef: "K (3. gün): 45–200 pg/mL", optRef: "> 60 pg/mL",
        purpose: "Granüloza ve Sertoli hücre fonksiyonu / over rezerv tamamlayıcısı.",
        companions: ["lab_amh", "lab_fsh"]
    },

    // =========================================================================
    // 2. TIROID FONKSIYON TESTLERI (6. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_tsh", code: "TSH", loinc: "3016-3", name: "TSH (Tiroid Stimülan Hormon)", classicLabel: "TSH", classicSection: 6,
        aliases: ["tsh", "tiroid", "hipotiroidi", "hashimoto", "guatr", "metabolizma"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "thyroid_med",
        timingNote: "Tiroid ilacı (Levotiroksin) kullanılıyorsa sabah ilaç içilmeden kan verilmelidir.",
        convRef: "0.40 – 4.20 mIU/L", optRef: "1.00 – 2.00 mIU/L (Gebelik 1. trim: <2.5)",
        purpose: "Hipofiz-tiroid aksı birincil taraması; metabolizma hızı, gebelik ve saç/enerji değerlendirmesi.",
        companions: ["lab_st4", "lab_st3", "lab_anti_tpo", "lab_anti_tg"]
    },
    {
        id: "lab_st3", code: "FT3", loinc: "3051-0", name: "Serbest T3 (FT3 / sT3)", classicLabel: "FT3", classicSection: 6,
        aliases: ["ft3", "st3", "serbest t3", "free t3", "tiroid", "aktif tiroid"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "thyroid_med",
        timingNote: "Sabah tiroid ilacı içilmeden alınmalıdır.",
        convRef: "2.00 – 4.40 pg/mL", optRef: "3.20 – 4.00 pg/mL",
        purpose: "Hücre içi aktif tiroid hormonu ve periferik T4→T3 dönüşüm verimliliği.",
        companions: ["lab_tsh", "lab_st4"]
    },
    {
        id: "lab_st4", code: "FT4", loinc: "3024-7", name: "Serbest T4 (FT4 / sT4)", classicLabel: "FT4", classicSection: 6,
        aliases: ["ft4", "st4", "serbest t4", "free t4", "tiroid", "tiroksin"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: "thyroid_med",
        timingNote: "Levotiroksin alındıktan hemen sonra bakılırsa yalancı yüksek çıkar; ilaç öncesi veriniz.",
        convRef: "0.80 – 1.80 ng/dL", optRef: "1.10 – 1.40 ng/dL",
        purpose: "Tiroid bezinin ham prohormon üretim kapasitesi ve ilaç doz takibi.",
        companions: ["lab_tsh", "lab_st3"]
    },
    {
        id: "lab_anti_tpo", code: "Anti-TPO", loinc: "8099-4", name: "Anti-TPO (Tiroid Peroksidaz Antikoru)", classicLabel: "ANTİ-TPO", classicSection: 6,
        aliases: ["anti tpo", "antitpo", "tpo", "hashimoto", "tiroid antikor", "otoimmun"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Günün herhangi bir saatinde bakılabilir.",
        convRef: "< 34 IU/mL", optRef: "< 2.0 IU/mL (Negatif)",
        purpose: "Hashimoto tiroiditi ve gebelikte subklinik tiroid otoimmünitesi taraması.",
        companions: ["lab_anti_tg", "lab_tsh"]
    },
    {
        id: "lab_anti_tg", code: "Anti-TG", loinc: "8098-6", name: "Anti-Tiroglobulin (Anti-TG)", classicLabel: "ANTİ-TG", classicSection: 6,
        aliases: ["anti tg", "antitg", "tiroglobulin antikoru", "hashimoto", "tiroid antikor"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Anti-TPO ile birlikte istenmelidir.",
        convRef: "< 115 IU/mL", optRef: "< 4.0 IU/mL (Negatif)",
        purpose: "Hashimoto/Graves otoimmün tiroidit tanısı (Anti-TPO negatifken tek başına pozitif olabilir).",
        companions: ["lab_anti_tpo", "lab_tsh"]
    },
    {
        id: "lab_rt3", code: "rT3", loinc: "3052-8", name: "Reverse T3 (rT3 / Ters T3)", classicLabel: null, classicSection: null,
        aliases: ["rt3", "reverse t3", "ters t3", "tiroid donusum", "stres tiroid"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "sT3 ile birlikte istenmelidir (sT3/rT3 oranı > 20 hedefi).",
        convRef: "9.0 – 24.0 ng/dL", optRef: "10.0 – 15.0 ng/dL",
        purpose: "Yüksek kortizol, kronik stres veya inflamasyonda gelişen periferik T3 reseptör blokajını (metabolik fren) saptar.",
        companions: ["lab_st3", "lab_st4", "lab_kortizol"]
    },
    {
        id: "lab_trab", code: "TRAb", loinc: "5385-0", name: "TSH Reseptör Antikoru (TRAb)", classicLabel: null, classicSection: null,
        aliases: ["trab", "graves", "hipertiroidi", "tsh reseptor"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Hipertiroidi (baskılı TSH) ayırıcı tanısında istenir.",
        convRef: "< 1.75 IU/L", optRef: "Negatif",
        purpose: "Graves hastalığının spesifik otoantikor tanısı.",
        companions: ["lab_tsh", "lab_st4", "lab_st3"]
    },
    {
        id: "lab_tiroglobulin", code: "Tg", loinc: "3013-0", name: "Tiroglobulin (Tg)", classicLabel: null, classicSection: null,
        aliases: ["tiroglobulin", "tg", "tiroid nodul", "tiroid kanseri"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Mutlaka Anti-TG ile birlikte istenmelidir.",
        convRef: "1.4 – 78 ng/mL", optRef: "< 10 ng/mL (Tiroidektomi sonrası <0.2)",
        purpose: "Tiroid parankim hasarı, iyot eksikliği ve diferansiye tiroid kanseri takibi.",
        companions: ["lab_anti_tg"]
    },
    {
        id: "lab_kalsitonin", code: "CT", loinc: "1992-7", name: "Kalsitonin", classicLabel: null, classicSection: null,
        aliases: ["kalsitonin", "tiroid nodul", "meduller"],
        category: "Tiroid Fonksiyonları", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli (Soğuk)",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "K: < 5.0 | E: < 8.4 pg/mL", optRef: "< 5.0 pg/mL",
        purpose: "Tiroid nodüllerinde medüller tiroid karsinomu taraması.",
        companions: []
    },

    // =========================================================================
    // 3. HEMOGRAM & DEMIR / ANEMI (4. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_hemogram", code: "CBC", loinc: "58410-2", name: "Tam Kan Sayımı (Hemogram / CBC)", classicLabel: "TAM KAN SAYIMI", classicSection: 4,
        aliases: ["hemogram", "tam kan", "cbc", "hemoglobin", "hb", "wbc", "rbc", "mcv", "plt", "trombosit", "lokosit", "anemi"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: true, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Açlık zorunlu değildir; diğer biyokimya testleriyle sabah alınabilir.",
        convRef: "Hb K: 12–15.5 | E: 13.5–17.5 g/dL | WBC: 4–10.5", optRef: "Hb K: 13–14.5 | MCV: 85–92 | RDW < 12.8% | NLR: 1.2–2.0",
        purpose: "Anemi, enfeksiyon, enflamasyon (NLR/PLR), pıhtılaşma hücresi (PLT) ve hücresel bağışıklık taraması.",
        companions: ["lab_ferritin", "lab_b12", "lab_folat"]
    },
    {
        id: "lab_ferritin", code: "FER", loinc: "2276-4", name: "Ferritin", classicLabel: "FERRİTİN", classicSection: 4,
        aliases: ["ferritin", "demir deposu", "sac dokulmesi", "yorgunluk", "anemi"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Akut enfeksiyon sırasında yalancı yükselir; hs-CRP/CRP ile birlikte değerlendirilmelidir.",
        convRef: "K: 10–150 | E: 20–300 ng/mL", optRef: "K: 60–100 | E: 80–150 ng/mL",
        purpose: "Vücut demir deposu; <40 ng/mL saç dökülmesi, yorgunluk ve tiroid yavaşlaması yapar.",
        companions: ["lab_demir", "lab_tdbk", "lab_hs_crp"]
    },
    {
        id: "lab_demir", code: "Fe", loinc: "2498-4", name: "Serum Demiri", classicLabel: "DEMİR", classicSection: 4,
        aliases: ["demir", "serum demiri", "fe", "iron", "anemi"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: "morning_08",
        timingNote: "Sabah aç karnına, demir takviyesi son 24 saatte alınmamış olarak verilmelidir.",
        convRef: "60 – 170 µg/dL", optRef: "85 – 130 µg/dL",
        purpose: "TDBK ile birlikte Transferrin Satürasyonu (%TSAT) hesaplanarak gerçek doku demir erişimini gösterir.",
        companions: ["lab_tdbk", "lab_ferritin"]
    },
    {
        id: "lab_tdbk", code: "TDBK", loinc: "2500-7", name: "Demir Bağlama Kapasitesi (TDBK / TIBC)", classicLabel: "DEMİR BAĞLAMA KAPASİTESİ", classicSection: 4,
        aliases: ["tdbk", "tibc", "demir baglama", "uibc", "transferrin"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Serum Demiri ile birlikte sabah aç karnına alınır.",
        convRef: "250 – 450 µg/dL", optRef: "260 – 350 µg/dL",
        purpose: "Demir eksikliğinde yükselir, demir fazlalığında düşer; %TSAT hesabı için gereklidir.",
        companions: ["lab_demir", "lab_ferritin"]
    },
    {
        id: "lab_tsat", code: "TSAT", loinc: "2502-3", name: "Transferrin Satürasyonu (%TSAT)", classicLabel: null, classicSection: null,
        aliases: ["tsat", "transferrin saturasyonu", "demir saturasyonu"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına (Demir / TDBK × 100).",
        convRef: "%15 – 50", optRef: "%25 – 40",
        purpose: "%20 altı doku demir açlığı; %45 üzeri demir yüklenmesi (hemokromatozis) uyarısıdır.",
        companions: ["lab_ferritin", "lab_demir"]
    },
    {
        id: "lab_stfr", code: "sTfR", loinc: "30248-9", name: "Çözünür Transferrin Reseptörü (sTfR)", classicLabel: null, classicSection: null,
        aliases: ["stfr", "transferrin reseptoru", "kronik hastalik anemisi"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Enflamasyondan etkilenmez.",
        convRef: "0.9 – 2.3 mg/L", optRef: "1.0 – 1.8 mg/L",
        purpose: "Yüksek CRP/Ferritin varlığında gerçek demir eksikliğini ayırt eden altın standart test.",
        companions: ["lab_ferritin", "lab_hs_crp"]
    },
    {
        id: "lab_retikulosit", code: "RETIC", loinc: "17849-1", name: "Retikülosit Sayısı", classicLabel: null, classicSection: null,
        aliases: ["retikulosit", "kemik iligi", "anemi"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: false, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Hemogram ile aynı tüpten çalışılabilir.",
        convRef: "%0.5 – 2.0", optRef: "%0.8 – 1.5",
        purpose: "Kemik iliğinin yeni eritrosit üretim yanıtını (rejeneratif vs. hiporejeneratif anemi) gösterir.",
        companions: ["lab_hemogram"]
    },
    {
        id: "lab_periferik_yayma", code: "PY", loinc: "5909-7", name: "Periferik Yayma", classicLabel: null, classicSection: null,
        aliases: ["periferik yayma", "morfoloji", "hematoloji"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: false, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Hemogram anormalliğinde doğrulama amaçlı.",
        convRef: "Normal hücre morfolojisi", optRef: "Normal",
        purpose: "Eritrosit, lökosit ve trombosit morfolojisinin mikroskopik doğrulaması.",
        companions: ["lab_hemogram"]
    },
    {
        id: "lab_hb_elektroforezi", code: "HbEL", loinc: "4547-6", name: "Hemoglobin Elektroforezi (Talasemi Taraması)", classicLabel: null, classicSection: null,
        aliases: ["talasemi", "akdeniz anemisi", "hemoglobin elektroforezi", "evlilik"],
        category: "Hemogram & Demir/Anemi", gender: "ALL", common: false, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Mikrositoz (MCV < 80) + Normal RDW varlığında istenir.",
        convRef: "HbA > %95 | HbA2 < %3.5 | HbF < %1", optRef: "Normal",
        purpose: "Beta-talasemi taşıyıcılığı ve hemoglobinopati tanısı.",
        companions: ["lab_hemogram", "lab_ferritin"]
    },

    // =========================================================================
    // 4. METABOLIZMA, GLISEMIK & SEKER YUKLEME (3. & 4. BOLUM)
    // =========================================================================
    {
        id: "lab_aclik_glukoz", code: "GLU", loinc: "1558-6", name: "Açlık Kan Şekeri (Açlık Glukozu)", classicLabel: "AÇLIK GLUKOZ", classicSection: 4,
        aliases: ["glukoz", "glikoz", "seker", "aclik sekeri", "aclik glukoz", "diyabet", "homa"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: true, sample: "Kan (Serum/Plazma)", tube: "Sarı Jelli / Gri",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "En az 8–12 saat gece açlığı gerektirir.",
        convRef: "70 – 100 mg/dL (Gebelik < 92)", optRef: "75 – 86 mg/dL",
        purpose: "Açlık glisemi düzeyi, prediyabet/diyabet ve HOMA-IR hesabı.",
        companions: ["lab_aclik_insulin", "lab_hba1c"]
    },
    {
        id: "lab_aclik_insulin", code: "INS", loinc: "20448-7", name: "Açlık İnsülini (+ HOMA-IR)", classicLabel: "AÇLIK İNSÜLİN", classicSection: 4,
        aliases: ["insulin", "aclik insulini", "homa", "homa-ir", "insulin direnci", "kilo", "pcos"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: null,
        timingNote: "10–12 saat açlık sonrası Açlık Glukozu ile aynı anda alınmalıdır.",
        convRef: "2.6 – 24.9 µIU/mL", optRef: "2.0 – 5.0 µIU/mL (HOMA-IR < 1.4)",
        purpose: "Kompanse hiperinsülinizm, insülin direnci, PCOS ve kilo direnci ana göstergesi.",
        companions: ["lab_aclik_glukoz", "lab_hba1c"]
    },
    {
        id: "lab_hba1c", code: "HbA1c", loinc: "4548-4", name: "HbA1c (3 Aylık Ortalama Şeker)", classicLabel: "HbA1c", classicSection: 4,
        aliases: ["hba1c", "a1c", "glike hemoglobin", "3 aylik seker", "diyabet"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: true, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Son 90 günlük ortalama glukozu yansıtır; anemide yalancı düşük çıkabilir.",
        convRef: "%4.0 – 5.6 (Prediyabet: 5.7–6.4)", optRef: "%4.8 – 5.2",
        purpose: "Uzun dönem glisemik kontrol ve vasküler glikasyon yükü.",
        companions: ["lab_aclik_glukoz", "lab_aclik_insulin"]
    },
    {
        id: "lab_ogtt_50", code: "OGTT-50", loinc: "1504-0", name: "OGTT 50 gr (Gebelik Tarama Şeker Yükleme)", classicLabel: "OGTT 50 GR", classicSection: 3,
        aliases: ["ogtt", "ogtt 50", "50 gr", "seker yukleme", "gebelik sekeri", "gdm"],
        category: "Metabolizma & Şeker Yükleme", gender: "F", common: true, sample: "Kan (Plazma)", tube: "Gri Florürlü",
        fasting: false, biotin: false, timingTag: "ogtt_prep",
        timingNote: "Gebeliğin 24–28. haftasında (açlık gerekmez) 50 gr glukoz sonrası 1. saat kan şekeri ölçülür.",
        convRef: "1. Saat < 140 mg/dL", optRef: "< 130 mg/dL",
        purpose: "Gestasyonel diyabet (GDM) 1. basamak tarama testi.",
        companions: []
    },
    {
        id: "lab_ogtt_75", code: "OGTT-75", loinc: "20436-2", name: "OGTT 75 gr (0., 1. ve 2. Saat Şeker Yükleme)", classicLabel: "OGTT 75 GR", classicSection: 3,
        aliases: ["ogtt", "ogtt 75", "75 gr", "seker yukleme", "gebelik sekeri", "gdm", "bozulmus glukoz"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Gri Florürlü",
        fasting: true, biotin: false, timingTag: "ogtt_prep",
        timingNote: "8–12 saat açlık gerektirir; test öncesi 3 gün normal karbonhidratlı beslenilmelidir.",
        convRef: "Gebelik: 0.s <92 | 1.s <180 | 2.s <153 mg/dL", optRef: "Normal glukoz toleransı",
        purpose: "Tek aşamalı Gestasyonel Diyabet (IADPSG) ve erişkin gizli diyabet kesin tanı testi.",
        companions: []
    },
    {
        id: "lab_ogtt_100", code: "OGTT-100", loinc: "1501-6", name: "OGTT 100 gr (0., 1., 2. ve 3. Saat Tanı Testi)", classicLabel: "OGTT 100 GR", classicSection: 3,
        aliases: ["ogtt", "ogtt 100", "100 gr", "seker yukleme", "gebelik sekeri"],
        category: "Metabolizma & Şeker Yükleme", gender: "F", common: false, sample: "Kan (Plazma)", tube: "Gri Florürlü",
        fasting: true, biotin: false, timingTag: "ogtt_prep",
        timingNote: "50 gr OGTT yüksek çıkan gebelerde 8–12 saat açlıkla 3 saatlik tanı testi olarak uygulanır.",
        convRef: "0.s <95 | 1.s <180 | 2.s <155 | 3.s <140 mg/dL", optRef: "Tüm değerler sınır altında",
        purpose: "İki aşamalı Gestasyonel Diyabet kesin tanı testi.",
        companions: []
    },
    {
        id: "lab_c_peptid", code: "C-PEP", loinc: "1986-9", name: "C-Peptid (Açlık)", classicLabel: null, classicSection: null,
        aliases: ["c peptid", "cpeptid", "pankreas", "beta hucre", "insulin"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: null,
        timingNote: "Sabah aç karnına alınmalıdır.",
        convRef: "0.8 – 3.8 ng/mL", optRef: "1.2 – 2.2 ng/mL",
        purpose: "Pankreas endojen insülin üretim rezervinin değerlendirilmesi.",
        companions: ["lab_aclik_glukoz", "lab_aclik_insulin"]
    },
    {
        id: "lab_fruktozamin", code: "FRUC", loinc: "15069-8", name: "Fruktozamin", classicLabel: null, classicSection: null,
        aliases: ["fruktozamin", "2 haftalik seker", "gebelik sekeri", "anemi hba1c"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Anemili veya gebe hastalarda HbA1c alternatifi (son 2–3 hafta).",
        convRef: "200 – 285 µmol/L", optRef: "205 – 240 µmol/L",
        purpose: "Son 14–21 günlük hızlı glukoz dalgalanma göstergesi.",
        companions: ["lab_hba1c"]
    },
    {
        id: "lab_tokluk_glukoz", code: "PP-GLU", loinc: "1520-6", name: "Tokluk Kan Şekeri (2. Saat)", classicLabel: null, classicSection: null,
        aliases: ["tokluk sekeri", "postprandiyal", "2 saat glukoz"],
        category: "Metabolizma & Şeker Yükleme", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Yemeğin ilk lokmasından tam 2 saat sonra verilir.",
        convRef: "< 140 mg/dL", optRef: "< 120 mg/dL",
        purpose: "Yemek sonrası glisemik pik ve reaktif hipoglisemi değerlendirmesi.",
        companions: ["lab_aclik_glukoz"]
    },

    // =========================================================================
    // 5. KARACIGER, SAFRA & BOBREK (4. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_alt", code: "ALT", loinc: "1742-6", name: "ALT (Alanin Aminotransferaz / SGPT)", classicLabel: "ALT", classicSection: 4,
        aliases: ["alt", "sgpt", "karaciger", "yaglanma", "nafld", "ilac takip"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınmalıdır.",
        convRef: "K: 7–35 | E: 9–50 U/L", optRef: "K: 12–22 | E: 15–25 U/L",
        purpose: "Karaciğer yağlanması (NAFLD), hepatosit hasarı ve ilaç güvenliği takibi.",
        companions: ["lab_ast", "lab_ggt", "lab_alp"]
    },
    {
        id: "lab_ast", code: "AST", loinc: "1920-8", name: "AST (Aspartat Aminotransferaz / SGOT)", classicLabel: "AST", classicSection: 4,
        aliases: ["ast", "sgot", "karaciger", "kas", "ilac takip"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Ağır egzersizden sonraki 24–48 saatte kas kaynaklı yükselebilir.",
        convRef: "K: 10–35 | E: 10–40 U/L", optRef: "K: 15–23 | E: 15–26 U/L",
        purpose: "Karaciğer, safra ve kas/miyokard hasarı göstergesi (AST/ALT oranı).",
        companions: ["lab_alt", "lab_ggt"]
    },
    {
        id: "lab_ggt", code: "GGT", loinc: "2324-2", name: "GGT (Gama-Glutamil Transferaz)", classicLabel: null, classicSection: null,
        aliases: ["ggt", "safra", "karaciger", "glutatyon", "detoks", "alkol"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "K: 5–36 | E: 8–61 U/L", optRef: "K: 10–20 | E: 12–25 U/L",
        purpose: "Safra durağanlığı, oksidatif stres, glutatyon tükenmesi ve toksik karaciğer yükü.",
        companions: ["lab_alt", "lab_ast", "lab_alp"]
    },
    {
        id: "lab_alp", code: "ALP", loinc: "6768-6", name: "Alkalen Fosfataz (ALP)", classicLabel: null, classicSection: null,
        aliases: ["alp", "alkalen fosfataz", "safra", "kemik", "cinko"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Gebelik 3. trimesterde plasental kaynaklı fizyolojik yükselir.",
        convRef: "30 – 120 U/L", optRef: "50 – 85 U/L (<45 çinko eksikliği ipucu)",
        purpose: "Safra yolu tıkanıklığı, kemik turnover ve fonksiyonel çinko durumu.",
        companions: ["lab_ggt"]
    },
    {
        id: "lab_bil_direkt", code: "D-BIL", loinc: "1968-7", name: "Bilirubin Direkt (Konjuge)", classicLabel: "BİLİRUBİN DİREKT", classicSection: 4,
        aliases: ["bilirubin direkt", "direkt bilirubin", "sarilik", "safra", "kolestaz"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "0.0 – 0.3 mg/dL", optRef: "< 0.2 mg/dL",
        purpose: "Safra akım bozukluğu, gebelik kolestazı ve hepatobiliyer tıkanıklık değerlendirmesi.",
        companions: ["lab_bil_indirekt", "lab_bil_total", "lab_safra_asitleri"]
    },
    {
        id: "lab_bil_indirekt", code: "I-BIL", loinc: "1971-1", name: "Bilirubin Serbest (İndirekt / Nokonjuge)", classicLabel: "BİLİRUBİN SERBEST", classicSection: 4,
        aliases: ["bilirubin serbest", "indirekt bilirubin", "gilbert", "hemoliz"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "0.1 – 0.9 mg/dL", optRef: "0.2 – 0.7 mg/dL",
        purpose: "Gilbert sendromu (UGT1A1), hemoliz ve karaciğer konjugasyon kapasitesi.",
        companions: ["lab_bil_direkt", "lab_bil_total"]
    },
    {
        id: "lab_bil_total", code: "T-BIL", loinc: "1975-2", name: "Total Bilirubin", classicLabel: null, classicSection: null,
        aliases: ["total bilirubin", "bilirubin", "gilbert", "karaciger"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "0.2 – 1.2 mg/dL", optRef: "0.4 – 0.9 mg/dL",
        purpose: "Genel bilirubin metabolizması ve karaciğer detoks değerlendirmesi.",
        companions: ["lab_bil_direkt", "lab_bil_indirekt"]
    },
    {
        id: "lab_safra_asitleri", code: "TBA", loinc: "14628-2", name: "Safra Asitleri (Total Bile Acids - Açlık)", classicLabel: "SAFRA ASİTLERİ", classicSection: 4,
        aliases: ["safra asitleri", "gebelik kolestazi", "kasinti", "bile acid", "kolestaz"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Mutlaka 8–12 saat aç karnına verilmelidir (toklukta fizyolojik yükselir).",
        convRef: "< 10 µmol/L", optRef: "< 6 µmol/L",
        purpose: "İntrahepatik gebelik kolestazı (kaşıntı) tanı ve fetal risk takibinde altın standart test.",
        companions: ["lab_alt", "lab_ast", "lab_bil_direkt"]
    },
    {
        id: "lab_ldh", code: "LDH", loinc: "2532-0", name: "LDH (Laktat Dehidrogenaz)", classicLabel: "LDH", classicSection: 4,
        aliases: ["ldh", "laktat dehidrogenaz", "hellp", "hemoliz", "preeklampsi", "doku hasari"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Hemolizsiz temiz kan alımı önemlidir.",
        convRef: "135 – 225 U/L", optRef: "140 – 180 U/L",
        purpose: "HELLP sendromu, preeklampsi, hemoliz ve hücresel doku yıkımı belirteci.",
        companions: ["lab_ast", "lab_alt", "lab_hemogram"]
    },
    {
        id: "lab_bun", code: "BUN", loinc: "3094-0", name: "BUN / Üre (Kan Üre Azotu)", classicLabel: "BUN", classicSection: 4,
        aliases: ["bun", "ure", "bobrek", "hidrasyon", "protein"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "BUN: 6–20 | Üre: 10–50 mg/dL", optRef: "BUN: 12–18 mg/dL",
        purpose: "Böbrek süzme fonksiyonu, hidrasyon durumu ve protein metabolizması.",
        companions: ["lab_kreatinin"]
    },
    {
        id: "lab_kreatinin", code: "CREA", loinc: "2160-0", name: "Kreatinin (+ eGFR)", classicLabel: "KREATİNİN", classicSection: 4,
        aliases: ["kreatinin", "crea", "egfr", "bobrek", "gfr"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "K: 0.5–0.9 | E: 0.7–1.2 mg/dL | eGFR > 60", optRef: "K: 0.65–0.85 | E: 0.80–1.05 | eGFR > 90",
        purpose: "Glomerüler filtrasyon hızı (böbrek fonksiyonu) ve kas kütlesi takibi.",
        companions: ["lab_bun", "lab_urik_asit"]
    },
    {
        id: "lab_urik_asit", code: "UA", loinc: "3084-1", name: "Ürik Asit", classicLabel: "ÜRİK ASİT", classicSection: 4,
        aliases: ["urik asit", "gut", "preeklampsi", "bobrek", "fruktoz", "tansiyon"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "K: 2.4–5.7 | E: 3.4–7.0 mg/dL", optRef: "K: 3.2–4.8 | E: 4.0–5.5 mg/dL",
        purpose: "Gebelikte preeklampsi izlemi, gut, fruktoz yükü ve vasküler endotel sağlığı.",
        companions: ["lab_kreatinin"]
    },
    {
        id: "lab_sistatin_c", code: "CYSC", loinc: "33863-2", name: "Sistatin C", classicLabel: null, classicSection: null,
        aliases: ["sistatin c", "cystatin c", "bobrek", "egfr", "longevity"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Kas kütlesinden bağımsız en hassas böbrek filtrasyon belirtecidir.",
        convRef: "0.53 – 0.95 mg/L", optRef: "< 0.80 mg/L",
        purpose: "Sporcularda ve longevity protokollerinde gerçek böbrek fonksiyonu ölçümü.",
        companions: ["lab_kreatinin"]
    },
    {
        id: "lab_albumin", code: "ALB", loinc: "1751-7", name: "Albumin (Serum)", classicLabel: null, classicSection: null,
        aliases: ["albumin", "protein", "karaciger", "kalsiyum duzeltme", "shbg"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Düzeltilmiş Kalsiyum ve Serbest Testosteron hesabı için de kullanılır.",
        convRef: "3.5 – 5.2 g/dL", optRef: "4.3 – 4.9 g/dL",
        purpose: "Karaciğer sentez kapasitesi, beslenme durumu ve biyolojik yaş (PhenoAge) belirteci.",
        companions: ["lab_total_protein"]
    },
    {
        id: "lab_total_protein", code: "TP", loinc: "2885-2", name: "Total Protein", classicLabel: null, classicSection: null,
        aliases: ["total protein", "globulin", "beslenme"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Albumin ile birlikte A/G oranı için istenir.",
        convRef: "6.4 – 8.3 g/dL", optRef: "6.9 – 7.5 g/dL",
        purpose: "Protein alımı, kronik inflamasyon ve karaciğer sentezi.",
        companions: ["lab_albumin"]
    },
    {
        id: "lab_amilaz", code: "AMY", loinc: "1798-8", name: "Amilaz & Lipaz (Pankreas Enzimleri)", classicLabel: null, classicSection: null,
        aliases: ["amilaz", "lipaz", "pankreas", "sindirim"],
        category: "Karaciğer, Safra & Böbrek", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Aç karnına alınır.",
        convRef: "Amilaz: 28–100 | Lipaz: 13–60 U/L", optRef: "Normal aralık",
        purpose: "Pankreas inflamasyonu ve GLP-1 tedavisi öncesi/sırası güvenlik kontrolü.",
        companions: []
    },

    // =========================================================================
    // 6. KARDIYOVASKULER, LIPID & LONGEVITY (4. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_total_kol", code: "T-CHOL", loinc: "2093-3", name: "Total Kolesterol", classicLabel: "TOTAL KOLESTEROL", classicSection: 4,
        aliases: ["kolesterol", "total kolesterol", "lipid", "kalp", "yag"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "10–12 saat gece açlığı gerektirir.",
        convRef: "< 200 mg/dL", optRef: "160 – 200 mg/dL (ApoB ile birlikte yorumlanır)",
        purpose: "Temel lipid paneli ve kardiyovasküler risk taraması.",
        companions: ["lab_ldl", "lab_hdl", "lab_trigliserit"]
    },
    {
        id: "lab_hdl", code: "HDL", loinc: "2085-9", name: "HDL Kolesterol", classicLabel: "HDL", classicSection: 4,
        aliases: ["hdl", "iyi kolesterol", "lipid", "tg/hdl"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "10–12 saat açlık gerektirir.",
        convRef: "K: > 50 | E: > 40 mg/dL", optRef: "> 60 mg/dL (TG/HDL < 1.5)",
        purpose: "Ters kolesterol taşınması ve metabolik sağlık/insülin duyarlılığı (TG/HDL oranı).",
        companions: ["lab_trigliserit", "lab_ldl"]
    },
    {
        id: "lab_ldl", code: "LDL", loinc: "18262-6", name: "LDL Kolesterol (Direkt)", classicLabel: "LDL", classicSection: 4,
        aliases: ["ldl", "kotu kolesterol", "lipid", "ateroskleroz"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "10–12 saat açlık gerektirir.",
        convRef: "< 130 mg/dL (Risk grubuna göre <70/<55)", optRef: "< 100 mg/dL (Longevity: ApoB < 70)",
        purpose: "Aterojenik lipoprotein yükü ve statin/beslenme yanıt takibi.",
        companions: ["lab_apob", "lab_hdl", "lab_trigliserit"]
    },
    {
        id: "lab_trigliserit", code: "TG", loinc: "2571-8", name: "Trigliserit", classicLabel: "TRİGLİSERİT", classicSection: 4,
        aliases: ["trigliserit", "tg", "lipid", "karaciger yaglanmasi", "insulin direnci", "izotretinoin"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "12 saat tam açlık şarttır (son 24 saat alkol alınmamalıdır).",
        convRef: "< 150 mg/dL", optRef: "< 80 mg/dL",
        purpose: "İnsülin direnci, karaciğer yağlanması, TG/HDL oranı ve ilaç (izotretinoin) güvenliği.",
        companions: ["lab_hdl", "lab_aclik_insulin"]
    },
    {
        id: "lab_apob", code: "ApoB", loinc: "1884-6", name: "Apolipoprotein B (ApoB)", classicLabel: null, classicSection: null,
        aliases: ["apob", "apo b", "apolipoprotein b", "longevity", "kalp", "plak", "sdldl"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "LDL normal çıksa bile gerçek aterojenik partikül sayısını gösterir.",
        convRef: "60 – 130 mg/dL", optRef: "< 70 mg/dL (Yüksek riskte < 55)",
        purpose: "Longevity tıbbında kardiyovasküler risk ve plak oluşumunun 1 numaralı belirteci.",
        companions: ["lab_lpa", "lab_apoa1", "lab_hs_crp"]
    },
    {
        id: "lab_lpa", code: "Lp(a)", loinc: "10835-7", name: "Lipoprotein(a) [Lp(a)]", classicLabel: null, classicSection: null,
        aliases: ["lpa", "lp(a)", "lipoprotein a", "genetik kolesterol", "longevity", "kalp krizi"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Genetik olarak belirlenir; erişkin ömründe en az 1 kez mutlaka bakılmalıdır.",
        convRef: "< 30 mg/dL (< 75 nmol/L)", optRef: "< 20 mg/dL (< 50 nmol/L)",
        purpose: "Bağımsız genetik ateroskleroz, aort kapak kalsifikasyonu ve erken tromboz risk taraması.",
        companions: ["lab_apob", "lab_homosistein"]
    },
    {
        id: "lab_apoa1", code: "ApoA1", loinc: "1869-7", name: "Apolipoprotein A1 (ApoA1)", classicLabel: null, classicSection: null,
        aliases: ["apoa1", "apo a1", "apolipoprotein a1", "hdl", "longevity"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "ApoB ile birlikte ApoB/ApoA1 oranı için istenir.",
        convRef: "K: > 125 | E: > 110 mg/dL", optRef: "> 150 mg/dL (ApoB/ApoA1 < 0.6)",
        purpose: "Koruyucu HDL partikül fonksiyonu ve ApoB/ApoA1 dengesi.",
        companions: ["lab_apob"]
    },
    {
        id: "lab_omega3_index", code: "O3I", loinc: "81629-8", name: "Omega-3 İndeksi (EPA + DHA Eritrosit %)", classicLabel: null, classicSection: null,
        aliases: ["omega 3", "omega-3", "epa", "dha", "longevity", "yag asitleri"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: false, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Eritrosit membranındaki son 3 aylık EPA+DHA oranını ölçer.",
        convRef: "%4 – 8", optRef: "> %8.0 (AA/EPA < 3:1)",
        purpose: "Hücre zarı esnekliği, anti-enflamatuar kapasite ve kardiyak koruma.",
        companions: ["lab_hs_crp"]
    },
    {
        id: "lab_nt_probnp", code: "NT-proBNP", loinc: "33762-6", name: "NT-proBNP", classicLabel: null, classicSection: null,
        aliases: ["nt-probnp", "bnp", "kalp yetmezligi", "kardiyak"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli / Mor",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Kardiyak duvar gerilimi taraması.",
        convRef: "< 125 pg/mL", optRef: "< 50 pg/mL",
        purpose: "Subklinik kalp yetmezliği ve kardiyak volüm yükü değerlendirmesi.",
        companions: []
    },
    {
        id: "lab_hs_troponin", code: "hs-cTn", loinc: "67151-1", name: "Yüksek Duyarlılıklı Troponin I / T", classicLabel: null, classicSection: null,
        aliases: ["troponin", "kalp", "miyokard"],
        category: "Kardiyovasküler & Longevity", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Biyotin girişimine hassastır.",
        convRef: "< 14 ng/L", optRef: "< 4 ng/L",
        purpose: "Miyokard hasarı ve subklinik kardiyovasküler risk belirteci.",
        companions: []
    },

    // =========================================================================
    // 7. VITAMIN, MINERAL, ELEKTROLIT & METILASYON (4. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_b12", code: "B12", loinc: "2132-9", name: "Vitamin B12 (Total Kobalamin)", classicLabel: "VİTAMİN B12", classicSection: 4,
        aliases: ["b12", "vitamin b12", "kobalamin", "metilasyon", "unutkanlik", "metformin", "anemi"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: null,
        timingNote: "B12 takviyesi alınıyorsa doğru bazal ölçüm için 3–5 gün ara önerilir.",
        convRef: "200 – 900 pg/mL", optRef: "550 – 850 pg/mL",
        purpose: "Sinir kılıfı (miyelin), DNA sentezi, metilasyon ve hematopoez (Homosistein ile birlikte okunur).",
        companions: ["lab_folat", "lab_homosistein"]
    },
    {
        id: "lab_vit_d", code: "25-OH D3", loinc: "1989-3", name: "25-OH Vitamin D3", classicLabel: "VİTAMİN D", classicSection: 4,
        aliases: ["d vitamini", "vitamin d", "25-oh", "d3", "kalsidiol", "kemik", "bagisiklik"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Günün herhangi bir saatinde verilebilir.",
        convRef: "20 – 100 ng/mL", optRef: "50 – 80 ng/mL",
        purpose: "İmmün modülasyon, hormon reseptör duyarlılığı, kemik mineralizasyonu ve gebelik sağlığı.",
        companions: ["lab_kalsiyum", "lab_mg"]
    },
    {
        id: "lab_folat", code: "FOL", loinc: "2284-8", name: "Folik Asit (Serum Folat)", classicLabel: "FOLİK ASİT", classicSection: 4,
        aliases: ["folik asit", "folat", "b9", "metilfolat", "mthfr", "gebelik", "homosistein"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: null,
        timingNote: "Aç karnına alınmalıdır (yemek sonrası hızla dalgalanır).",
        convRef: "3.0 – 20.0 ng/mL", optRef: "8.0 – 15.0 ng/mL",
        purpose: "Nöral tüp defekti önleme, DNA sentezi ve metilasyon döngüsü.",
        companions: ["lab_b12", "lab_homosistein"]
    },
    {
        id: "lab_homosistein", code: "HCY", loinc: "13965-9", name: "Homosistein", classicLabel: "HOMOSİSTEİN", classicSection: 4,
        aliases: ["homosistein", "hcy", "metilasyon", "mthfr", "pihti", "trombofili", "damar", "b12"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mor EDTA (Soğuk)",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "10–12 saat gece açlığı şarttır; numune hızla santrifüj edilmelidir.",
        convRef: "5.0 – 15.0 µmol/L", optRef: "6.0 – 8.5 µmol/L",
        purpose: "Hücresel metilasyon (MTHFR), endotel hasarı, gebelik kaybı/trombofili ve nörolojik risk belirteci.",
        companions: ["lab_b12", "lab_folat"]
    },
    {
        id: "lab_mg", code: "Mg", loinc: "19123-9", name: "Magnezyum (Serum)", classicLabel: "MAGNEZYUM", classicSection: 4,
        aliases: ["magnezyum", "mg", "kramp", "uyku", "stres", "elektrolit"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "1.6 – 2.6 mg/dL", optRef: "2.2 – 2.5 mg/dL",
        purpose: "300+ enzimatik reaksiyon, sinir-kas iletimi, glukoz metabolizması ve uyku kalitesi.",
        companions: ["lab_rbc_mg"]
    },
    {
        id: "lab_rbc_mg", code: "RBC-Mg", loinc: "2602-1", name: "Eritrosit İçi Magnezyum (RBC-Mg)", classicLabel: null, classicSection: null,
        aliases: ["rbc mg", "eritrosit ici magnezyum", "hucre ici magnezyum", "longevity"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Tam Kan)", tube: "Yeşil Heparin / Mor",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Hücresel magnezyum deposunu ölçen altın standart testtir.",
        convRef: "4.2 – 6.8 mg/dL", optRef: "5.5 – 6.5 mg/dL",
        purpose: "Serum magnezyum normal görünürken gizli hücre içi eksikliği yakalar.",
        companions: ["lab_mg"]
    },
    {
        id: "lab_cinko", code: "Zn", loinc: "5763-8", name: "Çinko (Serum)", classicLabel: null, classicSection: null,
        aliases: ["cinko", "zn", "zinc", "sac", "cilt", "bagisiklik", "tiroid", "testosteron"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Lacivert Eser Element",
        fasting: true, biotin: false, timingTag: "morning_08",
        timingNote: "Sabah aç karnına (gün içinde yemekle %20 düşer).",
        convRef: "70 – 130 µg/dL", optRef: "90 – 120 µg/dL (Zn/Cu: 0.8–1.2)",
        purpose: "Saç/cilt onarımı, T4→T3 dönüşümü, bağışıklık, insülin depolanması ve androjen sentezi.",
        companions: ["lab_bakir", "lab_selenyum"]
    },
    {
        id: "lab_bakir", code: "Cu", loinc: "5631-7", name: "Bakır (Serum)", classicLabel: null, classicSection: null,
        aliases: ["bakir", "cu", "copper", "cinko bakir", "anemi", "ostrojen"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Lacivert Eser Element",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Çinko ile birlikte oran (Zn/Cu) değerlendirmesi için istenir.",
        convRef: "70 – 140 µg/dL", optRef: "85 – 115 µg/dL",
        purpose: "Demir mobilizasyonu, kolajen çapraz bağlanması ve yüksek çinko/östrojen dengesi.",
        companions: ["lab_cinko"]
    },
    {
        id: "lab_selenyum", code: "Se", loinc: "5724-0", name: "Selenyum (Serum)", classicLabel: null, classicSection: null,
        aliases: ["selenyum", "se", "selenium", "hashimoto", "tiroid", "glutatyon"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Lacivert Eser Element",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "70 – 150 µg/L", optRef: "110 – 140 µg/L",
        purpose: "Tiroid deiyodinaz enzimi, Anti-TPO düşüşü ve glutatyon peroksidaz kofaktörü.",
        companions: ["lab_anti_tpo", "lab_st3"]
    },
    {
        id: "lab_aktif_b12", code: "HoloTC", loinc: "48965-8", name: "Aktif B12 (Holotranskobalamin)", classicLabel: null, classicSection: null,
        aliases: ["aktif b12", "holotranskobalamin", "b12"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: null,
        timingNote: "Sınırda B12 (200–450) olan hastalarda hücresel aktif fraksiyonu ölçer.",
        convRef: "> 37 pmol/L", optRef: "> 70 pmol/L",
        purpose: "Hücre içine girebilen gerçek biyolojik aktif B12 düzeyi.",
        companions: ["lab_b12", "lab_mma"]
    },
    {
        id: "lab_mma", code: "MMA", loinc: "13964-2", name: "Metilmalonik Asit (MMA)", classicLabel: null, classicSection: null,
        aliases: ["mma", "metilmalonik asit", "b12 eksikligi", "metilasyon"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Böbrek fonksiyonu (Kreatinin) normal olmalıdır.",
        convRef: "< 0.40 µmol/L", optRef: "< 0.25 µmol/L",
        purpose: "Hücre içi B12 eksikliğinin en spesifik fonksiyonel doğrulayıcısı.",
        companions: ["lab_b12", "lab_homosistein"]
    },
    {
        id: "lab_b6", code: "Vit B6", loinc: "2907-4", name: "Vitamin B6 (Piridoksal-5-Fosfat / P5P)", classicLabel: null, classicSection: null,
        aliases: ["b6", "p5p", "piridoksin", "noropati", "homosistein", "takviye"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mor EDTA (Işıktan Korunmuş)",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Işıktan korunarak alınmalıdır; takviye alanlarda toksisite/yükseklik takibi için kritik.",
        convRef: "5 – 50 µg/L (20–125 nmol/L)", optRef: "15 – 35 µg/L",
        purpose: "Nörotransmitter sentezi, homosistein transsülfürasyonu ve aşırı B6 birikimi (nöropati) kontrolü.",
        companions: ["lab_homosistein"]
    },
    {
        id: "lab_kalsiyum", code: "Ca", loinc: "17861-6", name: "Kalsiyum (Total) & İyonize Kalsiyum", classicLabel: null, classicSection: null,
        aliases: ["kalsiyum", "ca", "iyonize kalsiyum", "kemik", "paratiroid", "osteoporoz"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Düzeltilmiş kalsiyum için Albumin ile birlikte istenmelidir.",
        convRef: "8.5 – 10.5 mg/dL", optRef: "9.2 – 9.8 mg/dL",
        purpose: "Kemik metabolizması, paratiroid fonksiyonu ve yüksek doz D vitamini güvenliği.",
        companions: ["lab_albumin", "lab_pth", "lab_vit_d"]
    },
    {
        id: "lab_fosfor", code: "P", loinc: "2777-1", name: "Fosfor (İnorganik)", classicLabel: null, classicSection: null,
        aliases: ["fosfor", "kemik", "paratiroid", "bobrek"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "2.5 – 4.5 mg/dL", optRef: "3.2 – 4.0 mg/dL",
        purpose: "Kemik mineralizasyonu, D vitamini ve paratiroid aksı.",
        companions: ["lab_kalsiyum", "lab_pth"]
    },
    {
        id: "lab_pth", code: "PTH", loinc: "2731-8", name: "Parathormon (İntakt PTH)", classicLabel: null, classicSection: null,
        aliases: ["pth", "parathormon", "paratiroid", "kalsiyum", "osteoporoz"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Plazma)", tube: "Mor EDTA (Soğuk)",
        fasting: true, biotin: true, timingTag: null,
        timingNote: "Kalsiyum ve 25-OH D3 ile aynı gün alınmalıdır.",
        convRef: "15 – 65 pg/mL", optRef: "25 – 45 pg/mL",
        purpose: "Hiperparatiroidizm, kemik erimesi ve D vitamini eksikliğine sekonder yanıt.",
        companions: ["lab_kalsiyum", "lab_vit_d"]
    },
    {
        id: "lab_elektrolitler", code: "Na/K/Cl", loinc: "24326-1", name: "Elektrolit Paneli (Sodyum, Potasyum, Klor)", classicLabel: null, classicSection: null,
        aliases: ["sodyum", "potasyum", "klor", "elektrolit", "na", "k", "cl", "tansiyon", "adrenal"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Turnike uzun tutulmadan alınmalıdır (potasyum yalancı yükselmesin).",
        convRef: "Na: 136–145 | K: 3.5–5.1 | Cl: 98–107 mEq/L", optRef: "Na: 138–142 | K: 4.0–4.5",
        purpose: "Sıvı-elektrolit dengesi, adrenal aks, tansiyon ve diüretik/ilaç takibi.",
        companions: ["lab_kreatinin"]
    },
    {
        id: "lab_coq10", code: "CoQ10", loinc: "14665-4", name: "Koenzim Q10 (Serum)", classicLabel: null, classicSection: null,
        aliases: ["coq10", "koenzim q10", "mitokondri", "statin", "longevity"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Plazma)", tube: "Yeşil Heparin (Işıktan Korunmuş)",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Statin kullananlarda ve mitokondriyal yorgunlukta istenir.",
        convRef: "0.4 – 1.7 mg/L", optRef: "> 1.0 mg/L",
        purpose: "Mitokondriyal ATP üretimi ve statin kaynaklı tükenme takibi.",
        companions: []
    },
    {
        id: "lab_vit_a_e_c", code: "Vit A/E/C", loinc: "2923-1", name: "Vitamin A, Vitamin E ve Vitamin C Düzeyleri", classicLabel: null, classicSection: null,
        aliases: ["vitamin a", "vitamin e", "vitamin c", "antioksidan", "mikrobesin"],
        category: "Vitamin, Mineral & Elektrolit", gender: "ALL", common: false, sample: "Kan (Plazma/Serum)", tube: "Işıktan Korunmuş",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Aç karnına ve ışıktan korunarak alınır.",
        convRef: "Lab referansına göre", optRef: "Optimal üst yarı",
        purpose: "Malabsorpsiyon, antioksidan kapasite ve ileri mikrobesin taraması.",
        companions: []
    },

    // =========================================================================
    // 8. GEBELIK, TARAMA TESTLERI & TORCH (1. & 5. BOLUM + BETA-hCG)
    // =========================================================================
    {
        id: "lab_ikili_test", code: "IKILI", loinc: "49551-5", name: "İkili Tarama Testi (PAPP-A + Serbest Beta-hCG)", classicLabel: "İKİLİ TEST", classicSection: 1,
        aliases: ["ikili test", "2li test", "papp-a", "ense kalinligi", "down", "gebelik tarama"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: "preg_screen",
        timingNote: "Gebeliğin 11–14. haftaları arasında USG (CRL & NT) ölçümüyle aynı gün verilmelidir.",
        convRef: "Risk oranı (Trizomi 21/18/13)", optRef: "Düşük risk",
        purpose: "1. trimester kromozomal anomali kombine tarama testi.",
        companions: []
    },
    {
        id: "lab_dortlu_test", code: "DORTLU", loinc: "49552-3", name: "Dörtlü Tarama Testi (AFP, hCG, uE3, İnhibin A)", classicLabel: "DÖRTLÜ TEST", classicSection: 1,
        aliases: ["dortlu test", "4lu test", "gebelik tarama", "trizomi", "ntd"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: "preg_screen",
        timingNote: "Gebeliğin 16–20. haftaları arasında USG ölçümleriyle birlikte verilir.",
        convRef: "Risk oranı (Trizomi 21/18 & NTD)", optRef: "Düşük risk",
        purpose: "2. trimester kromozomal anomali ve nöral tüp defekti taraması.",
        companions: []
    },
    {
        id: "lab_afp", code: "AFP", loinc: "1834-1", name: "AFP (Alfa-Fetoprotein)", classicLabel: "AFP", classicSection: 1,
        aliases: ["afp", "alfa fetoprotein", "noral tup", "gebelik tarama", "tumor"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Gebelikte 16–18. haftada NTD taraması; gebe olmayanlarda karaciğer/germ hücre belirteci.",
        convRef: "Gebe dışı: < 7.0 ng/mL | Gebelik: MoM", optRef: "< 5.0 ng/mL (gebe dışı)",
        purpose: "Gebelikte nöral tüp defekti taraması ve erişkinde hepatik/germ hücre belirteci.",
        companions: []
    },
    {
        id: "lab_beta_hcg", code: "β-hCG", loinc: "21198-7", name: "Beta-hCG (Kantitatif Gebelik Testi)", classicLabel: "BETA-hCG", classicSection: 4,
        aliases: ["beta hcg", "hcg", "gebelik testi", "hamilelik", "izotretinoin"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Günün herhangi bir saatinde verilebilir; yüksek biyotin yalancı düşüklük yapabilir.",
        convRef: "Gebe değil: < 5 mIU/mL", optRef: "Klinik duruma göre",
        purpose: "Erken gebelik tanısı, 48 saatlik katlanma takibi ve teratojen ilaç öncesi dışlama.",
        companions: []
    },
    {
        id: "lab_rubella_igg", code: "RUB-IgG", loinc: "8014-3", name: "Rubella IgG (Kızamıkçık Bağışıklık)", classicLabel: "RUBELLA IgG", classicSection: 5,
        aliases: ["rubella", "kizamikcik", "torch", "gebelik", "igg"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik öncesi veya ilk trimester taraması.",
        convRef: "> 10 IU/mL (Pozitif / Bağışık)", optRef: "Pozitif (Bağışık)",
        purpose: "Kızamıkçık bağışıklık durumunun tespiti.",
        companions: ["lab_rubella_igm"]
    },
    {
        id: "lab_rubella_igm", code: "RUB-IgM", loinc: "8015-0", name: "Rubella IgM (Akut Kızamıkçık)", classicLabel: "RUBELLA IgM", classicSection: 5,
        aliases: ["rubella", "kizamikcik", "torch", "gebelik", "igm"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik ilk trimester taraması.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Akut kızamıkçık enfeksiyonunun dışlanması.",
        companions: ["lab_rubella_igg"]
    },
    {
        id: "lab_toxo_igg", code: "TOXO-IgG", loinc: "8039-0", name: "Toxoplasma IgG", classicLabel: "TOXOPLASMA IgG", classicSection: 5,
        aliases: ["toxoplasma", "toksoplazma", "toxo", "torch", "gebelik", "kedi"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik taraması.",
        convRef: "Negatif / Pozitif (Bağışık)", optRef: "IgM negatifliği ile birlikte yorumlanır",
        purpose: "Geçirilmiş toksoplazma bağışıklığının belirlenmesi.",
        companions: ["lab_toxo_igm"]
    },
    {
        id: "lab_toxo_igm", code: "TOXO-IgM", loinc: "8040-8", name: "Toxoplasma IgM", classicLabel: "TOXOPLASMA IgM", classicSection: 5,
        aliases: ["toxoplasma", "toksoplazma", "toxo", "torch", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik taraması.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Akut toksoplazma enfeksiyonu taraması.",
        companions: ["lab_toxo_igg"]
    },
    {
        id: "lab_cmv_igg", code: "CMV-IgG", loinc: "7852-7", name: "CMV IgG (Sitomegalovirüs)", classicLabel: "CMV IgG", classicSection: 5,
        aliases: ["cmv", "sitomegalovirus", "torch", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik ve viral tarama.",
        convRef: "Negatif / Pozitif", optRef: "IgM negatifliği ile değerlendirilir",
        purpose: "Geçirilmiş CMV bağışıklık tespiti.",
        companions: ["lab_cmv_igm"]
    },
    {
        id: "lab_cmv_igm", code: "CMV-IgM", loinc: "7853-5", name: "CMV IgM (Akut Sitomegalovirüs)", classicLabel: "CMV IgM", classicSection: 5,
        aliases: ["cmv", "sitomegalovirus", "torch", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik ve viral tarama.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Akut CMV enfeksiyonu taraması.",
        companions: ["lab_cmv_igg"]
    },
    {
        id: "lab_kan_grubu", code: "ABO/Rh", loinc: "882-1", name: "Kan Grubu (ABO ve Rh)", classicLabel: "KAN GRUBU", classicSection: 5,
        aliases: ["kan grubu", "rh", "abo", "uyusmazlik", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Tam Kan)", tube: "Mor EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelik ve operasyon öncesi temel test.",
        convRef: "A / B / AB / 0 & Rh (+/-)", optRef: "Belgelendirme",
        purpose: "Rh uyuşmazlığı ve klinik kayıt tespiti.",
        companions: ["lab_indirekt_coombs"]
    },
    {
        id: "lab_indirekt_coombs", code: "IDC", loinc: "890-4", name: "İndirekt Coombs Testi", classicLabel: "İNDİREKT COOMBS", classicSection: 5,
        aliases: ["indirekt coombs", "coombs", "kan uyusmazligi", "rh", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "F", common: true, sample: "Kan (Serum/EDTA)", tube: "Sarı / Mor",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Anne Rh(-) ve baba Rh(+) olduğunda zorunludur.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Rh kan uyuşmazlığında eritrosit alloantikor taraması.",
        companions: ["lab_kan_grubu"]
    },
    {
        id: "lab_vdrl", code: "VDRL/RPR", loinc: "5292-8", name: "VDRL / RPR (Sifiliz Taraması)", classicLabel: "VDRL", classicSection: 5,
        aliases: ["vdrl", "rpr", "sifiliz", "frengi", "gebelik", "seroloji"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Rutin gebelik ve seroloji taraması.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Sifiliz taraması.",
        companions: []
    },
    {
        id: "lab_hbsag", code: "HBsAg", loinc: "5195-3", name: "HBsAg (Hepatit B Yüzey Antijeni)", classicLabel: "HBsAg", classicSection: 5,
        aliases: ["hbsag", "hepatit b", "seroloji", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Anti-HBs ile birlikte istenmelidir.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Hepatit B taşıyıcılık / aktif enfeksiyon taraması.",
        companions: ["lab_anti_hbs"]
    },
    {
        id: "lab_anti_hbs", code: "Anti-HBs", loinc: "5193-8", name: "Anti-HBs (Hepatit B Bağışıklık)", classicLabel: "ANTİ-HBs", classicSection: 5,
        aliases: ["anti hbs", "antihbs", "hepatit b asi", "bagisiklik", "seroloji"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "HBsAg ile birlikte istenir.",
        convRef: "> 10 mIU/mL (Bağışık)", optRef: "> 10 mIU/mL",
        purpose: "Hepatit B aşı veya geçirilmiş enfeksiyon bağışıklık kontrolü.",
        companions: ["lab_hbsag"]
    },
    {
        id: "lab_anti_hcv", code: "Anti-HCV", loinc: "16128-1", name: "Anti-HCV (Hepatit C)", classicLabel: "HCV", classicSection: 5,
        aliases: ["hcv", "anti hcv", "hepatit c", "seroloji", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Rutin seroloji ve gebelik taraması.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Hepatit C virüsü taraması.",
        companions: []
    },
    {
        id: "lab_anti_hiv", code: "Anti-HIV", loinc: "56888-1", name: "Anti-HIV (HIV 1/2 Ag+Ab Combo)", classicLabel: "HIV", classicSection: 5,
        aliases: ["hiv", "anti hiv", "elisa", "seroloji", "gebelik"],
        category: "Gebelik, Tarama & TORCH", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Rutin gebelik ve operasyon öncesi tarama.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "4. nesil HIV tarama testi.",
        companions: []
    },

    // =========================================================================
    // 9. IDRAR TESTLERI (2. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_tit", code: "TİT", loinc: "24356-8", name: "Tam İdrar Tetkiki (TİT)", classicLabel: "TİT", classicSection: 2,
        aliases: ["tit", "tam idrar", "idrar", "enfeksiyon", "lökosit", "proteinuri"],
        category: "İdrar Testleri", gender: "ALL", common: true, sample: "İdrar (Spot)", tube: "Steril İdrar Kabı",
        fasting: false, biotin: false, timingTag: "urine_midstream",
        timingNote: "Sabah ilk/orta akım idrarı temiz kaba verilmelidir.",
        convRef: "Lökosit/Nitrit/Protein/Glukoz: Negatif", optRef: "Berrak, mikroskopi temiz",
        purpose: "İdrar yolu enfeksiyonu, böbrek, ketonüri, proteinüri ve hematüri taraması.",
        companions: ["lab_idrar_kulturu"]
    },
    {
        id: "lab_idrar_kulturu", code: "İDR-KÜLT", loinc: "630-4", name: "İdrar Kültürü (+ Antibiyogram)", classicLabel: "İDRAR KÜLTÜRÜ", classicSection: 2,
        aliases: ["idrar kulturu", "kultur", "antibiyogram", "iye", "gebelik"],
        category: "İdrar Testleri", gender: "ALL", common: true, sample: "İdrar (Steril Orta Akım)", tube: "Steril Kültür Kabı",
        fasting: false, biotin: false, timingTag: "urine_midstream",
        timingNote: "Antibiyotik kullanmadan önce, bölge temizliği sonrası orta akım idrarı verilmelidir.",
        convRef: "Üreme yok (< 10.000 CFU/mL)", optRef: "Üreme yok",
        purpose: "Asemptomatik bakteriüri (gebelikte kritik) ve idrar yolu enfeksiyonunda etken tespiti.",
        companions: ["lab_tit"]
    },
    {
        id: "lab_idrar_prot_kreat", code: "UPCR", loinc: "2890-2", name: "Spot İdrarda Protein / Kreatinin Oranı", classicLabel: "İDRARDA PROTEİN / KREATİNİN", classicSection: 2,
        aliases: ["idrarda protein kreatinin", "upcr", "preeklampsi", "proteinuri", "bobrek"],
        category: "İdrar Testleri", gender: "ALL", common: true, sample: "İdrar (Spot)", tube: "İdrar Kabı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Sabah ikinci idrarı tercih edilir; ağır egzersiz sonrası verilmemelidir.",
        convRef: "< 0.3 mg/mg (< 300 mg/g)", optRef: "< 0.15 mg/mg",
        purpose: "Preeklampsi tanısı ve böbrek protein kaçağının hızlı kantitatif ölçümü.",
        companions: ["lab_kreatinin", "lab_urik_asit"]
    },
    {
        id: "lab_24h_idrar_prot", code: "24h-PROT", loinc: "2889-4", name: "24 Saatlik İdrarda Protein", classicLabel: "24 SAAT İDRARDA PROTEİN", classicSection: 2,
        aliases: ["24 saat idrar", "24 saatlik protein", "preeklampsi", "nefropati"],
        category: "İdrar Testleri", gender: "ALL", common: true, sample: "İdrar (24 Saat)", tube: "24 Saatlik Toplama Bidonu",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "İlk sabah idrarı atılır; takip eden 24 saatteki tüm idrar (ertesi sabah ilki dahil) toplanır.",
        convRef: "< 150 mg/24 saat (Gebelik < 300 mg)", optRef: "< 100 mg/24 saat",
        purpose: "Preeklampsi ve böbrek hastalıklarında kesin proteinüri ölçümü.",
        companions: ["lab_kreatinin"]
    },
    {
        id: "lab_idrar_iyot", code: "UIC", loinc: "2509-8", name: "Spot İdrarda İyot", classicLabel: "İDRARDA İYOT", classicSection: 2,
        aliases: ["idrarda iyot", "iyot", "tiroid", "gebelik iyot", "uic"],
        category: "İdrar Testleri", gender: "ALL", common: true, sample: "İdrar (Spot)", tube: "İdrar Kabı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Sabah ilk/ikinci idrar; iyotlu kontrast madde maruziyeti olmamalıdır.",
        convRef: "Erişkin: 100–199 | Gebe: 150–249 µg/L", optRef: "Erişkin: 150–200 | Gebe: 150–250 µg/L",
        purpose: "Tiroid hormon sentezi ve fetal beyin gelişimi için gerçek iyot yeterliliği ölçümü.",
        companions: ["lab_tsh", "lab_st4"]
    },
    {
        id: "lab_uacr", code: "UACR", loinc: "14959-1", name: "Spot İdrar Mikroalbumin / Kreatinin (UACR)", classicLabel: null, classicSection: null,
        aliases: ["mikroalbumin", "uacr", "diyabetik nefropati", "endotel", "longevity"],
        category: "İdrar Testleri", gender: "ALL", common: false, sample: "İdrar (Spot)", tube: "İdrar Kabı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Sabah ilk idrar örneği idealdir.",
        convRef: "< 30 mg/g", optRef: "< 10 mg/g",
        purpose: "Erken evre endotel hasarı, hipertansif/diyabetik böbrek tutulumu.",
        companions: ["lab_kreatinin", "lab_hba1c"]
    },

    // =========================================================================
    // 10. ANTIFOSFOLIPITLER & KOAGULASYON / TROMBOFILI (9. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_lupus_antikoag", code: "LA", loinc: "75512-4", name: "Lupus Antikoagülanı (LA)", classicLabel: "LUPUS ANTİKOAGÜLANT", classicSection: 9,
        aliases: ["lupus antikoagulan", "antifosfolipit", "aps", "tekrarlayan dusuk", "pihti", "trombofili"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Antikoagülan (kan sulandırıcı) kullanımı sonucu etkiler; hekim notuyla belirtilmelidir.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Antifosfolipit sendromu (APS), tekrarlayan gebelik kaybı ve açıklanamayan tromboz tanısı.",
        companions: ["lab_antikardiyolipin", "lab_antibeta2_gp"]
    },
    {
        id: "lab_antikardiyolipin", code: "ACA", loinc: "3181-5", name: "Antikardiyolipin Antikorları IgG / IgM", classicLabel: "ANTİ-KARDİYOLİPİN IgG / IgM", classicSection: 9,
        aliases: ["antikardiyolipin", "kardiyolipin", "antifosfolipit", "aps", "dusuk", "trombofili"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Pozitiflik halinde 12 hafta sonra tekrar doğrulanır.",
        convRef: "< 20 GPL / MPL (Negatif)", optRef: "Negatif",
        purpose: "Antifosfolipit sendromu ve obstetrik trombofili paneli.",
        companions: ["lab_lupus_antikoag", "lab_antibeta2_gp"]
    },
    {
        id: "lab_antibeta2_gp", code: "β2-GP1", loinc: "44448-9", name: "Anti-Beta2 Glikoprotein I IgG / IgM", classicLabel: "ANTİ-BETA2 GLİKOPROTEİN IgG / IgM", classicSection: 9,
        aliases: ["beta2 glikoprotein", "anti beta2", "antifosfolipit", "aps", "dusuk", "trombofili"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "APS tanı üçlüsünün (LA + ACA + β2-GP1) zorunlu parçasıdır.",
        convRef: "< 20 U/mL (Negatif)", optRef: "Negatif",
        purpose: "Antifosfolipit sendromu ve plasental tromboz riski değerlendirmesi.",
        companions: ["lab_lupus_antikoag", "lab_antikardiyolipin"]
    },
    {
        id: "lab_antitrombin3", code: "AT-III", loinc: "27811-9", name: "Antitrombin III Aktivitesi", classicLabel: "ANTİTROMBİN III", classicSection: 9,
        aliases: ["antitrombin", "antitrombin 3", "trombofili", "pihti", "koagulasyon"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Heparin kullanımı aktiviteyi düşürebilir.",
        convRef: "%80 – 120", optRef: "> %85",
        purpose: "Kalıtsal doğal antikoagülan eksikliği (yüksek tromboz riski) taraması.",
        companions: ["lab_protein_c", "lab_protein_s"]
    },
    {
        id: "lab_protein_c", code: "PROT-C", loinc: "27820-0", name: "Protein C (Serbest Antijen / Aktivite)", classicLabel: "PROTEİN C SERBEST ANTİJEN / AKTİVİTE", classicSection: 9,
        aliases: ["protein c", "trombofili", "pihti", "dusuk"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Varfarin kullanımında düşer; akut tromboz dışında bakılmalıdır.",
        convRef: "%70 – 140", optRef: "> %80",
        purpose: "Kalıtsal trombofili ve tekrarlayan düşük etyolojisi.",
        companions: ["lab_protein_s", "lab_antitrombin3"]
    },
    {
        id: "lab_protein_s", code: "PROT-S", loinc: "27822-6", name: "Protein S (Serbest Antijen / Aktivite)", classicLabel: "PROTEİN S SERBEST ANTİJEN / AKTİVİTE", classicSection: 9,
        aliases: ["protein s", "trombofili", "pihti", "dusuk"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelikte ve oral östrojen kullanımında fizyolojik olarak düşebilir.",
        convRef: "K: %55–125 | E: %70–140", optRef: "> %65",
        purpose: "Kalıtsal trombofili ve pıhtılaşma yatkınlığı taraması.",
        companions: ["lab_protein_c", "lab_antitrombin3"]
    },
    {
        id: "lab_pt_inr", code: "PT/INR", loinc: "6301-6", name: "PT / INR & aPTT (Temel Pıhtılaşma)", classicLabel: null, classicSection: null,
        aliases: ["pt", "inr", "aptt", "pihtilasma", "koagulasyon", "operasyon"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: true, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Operasyon öncesi ve kanama/pıhtılaşma değerlendirmesi.",
        convRef: "INR: 0.8–1.2 | aPTT: 25–36 sn", optRef: "Normal",
        purpose: "Ekstrinsik ve intrinsik pıhtılaşma yollarının temel taraması.",
        companions: ["lab_fibrinojen"]
    },
    {
        id: "lab_fibrinojen", code: "FIB", loinc: "3255-7", name: "Fibrinojen (Clauss)", classicLabel: null, classicSection: null,
        aliases: ["fibrinojen", "pihti", "enflamasyon", "longevity"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: false, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Sabah aç karnına alınır.",
        convRef: "200 – 400 mg/dL", optRef: "200 – 300 mg/dL",
        purpose: "Hem pıhtılaşma faktörü hem de kardiyovasküler/enflamatuar risk belirteci.",
        companions: ["lab_hs_crp", "lab_d_dimer"]
    },
    {
        id: "lab_d_dimer", code: "D-DIMER", loinc: "48065-7", name: "D-Dimer (Kantitatif)", classicLabel: null, classicSection: null,
        aliases: ["d-dimer", "ddimer", "emboli", "pihti", "tromboz"],
        category: "Antifosfolipit & Koagülasyon", gender: "ALL", common: false, sample: "Kan (Plazma)", tube: "Mavi Sitratlı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelikte trimesterlere göre fizyolojik olarak yükselir.",
        convRef: "< 500 ng/mL FEU", optRef: "< 250 ng/mL",
        purpose: "Aktif fibrin yıkımı ve venöz tromboemboli dışlama testi.",
        companions: ["lab_fibrinojen"]
    },

    // =========================================================================
    // 11. TUMOR BELIRTECLERI (8. BOLUM + ILAVE)
    // =========================================================================
    {
        id: "lab_cea", code: "CEA", loinc: "2039-6", name: "CEA (Karsinoembriyonik Antijen)", classicLabel: "CEA", classicSection: 8,
        aliases: ["cea", "tumor", "kanser", "kolon", "tarama"],
        category: "Tümör Belirteçleri", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Sigara içenlerde hafif yüksek olabilir.",
        convRef: "Sigara içmeyen: < 3.0 | İçen: < 5.0 ng/mL", optRef: "< 2.5 ng/mL",
        purpose: "Gastrointestinal ve jinekolojik tümör belirteç değerlendirmesi.",
        companions: ["lab_ca125", "lab_ca199"]
    },
    {
        id: "lab_ca125", code: "CA 125", loinc: "10334-1", name: "CA 125", classicLabel: "CA 125", classicSection: 8,
        aliases: ["ca 125", "ca125", "over kisti", "endometriozis", "cikolata kisti", "tumor"],
        category: "Tümör Belirteçleri", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Adet döneminde ve endometrioziste fizyolojik yükselebilir; adet dışı günler tercih edilir.",
        convRef: "< 35 U/mL", optRef: "< 20 U/mL",
        purpose: "Over kistleri, endometriozis ve jinekolojik kitle değerlendirmesi.",
        companions: ["lab_he4", "lab_ca199"]
    },
    {
        id: "lab_ca199", code: "CA 19-9", loinc: "24108-3", name: "CA 19-9", classicLabel: "CA 19-9", classicSection: 8,
        aliases: ["ca 19-9", "ca199", "ca 19 9", "pankreas", "safra", "kist", "tumor"],
        category: "Tümör Belirteçleri", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Günün herhangi bir saatinde verilebilir.",
        convRef: "< 37 U/mL", optRef: "< 25 U/mL",
        purpose: "Pankreatobiliyer ve müsinöz over kisti / endometrioma değerlendirmesi.",
        companions: ["lab_ca125", "lab_cea"]
    },
    {
        id: "lab_ca153", code: "CA 15-3", loinc: "6875-9", name: "CA 15-3", classicLabel: "CA 15-3", classicSection: 8,
        aliases: ["ca 15-3", "ca153", "ca 15 3", "meme", "tumor"],
        category: "Tümör Belirteçleri", gender: "F", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Meme izlemi ve klinik takip.",
        convRef: "< 25 – 30 U/mL", optRef: "< 20 U/mL",
        purpose: "Meme dokusu tümör belirteci takibi.",
        companions: ["lab_cea"]
    },
    {
        id: "lab_he4", code: "HE4", loinc: "55180-4", name: "HE4 (+ ROMA Skoru)", classicLabel: null, classicSection: null,
        aliases: ["he4", "roma", "over kisti", "endometriozis", "ca125"],
        category: "Tümör Belirteçleri", gender: "F", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Endometrioziste CA 125 yükselirken HE4 normal kalır — ayırıcı tanıda çok değerlidir.",
        convRef: "Premenopoz < 70 | Postmenopoz < 140 pmol/L", optRef: "Düşük ROMA riski",
        purpose: "Adneksiyal kitlelerde benign endometrioma ile malignite ayrımı.",
        companions: ["lab_ca125"]
    },
    {
        id: "lab_psa", code: "PSA", loinc: "2857-1", name: "Total PSA & Serbest PSA", classicLabel: null, classicSection: null,
        aliases: ["psa", "prostat", "erkek", "serbest psa", "trt"],
        category: "Tümör Belirteçleri", gender: "M", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: true, timingTag: null,
        timingNote: "Son 48 saatte bisiklet, ejakülasyon veya ürolojik muayene yapılmamış olmalıdır.",
        convRef: "< 4.0 ng/mL (Serbest/Total > %25)", optRef: "< 1.5 ng/mL",
        purpose: "Erkek prostat taraması ve TRT öncesi/sırası güvenlik kontrolü.",
        companions: ["lab_total_testo"]
    },

    // =========================================================================
    // 12. ENFLAMASYON & OTOIMMUNITE (4. BOLUM CRP + ILAVE)
    // =========================================================================
    {
        id: "lab_crp", code: "CRP", loinc: "1988-5", name: "CRP (C-Reaktif Protein)", classicLabel: "CRP", classicSection: 4,
        aliases: ["crp", "iltihap", "enfeksiyon", "enflamasyon", "yangı"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Akut enfeksiyon ve sistemik inflamasyon göstergesi.",
        convRef: "0.0 – 5.0 mg/L", optRef: "< 1.0 mg/L",
        purpose: "Akut bakteriyel enfeksiyon, doku hasarı ve ferritin çapraz doğrulaması.",
        companions: ["lab_hemogram", "lab_sedim"]
    },
    {
        id: "lab_hs_crp", code: "hs-CRP", loinc: "30522-7", name: "hs-CRP (Yüksek Duyarlılıklı CRP)", classicLabel: null, classicSection: null,
        aliases: ["hs-crp", "hscrp", "sessiz enflamasyon", "kalp", "longevity", "damar"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Akut gribal enfeksiyon yokken verilmelidir (enfeksiyon varsa 2 hafta ertelenir).",
        convRef: "0.0 – 3.0 mg/L", optRef: "< 0.5 mg/L (İdeal < 0.3)",
        purpose: "Sessiz vasküler inflamasyon, kardiyovasküler risk, insülin direnci ve longevity takibi.",
        companions: ["lab_apob", "lab_ferritin"]
    },
    {
        id: "lab_sedim", code: "ESR", loinc: "4537-7", name: "Sedimantasyon (ESH / ESR)", classicLabel: null, classicSection: null,
        aliases: ["sedimantasyon", "sedim", "esr", "esh", "romatoloji", "yangı"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: true, sample: "Kan (Tam Kan)", tube: "Siyah/Mor Sitrat-EDTA",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Anemide yapay olarak yüksek çıkabilir.",
        convRef: "K: < 20 | E: < 15 mm/saat", optRef: "< 10 mm/saat",
        purpose: "Kronik inflamasyon, otoimmün ve romatolojik tarama.",
        companions: ["lab_crp"]
    },
    {
        id: "lab_ana", code: "ANA", loinc: "8061-4", name: "ANA (Antinükleer Antikor - IFA)", classicLabel: null, classicSection: null,
        aliases: ["ana", "antinukleer", "lupus", "sle", "otoimmun", "romatoloji"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "IFA yöntemiyle titre ve patern bildirilmelidir.",
        convRef: "Negatif (< 1:80)", optRef: "Negatif",
        purpose: "Sistemik otoimmün bağ dokusu hastalıkları (SLE, Sjögren, Skleroderma) taraması.",
        companions: ["lab_anti_dsdna", "lab_ena"]
    },
    {
        id: "lab_anti_dsdna", code: "dsDNA", loinc: "5130-0", name: "Anti-dsDNA", classicLabel: null, classicSection: null,
        aliases: ["anti dsdna", "dsdna", "lupus", "otoimmun"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "ANA pozitif hastalarda istenir.",
        convRef: "< 20 IU/mL", optRef: "Negatif",
        purpose: "SLE spesifik otoantikor ve aktivite takibi.",
        companions: ["lab_ana", "lab_c3_c4"]
    },
    {
        id: "lab_ena", code: "ENA", loinc: "14722-3", name: "ENA Profili (SS-A/Ro, SS-B/La, Sm, RNP, Scl-70, Jo-1)", classicLabel: null, classicSection: null,
        aliases: ["ena", "ro", "la", "sjogren", "lupus", "otoimmun"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Gebelikte SS-A/Ro ve SS-B/La fetal kalp bloğu taraması için kritiktir.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Alt nükleer otoantikorların tanımlanması.",
        companions: ["lab_ana"]
    },
    {
        id: "lab_rf_ccp", code: "RF/CCP", loinc: "11572-5", name: "Romatoid Faktör (RF) & Anti-CCP", classicLabel: null, classicSection: null,
        aliases: ["rf", "romatoid faktor", "anti ccp", "eklem agrisi", "romatoid artrit"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Sabah eklem tutukluğu ve artraljide istenir.",
        convRef: "RF < 14 IU/mL | Anti-CCP < 17 U/mL", optRef: "Negatif",
        purpose: "Romatoid artrit erken ve spesifik tanısı.",
        companions: ["lab_crp", "lab_sedim"]
    },
    {
        id: "lab_c3_c4", code: "C3/C4", loinc: "4485-9", name: "Kompleman C3 ve C4", classicLabel: null, classicSection: null,
        aliases: ["c3", "c4", "kompleman", "lupus", "otoimmun"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Otoimmün alevlenmelerde tüketilerek düşer.",
        convRef: "C3: 90–180 | C4: 10–40 mg/dL", optRef: "Normal",
        purpose: "İmmün kompleks tüketimi ve lupus aktivitesi.",
        companions: ["lab_ana"]
    },
    {
        id: "lab_colyak", code: "ÇÖLYAK", loinc: "31017-7", name: "Çölyak Paneli (Anti-tTG IgA/IgG, Total IgA, EMA)", classicLabel: null, classicSection: null,
        aliases: ["colyak", "gluten", "anti ttg", "doku transglutaminaz", "bagirsak", "demir eksikligi"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Doğru sonuç için testten önce hasta gluten tüketiyor olmalıdır (glutensiz diyette yalancı negatif çıkar).",
        convRef: "Negatif (Total IgA normal olmalı)", optRef: "Negatif",
        purpose: "Çölyak hastalığı, dirençli demir/B12 eksikliği ve şişkinlik araştırması.",
        companions: []
    },
    {
        id: "lab_total_ige", code: "IgE", loinc: "19113-0", name: "Total IgE (Alerji / Histamin)", classicLabel: null, classicSection: null,
        aliases: ["ige", "total ige", "alerji", "histamin", "eozinofil"],
        category: "Enflamasyon & Otoimmünite", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Eozinofil yüksekliğinde veya atopide istenir.",
        convRef: "< 100 IU/mL", optRef: "< 50 IU/mL",
        purpose: "Atopik yatkınlık, alerji ve paraziter yanıt taraması.",
        companions: ["lab_hemogram"]
    },

    // =========================================================================
    // 13. ADRENAL, ERKEK & ILERI FONKSIYONEL TESTLER
    // =========================================================================
    {
        id: "lab_kortizol", code: "CORT", loinc: "2143-6", name: "Sabah Açlık Kortizolü (08:00)", classicLabel: null, classicSection: null,
        aliases: ["kortizol", "cortisol", "stres", "adrenal", "cushing", "yorgunluk"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: true, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: true, timingTag: "morning_08",
        timingNote: "Mutlaka sabah 08:00–09:00 arasında aç ve dinlenmiş olarak verilmelidir.",
        convRef: "6.0 – 22.0 µg/dL (Sabah)", optRef: "12.0 – 18.0 µg/dL",
        purpose: "HPA aksı, kronik stres yükü, adrenal yetmezlik veya hiperkortizolizm taraması.",
        companions: ["lab_dheas", "lab_acth"]
    },
    {
        id: "lab_acth", code: "ACTH", loinc: "2141-0", name: "ACTH (Sabah 08:00 - Soğuk Zincir)", classicLabel: null, classicSection: null,
        aliases: ["acth", "hipofiz", "adrenal", "kortizol"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Kan (Plazma)", tube: "Mor EDTA (Buzlu)",
        fasting: true, biotin: true, timingTag: "morning_08",
        timingNote: "Sabah 08:00'de soğuk tüpe alınmalı ve hızla santrifüj edilmelidir.",
        convRef: "7.2 – 63.3 pg/mL", optRef: "15.0 – 35.0 pg/mL",
        purpose: "Kortizol anomalisinin hipofiz vs. adrenal ayrımı.",
        companions: ["lab_kortizol"]
    },
    {
        id: "lab_igf1", code: "IGF-1", loinc: "2484-4", name: "IGF-1 (Somatomedin-C)", classicLabel: null, classicSection: null,
        aliases: ["igf1", "igf-1", "buyume hormonu", "gh", "longevity", "anabolik"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Yaşa ve cinsiyete göre değerlendirilir.",
        convRef: "Yaşa göre değişken", optRef: "Longevity: 110 – 175 ng/mL",
        purpose: "Büyüme hormonu aksı, anabolik rezerv ve longevity dengesi.",
        companions: []
    },
    {
        id: "lab_ck", code: "CK", loinc: "2157-6", name: "Kreatin Kinaz (CK / CPK)", classicLabel: null, classicSection: null,
        aliases: ["ck", "cpk", "kreatin kinaz", "statin", "kas agrisi", "sporcu"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Kan (Serum)", tube: "Sarı Jelli",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Son 48 saatte ağır direnç antrenmanı yapılmamış olmalıdır.",
        convRef: "K: < 170 | E: < 190 U/L", optRef: "Normal aralık",
        purpose: "Statin miyopatisi ve kas yıkımı kontrolü.",
        companions: ["lab_ast"]
    },
    {
        id: "lab_kalprotektin", code: "F-CALP", loinc: "38445-3", name: "Dışkıda Kalprotektin", classicLabel: null, classicSection: null,
        aliases: ["kalprotektin", "diski", "bagirsak", "ibh", "inflamasyon", "ibs"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: true, sample: "Dışkı (Gaita)", tube: "Gaita Kabı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "NSAIİ (ağrı kesici) ve PPI kullanımı hafif yükseltebilir.",
        convRef: "< 50 µg/g", optRef: "< 20 µg/g",
        purpose: "Bağırsak mukozal inflamasyonu (İBH vs. İBS ayrımı).",
        companions: ["lab_zonulin"]
    },
    {
        id: "lab_zonulin", code: "ZON", loinc: "94265-6", name: "Dışkıda Zonulin (Bağırsak Geçirgenliği)", classicLabel: null, classicSection: null,
        aliases: ["zonulin", "gecirgen bagirsak", "leaky gut", "diski", "bagirsak"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Dışkı (Gaita)", tube: "Gaita Kabı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Bağırsak epitel sıkı bağlantı (tight junction) bariyeri göstergesi.",
        convRef: "< 60 ng/mL", optRef: "< 30 ng/mL",
        purpose: "Artmış bağırsak geçirgenliği ve otoimmün tetikleyici araştırması.",
        companions: ["lab_kalprotektin"]
    },
    {
        id: "lab_hpylori_diski", code: "HP-Ag", loinc: "17780-8", name: "Dışkıda Helicobacter pylori Antijeni", classicLabel: null, classicSection: null,
        aliases: ["helicobacter", "h pylori", "mide", "gastrit", "reflu", "diski"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Dışkı (Gaita)", tube: "Gaita Kabı",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Mide koruyucu (PPI) en az 2 hafta, antibiyotik 4 hafta önce kesilmiş olmalıdır.",
        convRef: "Negatif", optRef: "Negatif",
        purpose: "Aktif H. pylori mide enfeksiyonu non-invaziv tanısı.",
        companions: []
    },
    {
        id: "lab_sibo_nefes", code: "SIBO/IMO", loinc: "92235-1", name: "Laktuloz SIBO & IMO Nefes Testi (H2 & CH4)", classicLabel: null, classicSection: null,
        aliases: ["sibo", "imo", "nefes testi", "metan", "hidrojen", "siskinlik", "bagirsak"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Nefes (150 dk)", tube: "Nefes Kiti",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Test öncesi 24 saat özel hazırlık diyeti + 12 saat açlık gerektirir.",
        convRef: "H2 artışı <20 ppm (90 dk) | CH4 <10 ppm", optRef: "Negatif",
        purpose: "İnce bağırsakta bakteriyel/metanojen aşırı çoğalma (şişkinlik, kabızlık/ishal) tanısı.",
        companions: ["lab_kalprotektin"]
    },
    {
        id: "lab_dutch_plus", code: "DUTCH+", loinc: "LP-DUTCH", name: "DUTCH Plus (İdrar & Tükürük Hormon/Adrenal Metabolitleri)", classicLabel: null, classicSection: null,
        aliases: ["dutch", "dutch plus", "ostrojen metaboliti", "2-oh", "4-oh", "16-oh", "car", "kortizol egrisi"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Kurutulmuş İdrar + Tükürük", tube: "DUTCH Kiti",
        fasting: false, biotin: false, timingTag: "cycle_d21",
        timingNote: "Adet görenlerde luteal fazda (19–22. gün); menopoz/erkekte herhangi bir gün.",
        convRef: "Precision Analytical referansları", optRef: "Optimal Faz 1/Faz 2 metilasyon & CAR",
        purpose: "Östrojen detoks yolakları (2-OH/4-OH/16-OH), COMT metilasyonu, CAR kortizol uyanış yanıtı.",
        companions: []
    },
    {
        id: "lab_mikrobiyom", code: "GUT-SEQ", loinc: "LP-GUT", name: "Kapsamlı Mikrobiyom & Sindirim Analizi (GutID / Biovis)", classicLabel: null, classicSection: null,
        aliases: ["mikrobiyom", "gutid", "biovis", "synevo", "flora", "bagirsak", "diski"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Dışkı (Gaita)", tube: "Mikrobiyom Kiti",
        fasting: false, biotin: false, timingTag: null,
        timingNote: "Son 4 haftada antibiyotik kullanılmamış olması önerilir.",
        convRef: "Çeşitlilik, SCFA, Patojenler, sIgA", optRef: "Yüksek alfa-çeşitlilik & bütirat",
        purpose: "Bağırsak ekosistemi, bütirat üreticileri, patojenler ve sindirim belirteçleri.",
        companions: []
    },
    {
        id: "lab_agir_metal", code: "H-METAL", loinc: "29575-8", name: "Ağır Metal Paneli (Cıva, Kurşun, Arsenik, Kadmiyum)", classicLabel: null, classicSection: null,
        aliases: ["agir metal", "civa", "kursun", "arsenik", "kadmiyum", "detoks", "toksin"],
        category: "Adrenal, Erkek & İleri Testler", gender: "ALL", common: false, sample: "Kan (Tam Kan)", tube: "Lacivert Eser Element",
        fasting: true, biotin: false, timingTag: null,
        timingNote: "Testten 3 gün önce yoğun deniz ürünü tüketilmemelidir (arsenik/cıva etkileşimi).",
        convRef: "Toksik eşik altı", optRef: "Minimum saptama düzeyi",
        purpose: "Çevresel ve mesleki toksik metal maruziyeti taraması.",
        companions: []
    }
];

// =========================================================================
// HAZIR KLINIK PAKETLER ("GENEL BAKTIKLARIMIZ")
// =========================================================================
window.LAB_DEFAULT_PACKAGES = [
    {
        id: "pkg_genel_checkup",
        name: "Genel Fonksiyonel Check-Up",
        icon: "⭐",
        badge: "En Sık",
        desc: "İlk başvuru temel biyokimya, hemogram, demir, tiroid, lipid, insülin, vitamin & idrar.",
        testIds: [
            "lab_hemogram", "lab_aclik_glukoz", "lab_aclik_insulin", "lab_hba1c",
            "lab_alt", "lab_ast", "lab_ggt", "lab_alp", "lab_bun", "lab_kreatinin", "lab_urik_asit",
            "lab_total_kol", "lab_hdl", "lab_ldl", "lab_trigliserit",
            "lab_tsh", "lab_st4", "lab_st3",
            "lab_ferritin", "lab_demir", "lab_tdbk", "lab_b12", "lab_folat", "lab_vit_d", "lab_mg",
            "lab_homosistein", "lab_crp", "lab_tit"
        ]
    },
    {
        id: "pkg_kadin_hormon",
        name: "Kadın Hormon & Over Rezervi (Adet 2–4. Gün)",
        icon: "🌸",
        badge: "Kadın",
        desc: "AMH, FSH, LH, E2, Prolaktin, Androjenler ve Tam Tiroid temel fertilite/hormon paneli.",
        testIds: [
            "lab_amh", "lab_fsh", "lab_lh", "lab_e2", "lab_prolaktin",
            "lab_shbg", "lab_total_testo", "lab_serbest_testo", "lab_dheas",
            "lab_tsh", "lab_st3", "lab_st4", "lab_anti_tpo", "lab_anti_tg"
        ]
    },
    {
        id: "pkg_pcos",
        name: "PCOS & Hiperandrojenizm Paneli",
        icon: "🌺",
        badge: "PCOS",
        desc: "Over + adrenal androjenler (17-OHP, Androstenedion), insülin direnci ve lipid.",
        testIds: [
            "lab_amh", "lab_fsh", "lab_lh", "lab_e2", "lab_prolaktin",
            "lab_shbg", "lab_total_testo", "lab_serbest_testo", "lab_dheas",
            "lab_17oh_prog", "lab_androstenedion",
            "lab_aclik_glukoz", "lab_aclik_insulin", "lab_hba1c",
            "lab_total_kol", "lab_hdl", "lab_ldl", "lab_trigliserit", "lab_tsh", "lab_st4"
        ]
    },
    {
        id: "pkg_menopoz_hrt",
        name: "Perimenopoz / Menopoz & HRT İzlem",
        icon: "✨",
        badge: "HRT",
        desc: "Hormon profili, tiroid, kemik/D3, karaciğer, ApoB/lipid ve metilasyon güvenliği.",
        testIds: [
            "lab_fsh", "lab_lh", "lab_e2", "lab_progesteron",
            "lab_total_testo", "lab_serbest_testo", "lab_shbg", "lab_dheas",
            "lab_tsh", "lab_st3", "lab_st4",
            "lab_hemogram", "lab_ferritin", "lab_b12", "lab_folat", "lab_vit_d", "lab_homosistein", "lab_kalsiyum",
            "lab_alt", "lab_ast", "lab_ggt", "lab_total_kol", "lab_hdl", "lab_ldl", "lab_trigliserit", "lab_apob"
        ]
    },
    {
        id: "pkg_gebelik_ilk",
        name: "Gebelik İlk Başvuru & TORCH Paneli",
        icon: "🤰",
        badge: "Gebelik",
        desc: "Tam TORCH/Seroloji, Kan Grubu, Hemogram, Demir, Tiroid, Glukoz, D3, İyot ve TİT/Kültür.",
        testIds: [
            "lab_hemogram", "lab_kan_grubu", "lab_indirekt_coombs",
            "lab_rubella_igg", "lab_rubella_igm", "lab_toxo_igg", "lab_toxo_igm", "lab_cmv_igg", "lab_cmv_igm",
            "lab_hbsag", "lab_anti_hbs", "lab_anti_hcv", "lab_anti_hiv", "lab_vdrl",
            "lab_tsh", "lab_st4", "lab_anti_tpo",
            "lab_aclik_glukoz", "lab_hba1c", "lab_ferritin", "lab_b12", "lab_folat", "lab_vit_d",
            "lab_alt", "lab_ast", "lab_kreatinin", "lab_tit", "lab_idrar_kulturu", "lab_idrar_iyot"
        ]
    },
    {
        id: "pkg_tam_tiroid",
        name: "Tam Tiroid & Hashimoto Paneli",
        icon: "🦋",
        badge: "Tiroid",
        desc: "TSH, sT4, sT3, rT3, antikorlar + tiroid dönüşüm kofaktörleri (Ferritin, Se, Zn, D3, İyot).",
        testIds: [
            "lab_tsh", "lab_st4", "lab_st3", "lab_rt3", "lab_anti_tpo", "lab_anti_tg",
            "lab_ferritin", "lab_vit_d", "lab_b12", "lab_folat", "lab_selenyum", "lab_cinko", "lab_idrar_iyot", "lab_hs_crp"
        ]
    },
    {
        id: "pkg_longevity",
        name: "Kapsamlı Longevity & Kardiyometabolik",
        icon: "⏳",
        badge: "Longevity",
        desc: "ApoB, Lp(a), ApoA1, hs-CRP, Homosistein, Sistatin C, RBC-Mg, Omega-3, DHEA-S, IGF-1.",
        testIds: [
            "lab_hemogram", "lab_aclik_glukoz", "lab_aclik_insulin", "lab_hba1c",
            "lab_total_kol", "lab_hdl", "lab_ldl", "lab_trigliserit", "lab_apob", "lab_apoa1", "lab_lpa",
            "lab_hs_crp", "lab_homosistein", "lab_fibrinojen",
            "lab_alt", "lab_ast", "lab_ggt", "lab_albumin", "lab_kreatinin", "lab_sistatin_c", "lab_urik_asit",
            "lab_tsh", "lab_st4", "lab_st3", "lab_ferritin", "lab_vit_d", "lab_b12", "lab_folat",
            "lab_rbc_mg", "lab_cinko", "lab_selenyum", "lab_omega3_index", "lab_dheas", "lab_igf1", "lab_uacr"
        ]
    },
    {
        id: "pkg_trombofili",
        name: "Antifosfolipit & Trombofili Paneli",
        icon: "🩹",
        badge: "Pıhtılaşma",
        desc: "Tekrarlayan gebelik kaybı ve pıhtılaşma yatkınlığı için 9. Bölüm tam panel + Homosistein.",
        testIds: [
            "lab_lupus_antikoag", "lab_antikardiyolipin", "lab_antibeta2_gp",
            "lab_antitrombin3", "lab_protein_c", "lab_protein_s",
            "lab_homosistein", "lab_pt_inr", "lab_fibrinojen", "lab_d_dimer"
        ]
    },
    {
        id: "pkg_sac_anemi",
        name: "Anemi, Saç Dökülmesi & Mikronütrient",
        icon: "🧬",
        badge: "Saç/Demir",
        desc: "Demir profili, B12/Folat/D3, Çinko/Bakır/Selenyum, Tiroid ve Androjen taraması.",
        testIds: [
            "lab_hemogram", "lab_ferritin", "lab_demir", "lab_tdbk", "lab_tsat",
            "lab_b12", "lab_folat", "lab_vit_d", "lab_cinko", "lab_bakir", "lab_selenyum", "lab_mg",
            "lab_tsh", "lab_st3", "lab_st4", "lab_anti_tpo",
            "lab_total_testo", "lab_serbest_testo", "lab_shbg", "lab_dheas", "lab_dht"
        ]
    },
    {
        id: "pkg_erkek_androloji",
        name: "Erkek Hormon, Androloji & Performans",
        icon: "⚡",
        badge: "Erkek",
        desc: "Total/Serbest Testosteron, SHBG, E2, LH, FSH, DHT, Kortizol, PSA ve Kardiyometabolik.",
        testIds: [
            "lab_total_testo", "lab_serbest_testo", "lab_shbg", "lab_lh", "lab_fsh", "lab_e2",
            "lab_prolaktin", "lab_dheas", "lab_dht", "lab_kortizol", "lab_psa",
            "lab_hemogram", "lab_aclik_glukoz", "lab_aclik_insulin", "lab_hba1c",
            "lab_total_kol", "lab_hdl", "lab_ldl", "lab_trigliserit", "lab_apob", "lab_tsh", "lab_vit_d"
        ]
    },
    {
        id: "pkg_tumor_tarama",
        name: "Jinekolojik & Genel Tümör Belirteçleri",
        icon: "🔬",
        badge: "8. Bölüm",
        desc: "CA 125, HE4, CA 19-9, CA 15-3, CEA ve AFP tarama/izlem seti.",
        testIds: ["lab_ca125", "lab_he4", "lab_ca199", "lab_ca153", "lab_cea", "lab_afp"]
    }
];

// =========================================================================
// AKILLI CAPRAZ ESLENIK ONERI KURALLARI (Smart Companion Suggestions)
// =========================================================================
window.LAB_COMPANION_RULES = [
    {
        id: "rule_testo_shbg",
        triggerAny: ["lab_total_testo"],
        suggestIds: ["lab_serbest_testo", "lab_shbg"],
        message: "Total Testosteron seçtiniz: Biyolojik aktif androjen hesabı (FAI) için Serbest Testosteron ve SHBG eklemeniz önerilir."
    },
    {
        id: "rule_ferritin_crp",
        triggerAny: ["lab_ferritin"],
        suggestIds: ["lab_crp", "lab_demir", "lab_tdbk"],
        message: "Ferritin seçtiniz: Yalancı inflamasyon yüksekliğini elemek için CRP ve Demir/TDBK eklemeniz önerilir."
    },
    {
        id: "rule_tsh_full",
        triggerAny: ["lab_tsh"],
        suggestIds: ["lab_st4", "lab_st3", "lab_anti_tpo", "lab_anti_tg"],
        message: "TSH seçtiniz: Periferik dönüşüm ve Hashimoto taraması için FT4, FT3, Anti-TPO ve Anti-TG eklemek ister misiniz?"
    },
    {
        id: "rule_b12_hcy",
        triggerAny: ["lab_b12"],
        suggestIds: ["lab_folat", "lab_homosistein"],
        message: "Vitamin B12 seçtiniz: Hücresel metilasyon doğrulaması için Folik Asit ve Homosistein eklemeniz önerilir."
    },
    {
        id: "rule_glukoz_homa",
        triggerAny: ["lab_aclik_glukoz"],
        suggestIds: ["lab_aclik_insulin", "lab_hba1c"],
        message: "Açlık Glukozu seçtiniz: HOMA-IR insülin direnci hesabı için Açlık İnsülini ve HbA1c önerilir."
    },
    {
        id: "rule_fsh_lh_e2",
        triggerAny: ["lab_fsh", "lab_lh"],
        suggestIds: ["lab_e2", "lab_amh"],
        message: "FSH/LH seçtiniz: Yalancı baskılanmayı yakalamak ve over rezervini görmek için E2 ve AMH eklemeniz önerilir."
    },
    {
        id: "rule_ca_albumin",
        triggerAny: ["lab_kalsiyum"],
        suggestIds: ["lab_albumin", "lab_vit_d"],
        message: "Kalsiyum seçtiniz: Düzeltilmiş kalsiyum hesabı için Albumin ve 25-OH Vitamin D3 önerilir."
    },
    {
        id: "rule_aps_triad",
        triggerAny: ["lab_lupus_antikoag", "lab_antikardiyolipin"],
        suggestIds: ["lab_lupus_antikoag", "lab_antikardiyolipin", "lab_antibeta2_gp"],
        message: "Antifosfolipit testi seçtiniz: APS tanı üçlüsünü tamamlamak için Lupus Antikoagülanı, Antikardiyolipin ve Anti-Beta2 Glikoprotein birlikte önerilir."
    }
];

// =========================================================================
// OTOMATIK PREANALITIK HASTA HAZIRLIK TALIMATLARI
// =========================================================================
window.LAB_PREP_RULES = [
    {
        key: "fasting",
        icon: "🍽️",
        title: "Açlık Kuralı (10–12 Saat)",
        text: "Kan alımından önce 10–12 saat gece açlığı gereklidir. Bu sürede yalnızca sade su içebilirsiniz; çay, kahve ve şekersiz dahi olsa başka içecek tüketmeyiniz.",
        match: (tests) => tests.some(t => t.fasting)
    },
    {
        key: "biotin",
        icon: "💊",
        title: "Biyotin (B7 Vitamini) Kesimi (48–72 Saat)",
        text: "Tiroid, hormon ve ferritin testlerinde laboratuvar sapması olmaması için kan vermeden en az 48–72 saat önce biyotin içeren multivitamin ve saç/tırnak takviyelerini kesiniz.",
        match: (tests) => tests.some(t => t.biotin)
    },
    {
        key: "thyroid_med",
        icon: "🦋",
        title: "Tiroid İlacı Zamanlaması",
        text: "Levotiroksin (Euthyrox, Levotiron vb.) kullanıyorsanız sabah kanınızı ilacınızı içmeden veriniz; ilacınızı kan alımından hemen sonra alabilirsiniz.",
        match: (tests) => tests.some(t => t.timingTag === "thyroid_med")
    },
    {
        key: "cycle_d2_4",
        icon: "🌸",
        title: "Adet Döngüsü (2–4. Gün)",
        text: "Adet gören danışanlarımızda FSH, LH, E2, 17-OHP ve Androstenedion testleri adet kanamasının 2., 3. veya 4. günü sabah verilmelidir.",
        match: (tests) => tests.some(t => t.timingTag === "cycle_d2_4")
    },
    {
        key: "cycle_d21",
        icon: "📅",
        title: "Luteal Faz (21. Gün)",
        text: "Progesteron (veya DUTCH) testi beklenen adet tarihinden yaklaşık 7 gün önce (28 günlük düzenli döngüde 21. gün) verilmelidir.",
        match: (tests) => tests.some(t => t.timingTag === "cycle_d21")
    },
    {
        key: "morning_08",
        icon: "⏰",
        title: "Sabah Sirkadiyen Saat (08:00–09:30)",
        text: "Testosteron, Kortizol, ACTH ve Demir testleri sirkadiyen ritim nedeniyle sabah 08:00–09:30 saatleri arasında verilmelidir.",
        match: (tests) => tests.some(t => t.timingTag === "morning_08")
    },
    {
        key: "prolactin_rest",
        icon: "🧘",
        title: "Prolaktin Dinlenme Kuralı",
        text: "Prolaktin ölçümü için uyandıktan en az 2 saat sonra, ağır egzersiz ve stres olmaksızın laboratuvarda 15 dakika dinlenerek kan veriniz.",
        match: (tests) => tests.some(t => t.timingTag === "prolactin_rest")
    },
    {
        key: "urine_midstream",
        icon: "💧",
        title: "İdrar Numunesi Kuralı",
        text: "İdrar tetkiki ve kültürü için bölge temizliği sonrası sabah orta akım idrarı steril kaba alınmalıdır (kültür antibiyotik öncesi verilmelidir).",
        match: (tests) => tests.some(t => t.timingTag === "urine_midstream")
    },
    {
        key: "ogtt_prep",
        icon: "🥤",
        title: "Şeker Yükleme (OGTT) Hazırlığı",
        text: "OGTT öncesi son 3 gün normal karbonhidratlı besleniniz; test sabahı 8–12 saat açlıkla geliniz ve ölçüm süresince istirahat halinde bekleyiniz.",
        match: (tests) => tests.some(t => t.timingTag === "ogtt_prep")
    }
];
