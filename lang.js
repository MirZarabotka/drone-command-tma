// =========================================================================
// СИСТЕМА 9 МОВ (UA, RU, EN, AR, TR, FR, ES, IT, PT-BR) ТА ПРИВІТАННЯ
// =========================================================================

const LANGUAGES_LIST = [
    { code: 'uk', label: '🇺🇦 Українська', short: '🇺🇦 UA' },
    { code: 'ru', label: '🇷🇺 Русский', short: '🇷🇺 RU' },
    { code: 'en', label: '🇬🇧 English', short: '🇬🇧 EN' },
    { code: 'ar', label: '🇸🇦 العربية', short: '🇸🇦 AR' },
    { code: 'tr', label: '🇹🇷 Türkçe', short: '🇹🇷 TR' },
    { code: 'fr', label: '🇫🇷 Français', short: '🇫🇷 FR' },
    { code: 'es', label: '🇪🇸 Español', short: '🇪🇸 ES' },
    { code: 'it', label: '🇮🇹 Italiano', short: '🇮🇹 IT' },
    { code: 'pt', label: '🇧🇷 Português (BR)', short: '🇧🇷 PT' }
];

const TRANSLATIONS = {
    uk: {
        welcomeTitle: "ЛАСКАВО ПРОСИМО В DRONE FIGHTERS",
        welcomeSubtitle: "Тактична онлайн-стратегія на блокчейні TON",
        welcomeDesc: "Розвивайте підземний штаб, збирайте ударні та розвідувальні БПЛА, пробивайте ворожий РЕБ та заробляйте Бойові Очки (BO). Наприкінці 60-денного сезону весь призовий пул TON розподіляється між гравцями за кількістю набраних очок!",
        btnStartBriefing: "Обрати свій корпус ➔",
        chooseCorpsTitle: "ОБЕРІТЬ СВІЙ КОРПУС",
        chooseCorpsSub: "Кожен корпус має 2 унікальні здібності та стартовий набір:",
        phantomName: "👻 КОРПУС «ФАНТОМ»",
        phantomTag: "Розвідка / Стелс",
        phantomSkill1: "Скіл «Глибокий радар»: +30% до потужності сигналу розвідників.",
        phantomSkill2: "Скіл «Форсаж двигунів»: розвідка квадратів на 25% швидша.",
        phantomBonus: "Бонус на старті: +2 розвідники «Око» в ангар.",
        hammerName: "🔨 КОРПУС «МОЛОТ»",
        hammerTag: "Штурм / Атака",
        hammerSkill1: "Скіл «Пробивний заряд»: +25% до урону дронів та пробиття РЕБ.",
        hammerSkill2: "Скіл «Трофейник»: +25% більше награбованого Композиту ⚙️.",
        hammerBonus: "Бонус на старті: +1 ударний FPV «Шершень».",
        shieldName: "🛡️ КОРПУС «ЩИТ»",
        shieldTag: "Оборона / Економіка",
        shieldSkill1: "Скіл «Енергокупол»: +25% до потужності захисту РЕБ бази.",
        shieldSkill2: "Скіл «Промисловість»: +20% до видобутку Енергії ⚡ та Композиту ⚙️.",
        shieldBonus: "Бонус на старті: +100 Композиту ⚙️ на розбудову бази.",
        tabBase: "🛡️ База",
        tabHangar: "🛸 Ангар",
        tabRadar: "📡 Радар",
        tabShop: "🛒 Магазин"
    },
    ru: {
        welcomeTitle: "ДОБРО ПОЖАЛОВАТЬ В DRONE FIGHTERS",
        welcomeSubtitle: "Тактическая онлайн-стратегия на блокчейне TON",
        welcomeDesc: "Развивайте подземный штаб, собирайте ударные и разведывательные БПЛА, пробивайте вражеский РЭБ и зарабатывайте Боевые Очки (BO). В конце 60-дневного сезона весь призовой пул TON распределяется между игроками по количеству набранных очков!",
        btnStartBriefing: "Выбрать свой корпус ➔",
        chooseCorpsTitle: "ВЫБЕРИТЕ СВОЙ КОРПУС",
        chooseCorpsSub: "Каждый корпус дает 2 уникальные способности и стартовый набор:",
        phantomName: "👻 КОРПУС «ФАНТОМ»",
        phantomTag: "Разведка / Стелс",
        phantomSkill1: "Скилл «Глубокий радар»: +30% к мощности сигнала разведчиков.",
        phantomSkill2: "Скилл «Форсаж двигателей»: разведка квадратов на 25% быстрее.",
        phantomBonus: "Бонус на старте: +2 разведчика «Око» в ангар.",
        hammerName: "🔨 КОРПУС «МОЛОТ»",
        hammerTag: "Штурм / Атака",
        hammerSkill1: "Скилл «Пробивной заряд»: +25% к урону дронов и пробитию РЭБ.",
        hammerSkill2: "Скилл «Трофейщик»: +25% больше награбленного Композита ⚙️.",
        hammerBonus: "Бонус на старте: +1 ударный FPV «Шершень».",
        shieldName: "🛡️ КОРПУС «ЩИТ»",
        shieldTag: "Оборона / Экономика",
        shieldSkill1: "Скилл «Энергокупол»: +25% к мощности защиты РЭБ базы.",
        shieldSkill2: "Скилл «Промышленность»: +20% к добыче Энергии ⚡ и Композита ⚙️.",
        shieldBonus: "Бонус на старте: +100 Композита ⚙️ на развитие базы.",
        tabBase: "🛡️ База",
        tabHangar: "🛸 Ангар",
        tabRadar: "📡 Радар",
        tabShop: "🛒 Магазин"
    },
    en: {
        welcomeTitle: "WELCOME TO DRONE FIGHTERS",
        welcomeSubtitle: "Tactical Warfare & EW Strategy on TON",
        welcomeDesc: "Upgrade your underground HQ, craft reconnaissance and strike UAVs, bypass enemy Electronic Warfare (EW), and earn Battle Points (BO). At the end of the 60-day season, the entire TON Prize Pool is distributed among players based on their BO!",
        btnStartBriefing: "Choose Your Corps ➔",
        chooseCorpsTitle: "CHOOSE YOUR CORPS",
        chooseCorpsSub: "Each corps grants 2 unique abilities and a starter kit:",
        phantomName: "👻 CORPS «PHANTOM»",
        phantomTag: "Recon / Stealth",
        phantomSkill1: "Skill «Deep Radar»: +30% scout signal power to penetrate enemy EW.",
        phantomSkill2: "Skill «Overdrive Engines»: sector reconnaissance takes 25% less time.",
        phantomBonus: "Starter Bonus: +2 «Eye» Recon Drones in hangar.",
        hammerName: "🔨 CORPS «HAMMER»",
        hammerTag: "Assault / Strike",
        hammerSkill1: "Skill «Armor-Piercing»: +25% combat drone damage & EW penetration.",
        hammerSkill2: "Skill «Scavenger»: +25% extra looted Composite ⚙️ from enemy bases.",
        hammerBonus: "Starter Bonus: +1 «Hornet» FPV Strike Drone.",
        shieldName: "🛡️ CORPS «SHIELD»",
        shieldTag: "Defense / Economy",
        shieldSkill1: "Skill «Energy Dome»: +25% base EW defense capacity.",
        shieldSkill2: "Skill «Heavy Industry»: +20% Energy ⚡ & Composite ⚙️ production.",
        shieldBonus: "Starter Bonus: +100 Composite ⚙️ for fast base expansion.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Shop"
    },
    ar: {
        welcomeTitle: "مرحباً بك في DRONE FIGHTERS",
        welcomeSubtitle: "لعبة استراتيجية تكتيكية على شبكة TON",
        welcomeDesc: "طوّر مقر قيادتك تحت الأرض، واصنع طائرات الاستطلاع والهجوم بدون طيار، واخترق الحرب الإلكترونية للعدو (EW) واكسب نقاط المعركة (BO). في نهاية الموسم (60 يوماً)، يتم توزيع كامل جائزة TON على اللاعبين حسب نقاطهم!",
        btnStartBriefing: "اختر فيلقك ➔",
        chooseCorpsTitle: "اختر فيلقك العسكري",
        chooseCorpsSub: "يمنح كل فيلق قدرتين فريدتين وحزمة بداية:",
        phantomName: "👻 فيلق «الشبح»",
        phantomTag: "استطلاع / تخفي",
        phantomSkill1: "مهارة «الرادار العميق»: +30% لقوة إشارة طائرات الاستطلاع.",
        phantomSkill2: "مهارة «دفع المحركات»: استطلاع القطاعات أسرع بنسبة 25%.",
        phantomBonus: "مكافأة البداية: +2 طائرة استطلاع «عين» في الحظيرة.",
        hammerName: "🔨 فيلق «المطرقة»",
        hammerTag: "هجوم / اقتحام",
        phantomSkill1: "مهارة «شحنة خارقة»: +25% لضرر الطائرات واختراق التشويش.",
        hammerSkill1: "مهارة «شحنة خارقة»: +25% لضرر الطائرات واختراق التشويش.",
        hammerSkill2: "مهارة «الغنائم»: +25% موارد إضافية ⚙️ من قواعد العدو.",
        hammerBonus: "مكافأة البداية: +1 طائرة هجومية FPV «الدبور».",
        shieldName: "🛡️ فيلق «الدرع»",
        shieldTag: "دفاع / اقتصاد",
        shieldSkill1: "مهارة «قبة الطاقة»: +25% لقوة الدفاع الإلكتروني للقاعدة.",
        shieldSkill2: "مهارة «الصناعة الثقيلة»: +20% لإنتاج الطاقة ⚡ والموارد ⚙️.",
        shieldBonus: "مكافأة البداية: +100 من الموارد ⚙️ لتطوير القاعدة.",
        tabBase: "🛡️ القاعدة",
        tabHangar: "🛸 الحظيرة",
        tabRadar: "📡 الرادار",
        tabShop: "🛒 المتجر"
    },
    tr: {
        welcomeTitle: "DRONE FIGHTERS'A HOŞ GELDİNİZ",
        welcomeSubtitle: "TON Ağı Üzerinde Taktik Savaş Stratejisi",
        welcomeDesc: "Yeraltı karargahınızı geliştirin, keşif ve saldırı İHA'ları üretin, düşman Elektronik Harbini (EH) aşın ve Savaş Puanı (BO) kazanın. 60 günlük sezon sonunda tüm TON ödül havuzu oyuncular arasında puanlarına göre dağıtılır!",
        btnStartBriefing: "Birliğini Seç ➔",
        chooseCorpsTitle: "BİRLİĞİNİ SEÇ",
        chooseCorpsSub: "Her birlik 2 benzersiz yetenek ve başlangıç paketi verir:",
        phantomName: "👻 «HAYALET» BİRLİĞİ",
        phantomTag: "Keşif / Gizlilik",
        phantomSkill1: "«Derin Radar» Yeteneği: Keşif İHA sinyal gücüne +%30 bonus.",
        phantomSkill2: "«Motor Hızlandırma» Yeteneği: Sektör keşfi %25 daha hızlı.",
        phantomBonus: "Başlangıç Bonusu: Hangarda +2 «Göz» Keşif İHA'sı.",
        hammerName: "🔨 «ÇEKİÇ» BİRLİĞİ",
        hammerTag: "Saldırı / Taarruz",
        hammerSkill1: "«Zırh Delici» Yeteneği: Savaş İHA hasarına ve EH delmeye +%25 bonus.",
        hammerSkill2: "«Yağmacı» Yeteneği: Düşman depolarından +%25 daha fazla Kompozit ⚙️.",
        hammerBonus: "Başlangıç Bonusu: +1 «Eşek Arısı» FPV Saldırı İHA'sı.",
        shieldName: "🛡️ «KALKAN» BİRLİĞİ",
        shieldTag: "Savunma / Ekonomi",
        shieldSkill1: "«Enerji Kubbesi» Yeteneği: Üs EH savunma gücüne +%25 bonus.",
        shieldSkill2: "«Ağır Sanayi» Yeteneği: Enerji ⚡ ve Kompozit ⚙️ üretimine +%20 bonus.",
        shieldBonus: "Başlangıç Bonusu: Üs gelişimi için +100 Kompozit ⚙️.",
        tabBase: "🛡️ Üs",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Mağaza"
    },
    fr: {
        welcomeTitle: "BIENVENUE DANS DRONE FIGHTERS",
        welcomeSubtitle: "Stratégie militaire tactique sur TON",
        welcomeDesc: "Développez votre QG souterrain, assemblez des drones de reconnaissance et d'attaque, percez la guerre électronique (GE) ennemie et gagnez des Points de Combat (BO). À la fin de la saison de 60 jours, toute la cagnotte TON est partagée selon vos points !",
        btnStartBriefing: "Choisir votre Corps ➔",
        chooseCorpsTitle: "CHOISISSEZ VOTRE CORPS",
        chooseCorpsSub: "Chaque corps offre 2 compétences uniques et un pack de départ :",
        phantomName: "👻 CORPS «FANTÔME»",
        phantomTag: "Recon / Furtivité",
        phantomSkill1: "Compétence «Radar Profond» : +30% de puissance de signal de reconnaissance.",
        phantomSkill2: "Compétence «Turbo Moteurs» : reconnaissance des secteurs 25% plus rapide.",
        phantomBonus: "Bonus de départ : +2 drones de reco «Œil» dans le hangar.",
        hammerName: "🔨 CORPS «MARTEAU»",
        hammerTag: "Assaut / Attaque",
        hammerSkill1: "Compétence «Charge Perforante» : +25% de dégâts et de pénétration GE.",
        hammerSkill2: "Compétence «Pillard» : +25% de Composite ⚙️ pillé sur les bases ennemies.",
        hammerBonus: "Bonus de départ : +1 drone d'attaque FPV «Frelon».",
        shieldName: "🛡️ CORPS «BOUCLIER»",
        shieldTag: "Défense / Économie",
        shieldSkill1: "Compétence «Dôme Énergétique» : +25% de puissance de défense GE.",
        shieldSkill2: "Compétence «Industrie Lourde» : +20% de production d'Énergie ⚡ et Composite ⚙️.",
        hammerBonus: "Bonus de départ : +1 drone d'attaque FPV «Frelon».",
        shieldBonus: "Bonus de départ : +100 Composite ⚙️ pour développer votre base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Boutique"
    },
    es: {
        welcomeTitle: "BIENVENIDO A DRONE FIGHTERS",
        welcomeSubtitle: "Estrategia táctica de drones en TON",
        welcomeDesc: "Mejora tu cuartel subterráneo, fabrica drones de reconocimiento y ataque, supera la guerra electrónica (GE) enemiga y gana Puntos de Batalla (BO). ¡Al final de la temporada de 60 días, todo el pozo de premios TON se reparte según tus puntos!",
        btnStartBriefing: "Elegir tu Cuerpo ➔",
        chooseCorpsTitle: "ELIGE TU CUERPO",
        chooseCorpsSub: "Cada cuerpo otorga 2 habilidades únicas y un kit inicial:",
        phantomName: "👻 CUERPO «FANTASMA»",
        phantomTag: "Recon / Sigilo",
        phantomSkill1: "Habilidad «Radar Profundo»: +30% de potencia de señal de exploración.",
        phantomSkill2: "Habilidad «Motores Turbo»: exploración de sectores un 25% más rápida.",
        phantomBonus: "Bono inicial: +2 drones exploradores «Ojo» en el hangar.",
        hammerName: "🔨 CUERPO «MARTILLO»",
        hammerTag: "Asalto / Ataque",
        hammerSkill1: "Habilidad «Carga Perforante»: +25% de daño de drones y penetración GE.",
        hammerSkill2: "Habilidad «Saqueador»: +25% más de Composite ⚙️ robado al enemigo.",
        hammerBonus: "Bono inicial: +1 dron de ataque FPV «Avispón».",
        shieldName: "🛡️ CUERPO «ESCUDO»",
        shieldTag: "Defensa / Economía",
        shieldSkill1: "Habilidad «Domo de Energía»: +25% de defensa GE de tu base.",
        shieldSkill2: "Habilidad «Industria Pesada»: +20% de producción de Energía ⚡ y Composite ⚙️.",
        shieldBonus: "Bono inicial: +100 Composite ⚙️ para expandir tu base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Tienda"
    },
    it: {
        welcomeTitle: "BENVENUTO IN DRONE FIGHTERS",
        welcomeSubtitle: "Strategia tattica di guerra con droni su TON",
        welcomeDesc: "Potenzia il tuo QG sotterraneo, costruisci droni da ricognizione e d'attacco, supera la guerra elettronica (EW) nemica e guadagna Punti Battaglia (BO). Alla fine della stagione di 60 giorni, l'intero montepremi TON viene diviso in base ai punti!",
        btnStartBriefing: "Scegli il tuo Corpo ➔",
        chooseCorpsTitle: "SCEGLI IL TUO CORPO",
        chooseCorpsSub: "Ogni corpo offre 2 abilità uniche e un kit iniziale:",
        phantomName: "👻 CORPO «FANTASMA»",
        phantomTag: "Ricognizione / Stealth",
        phantomSkill1: "Abilità «Radar Profondo»: +30% potenza del segnale di ricognizione.",
        phantomSkill2: "Abilità «Motori Turbo»: ricognizione dei settori più veloce del 25%.",
        phantomBonus: "Bonus iniziale: +2 droni ricognitori «Occhio» nell'hangar.",
        hammerName: "🔨 CORPO «MARTELLO»",
        hammerTag: "Assalto / Attacco",
        hammerSkill1: "Abilità «Carica Perforante»: +25% danni dei droni e penetrazione EW.",
        hammerSkill2: "Abilità «Saccheggiatore»: +25% di Composito ⚙️ saccheggiato ai nemici.",
        hammerBonus: "Bonus iniziale: +1 drone d'attacco FPV «Calabrone».",
        shieldName: "🛡️ CORPO «SCUDO»",
        shieldTag: "Difesa / Economia",
        shieldSkill1: "Abilità «Cupola Energetica»: +25% potenza di difesa EW della base.",
        shieldSkill2: "Abilità «Industria Pesante»: +20% produzione di Energia ⚡ e Composito ⚙️.",
        shieldBonus: "Bonus iniziale: +100 Composito ⚙️ per espandere la base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Negozio"
    },
    pt: {
        welcomeTitle: "BEM-VINDO AO DRONE FIGHTERS",
        welcomeSubtitle: "Estratégia tática de guerra com drones na TON",
        welcomeDesc: "Evolua seu QG subterrâneo, fabrique drones de reconhecimento e ataque, supere a guerra eletrônica (GE) inimiga e ganhe Pontos de Batalha (BO). No fim da temporada de 60 dias, todo o prêmio em TON é dividido entre os jogadores pelos seus pontos!",
        btnStartBriefing: "Escolher sua Tropa ➔",
        chooseCorpsTitle: "ESCOLHA SUA TROPA",
        chooseCorpsSub: "Cada tropa concede 2 habilidades únicas e um kit inicial:",
        phantomName: "👻 TROPA «FANTASMA»",
        phantomTag: "Recon / Furtividade",
        phantomSkill1: "Habilidade «Radar Profundo»: +30% de potência de sinal de reconhecimento.",
        phantomSkill2: "Habilidade «Motores Turbo»: reconhecimento de setores 25% mais rápido.",
        phantomBonus: "Bônus inicial: +2 drones batedores «Olho» no hangar.",
        hammerName: "🔨 TROPA «MARTELO»",
        hammerTag: "Assalto / Ataque",
        hammerSkill1: "Habilidade «Carga Perfurante»: +25% de dano dos drones e penetração GE.",
        hammerSkill2: "Habilidade «Saqueador»: +25% mais Compósito ⚙️ saqueado das bases inimigas.",
        hammerBonus: "Bônus inicial: +1 drone de ataque FPV «Vespa».",
        shieldName: "🛡️ TROPA «ESCUDO»",
        shieldTag: "Defesa / Economia",
        shieldSkill1: "Habilidade «Domo de Energia»: +25% de defesa GE da sua base.",
        shieldSkill2: "Habilidade «Indústria Pesada»: +20% de produção de Energia ⚡ e Compósito ⚙️.",
        shieldBonus: "Bônus inicial: +100 Compósito ⚙️ para expandir a base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Loja"
    }
};

// Автовизначення мови з Telegram
function detectInitialLang() {
    const savedLang = localStorage.getItem('drone_cmd_lang');
    if (savedLang && TRANSLATIONS[savedLang]) return savedLang;

    const tgLang = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code;
    if (tgLang) {
        const shortCode = tgLang.slice(0, 2).toLowerCase();
        if (TRANSLATIONS[shortCode]) return shortCode;
    }
    return 'en';
}

let currentLang = detectInitialLang();

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem('drone_cmd_lang', lang);
    applyLanguage();
}

function proceedToCorpsSelection() {
    document.getElementById('welcome-modal').classList.add('hidden');
    document.getElementById('faction-modal').classList.remove('hidden');
}

function applyLanguage() {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uk;

    // Підтримка напрямку справа наліво для арабської мови
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    // Синхронізуємо обидва селектори мови (в шапці та у вікні привітання)
    const headerSelect = document.getElementById('header-lang-select');
    const welcomeSelect = document.getElementById('welcome-lang-select');
    if (headerSelect) headerSelect.value = currentLang;
    if (welcomeSelect) welcomeSelect.value = currentLang;

    setText('txt-welcome-title', t.welcomeTitle);
    setText('txt-welcome-sub', t.welcomeSubtitle);
    setText('txt-welcome-desc', t.welcomeDesc);
    setText('btn-start-briefing', t.btnStartBriefing);

    setText('txt-corps-title', t.chooseCorpsTitle);
    setText('txt-corps-sub', t.chooseCorpsSub);

    setText('txt-phantom-name', t.phantomName);
    setText('txt-phantom-tag', t.phantomTag);
    setText('txt-phantom-s1', t.phantomSkill1);
    setText('txt-phantom-s2', t.phantomSkill2);
    setText('txt-phantom-bonus', t.phantomBonus);

    setText('txt-hammer-name', t.hammerName);
    setText('txt-hammer-tag', t.hammerTag);
    setText('txt-hammer-s1', t.hammerSkill1);
    setText('txt-hammer-s2', t.hammerSkill2);
    setText('txt-hammer-bonus', t.hammerBonus);

    setText('txt-shield-name', t.shieldName);
    setText('txt-shield-tag', t.shieldTag);
    setText('txt-shield-s1', t.shieldSkill1);
    setText('txt-shield-s2', t.shieldSkill2);
    setText('txt-shield-bonus', t.shieldBonus);

    const navBtns = document.querySelectorAll('.nav-btn');
    if (navBtns.length >= 4) {
        navBtns[0].innerText = t.tabBase;
        navBtns[1].innerText = t.tabHangar;
        navBtns[2].innerText = t.tabRadar;
        navBtns[3].innerText = t.tabShop;
    }
}
