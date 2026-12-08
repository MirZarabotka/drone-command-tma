// =========================================================================
// СИСТЕМА 9 МОВ (UA, RU, EN, AR, TR, FR, ES, IT, PT-BR)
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
        shieldSkill2: "Скіл «Промисловість»: +20% до видобутку ресурсів.",
        shieldBonus: "Бонус на старті: +100 Композиту ⚙️ на розбудову бази.",
        tabBase: "🛡️ База",
        tabHangar: "🛸 Ангар",
        tabRadar: "📡 Радар",
        tabShop: "🛒 Магазин",
        statDefense: "Захист (РЕБ)",
        statAttack: "Атака (БПЛА)",
        seasonPool: "ПУЛ СЕЗОНУ",
        seasonFinal: "Фінал",
        baseTitle: "🛡️ ПІДЗЕМНИЙ ШТАБ",
        radarTitle: "📡 РАДАР СЕКТОРУ",
        radarBadge: "Туман війни",
        shopTitle: "🛒 ВІЙСЬКОВИЙ МАГАЗИН (TON)",
        shopBadge: "Оплата в TON",
        pinHq: "Штаб",
        pinGen: "ТЕС",
        pinReb: "РЕБ",
        pinMetal: "Метал",
        pinPlastic: "Пластик",
        pinHangar: "Ангар",
        pinPolygon: "Полігон",
        pinHospital: "Лікарня",
        cardHq: "Командний Центр",
        cardGen: "Генератор Енергії",
        cardMetal: "Завод Металу",
        cardPlastic: "Цех Пластику",
        cardHangar: "База Дронів",
        cardHangarDesc: "Відкриває нові креслення БПЛА (30 видів)",
        cardReb: "Станція РЕБ «Купол»",
        cardPolygon: "Полігон Пілотів",
        cardHospital: "Військова Лікарня",
        lvlWord: "Рівень",
        btnCollect: "Зібрати",
        btnRecharge: "Зарядити",
        btnUpgrade: "Покращити",
        btnOpenHangar: "🛸 Відкрити Ангар та Збірку",
        btnBuilding: "⏳ Будується...",
        upgModalTitle: "ПОКРАЩЕННЯ БУДІВЛІ",
        upgWillSpend: "📦 Буде списано ресурсів:",
        upgTimeLabel: "⏱️ Час покращення:",
        btnCancel: "Скасувати",
        btnStartUpg: "🔨 Почати покращення",
        btnNoRes: "❌ Не вистачає ресурсів"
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
        shieldSkill2: "Скилл «Промышленность»: +20% к добыче ресурсов.",
        shieldBonus: "Бонус на старте: +100 Композита ⚙️ на развитие базы.",
        tabBase: "🛡️ База",
        tabHangar: "🛸 Ангар",
        tabRadar: "📡 Радар",
        tabShop: "🛒 Магазин",
        statDefense: "Защита (РЭБ)",
        statAttack: "Атака (БПЛА)",
        seasonPool: "ПУЛ СЕЗОНА",
        seasonFinal: "Финал",
        baseTitle: "🛡️ ПОДЗЕМНЫЙ ШТАБ",
        radarTitle: "📡 РАДАР СЕКТОРА",
        radarBadge: "Туман войны",
        shopTitle: "🛒 ВОЕННЫЙ МАГАЗИН (TON)",
        shopBadge: "Оплата в TON",
        pinHq: "Штаб",
        pinGen: "ТЭС",
        pinReb: "РЭБ",
        pinMetal: "Металл",
        pinPlastic: "Пластик",
        pinHangar: "Ангар",
        pinPolygon: "Полигон",
        pinHospital: "Госпиталь",
        cardHq: "Командный Центр",
        cardGen: "Генератор Энергии",
        cardMetal: "Завод Металла",
        cardPlastic: "Цех Пластика",
        cardHangar: "База Дронов",
        cardHangarDesc: "Открывает новые чертежи БПЛА (30 видов)",
        cardReb: "Станция РЭБ «Купол»",
        cardPolygon: "Полигон Пилотов",
        cardHospital: "Военный Госпиталь",
        lvlWord: "Уровень",
        btnCollect: "Собрать",
        btnRecharge: "Зарядить",
        btnUpgrade: "Улучшить",
        btnOpenHangar: "🛸 Открыть Ангар и Сборку",
        btnBuilding: "⏳ Строится...",
        upgModalTitle: "УЛУЧШЕНИЕ ЗДАНИЯ",
        upgWillSpend: "📦 Будет списано ресурсов:",
        upgTimeLabel: "⏱️ Время улучшения:",
        btnCancel: "Отмена",
        btnStartUpg: "🔨 Начать улучшение",
        btnNoRes: "❌ Не хватает ресурсов"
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
        shieldSkill2: "Skill «Heavy Industry»: +20% resource production.",
        shieldBonus: "Starter Bonus: +100 Composite ⚙️ for fast base expansion.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Shop",
        statDefense: "Defense (EW)",
        statAttack: "Attack (UAV)",
        seasonPool: "SEASON POOL",
        seasonFinal: "Ends in",
        baseTitle: "🛡️ UNDERGROUND HQ",
        radarTitle: "📡 SECTOR RADAR",
        radarBadge: "Fog of War",
        shopTitle: "🛒 MILITARY SHOP (TON)",
        shopBadge: "Pay with TON",
        pinHq: "HQ",
        pinGen: "Power",
        pinReb: "EW",
        pinMetal: "Metal",
        pinPlastic: "Plastic",
        pinHangar: "Hangar",
        pinPolygon: "Range",
        pinHospital: "Hospital",
        cardHq: "Command Center",
        cardGen: "Power Generator",
        cardMetal: "Metal Foundry",
        cardPlastic: "Polymer Plant",
        cardHangar: "Drone Base",
        cardHangarDesc: "Unlocks new UAV blueprints (30 models)",
        cardReb: "EW Station «Dome»",
        cardPolygon: "Pilot Training Range",
        cardHospital: "Military Hospital",
        lvlWord: "Level",
        btnCollect: "Collect",
        btnRecharge: "Recharge",
        btnUpgrade: "Upgrade",
        btnOpenHangar: "🛸 Open Hangar & Assembly",
        btnBuilding: "⏳ Building...",
        upgModalTitle: "BUILDING UPGRADE",
        upgWillSpend: "📦 Resources to spend:",
        upgTimeLabel: "⏱️ Upgrade time:",
        btnCancel: "Cancel",
        btnStartUpg: "🔨 Start Upgrade",
        btnNoRes: "❌ Not enough resources"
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
        hammerSkill1: "مهارة «شحنة خارقة»: +25% لضرر الطائرات واختراق التشويش.",
        hammerSkill2: "مهارة «الغنائم»: +25% موارد إضافية ⚙️ من قواعد العدو.",
        hammerBonus: "مكافأة البداية: +1 طائرة هجومية FPV «الدبور».",
        shieldName: "🛡️ فيلق «الدرع»",
        shieldTag: "دفاع / اقتصاد",
        shieldSkill1: "مهارة «قبة الطاقة»: +25% لقوة الدفاع الإلكتروني للقاعدة.",
        shieldSkill2: "مهارة «الصناعة الثقيلة»: +20% لإنتاج الموارد.",
        shieldBonus: "مكافأة البداية: +100 من الموارد ⚙️ لتطوير القاعدة.",
        tabBase: "🛡️ القاعدة",
        tabHangar: "🛸 الحظيرة",
        tabRadar: "📡 الرادار",
        tabShop: "🛒 المتجر",
        statDefense: "الدفاع (EW)",
        statAttack: "الهجوم (UAV)",
        seasonPool: "مجموع الجوائز",
        seasonFinal: "النهاية",
        baseTitle: "🛡️ المقر تحت الأرض",
        radarTitle: "📡 رادار القطاع",
        radarBadge: "ضباب الحرب",
        shopTitle: "🛒 المتجر العسكري (TON)",
        shopBadge: "الدفع عبر TON",
        pinHq: "المقر",
        pinGen: "الطاقة",
        pinReb: "التشويش",
        pinMetal: "المعدن",
        pinPlastic: "البلاستيك",
        pinHangar: "الحظيرة",
        pinPolygon: "الميدان",
        pinHospital: "المستشفى",
        cardHq: "مركز القيادة",
        cardGen: "مولد الطاقة",
        cardMetal: "مصنع المعادن",
        cardPlastic: "مصنع البلاستيك",
        cardHangar: "قاعدة الطائرات",
        cardHangarDesc: "يفتح مخططات طائرات جديدة (30 نوعاً)",
        cardReb: "محطة التشويش «القبة»",
        cardPolygon: "ميدان تدريب الطيارين",
        cardHospital: "المستشفى العسكري",
        lvlWord: "المستوى",
        btnCollect: "جمع",
        btnRecharge: "شحن",
        btnUpgrade: "ترقية",
        btnOpenHangar: "🛸 فتح الحظيرة والتجميع",
        btnBuilding: "⏳ جاري البناء...",
        upgModalTitle: "ترقية المبنى",
        upgWillSpend: "📦 الموارد المطلوبة:",
        upgTimeLabel: "⏱️ وقت الترقية:",
        btnCancel: "إلغاء",
        btnStartUpg: "🔨 بدء الترقية",
        btnNoRes: "❌ موارد غير كافية"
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
        shieldSkill2: "«Ağır Sanayi» Yeteneği: Kaynak üretimine +%20 bonus.",
        shieldBonus: "Başlangıç Bonusu: Üs gelişimi için +100 Kompozit ⚙️.",
        tabBase: "🛡️ Üs",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Mağaza",
        statDefense: "Savunma (EH)",
        statAttack: "Saldırı (İHA)",
        seasonPool: "SEZON HAVUZU",
        seasonFinal: "Bitiş",
        baseTitle: "🛡️ YERALTI KARARGAHI",
        radarTitle: "📡 SEKTÖR RADARI",
        radarBadge: "Savaş Sisi",
        shopTitle: "🛒 ASKERİ MAĞAZA (TON)",
        shopBadge: "TON ile Ödeme",
        pinHq: "Karargah",
        pinGen: "Santral",
        pinReb: "EH",
        pinMetal: "Metal",
        pinPlastic: "Plastik",
        pinHangar: "Hangar",
        pinPolygon: "Poligon",
        pinHospital: "Hastane",
        cardHq: "Komuta Merkezi",
        cardGen: "Enerji Jeneratörü",
        cardMetal: "Metal Dökümhanesi",
        cardPlastic: "Plastik Atölyesi",
        cardHangar: "İHA Üssü",
        cardHangarDesc: "Yeni İHA planlarını açar (30 model)",
        cardReb: "EH İstasyonu «Kubbe»",
        cardPolygon: "Pilot Eğitim Poligonu",
        cardHospital: "Askeri Hastane",
        lvlWord: "Seviye",
        btnCollect: "Topla",
        btnRecharge: "Şarj Et",
        btnUpgrade: "Geliştir",
        btnOpenHangar: "🛸 Hangarı ve Üretimi Aç",
        btnBuilding: "⏳ İnşa ediliyor...",
        upgModalTitle: "BİNA GELİŞTİRME",
        upgWillSpend: "📦 Harcanacak kaynaklar:",
        upgTimeLabel: "⏱️ Geliştirme süresi:",
        btnCancel: "İptal",
        btnStartUpg: "🔨 Geliştirmeyi Başlat",
        btnNoRes: "❌ Yetersiz kaynak"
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
        shieldSkill2: "Compétence «Industrie Lourde» : +20% de production de ressources.",
        shieldBonus: "Bonus de départ : +100 Composite ⚙️ pour développer votre base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Boutique",
        statDefense: "Défense (GE)",
        statAttack: "Attaque (Drone)",
        seasonPool: "CAGNOTTE SAISON",
        seasonFinal: "Fin",
        baseTitle: "🛡️ QG SOUTERRAIN",
        radarTitle: "📡 RADAR DE SECTEUR",
        radarBadge: "Brouillard de guerre",
        shopTitle: "🛒 BOUTIQUE MILITAIRE (TON)",
        shopBadge: "Paiement en TON",
        pinHq: "QG",
        pinGen: "Énergie",
        pinReb: "GE",
        pinMetal: "Métal",
        pinPlastic: "Plastique",
        pinHangar: "Hangar",
        pinPolygon: "Polygone",
        pinHospital: "Hôpital",
        cardHq: "Centre de Commandement",
        cardGen: "Générateur d'Énergie",
        cardMetal: "Usine de Métal",
        cardPlastic: "Atelier Plastique",
        cardHangar: "Base de Drones",
        cardHangarDesc: "Débloque de nouveaux plans (30 modèles)",
        cardReb: "Station GE «Dôme»",
        cardPolygon: "Polygone des Pilotes",
        cardHospital: "Hôpital Militaire",
        lvlWord: "Niveau",
        btnCollect: "Récolter",
        btnRecharge: "Recharger",
        btnUpgrade: "Améliorer",
        btnOpenHangar: "🛸 Ouvrir Hangar & Assemblage",
        btnBuilding: "⏳ Construction...",
        upgModalTitle: "AMÉLIORATION",
        upgWillSpend: "📦 Ressources requises :",
        upgTimeLabel: "⏱️ Temps :",
        btnCancel: "Annuler",
        btnStartUpg: "🔨 Lancer l'amélioration",
        btnNoRes: "❌ Ressources insuffisantes"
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
        shieldSkill2: "Habilidad «Industria Pesada»: +20% de producción de recursos.",
        shieldBonus: "Bono inicial: +100 Composite ⚙️ para expandir tu base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Tienda",
        statDefense: "Defensa (GE)",
        statAttack: "Ataque (Dron)",
        seasonPool: "POZO TEMPORADA",
        seasonFinal: "Final",
        baseTitle: "🛡️ CUARTEL SUBTERRÁNEO",
        radarTitle: "📡 RADAR DE SECTOR",
        radarBadge: "Niebla de guerra",
        shopTitle: "🛒 TIENDA MILITAR (TON)",
        shopBadge: "Pago con TON",
        pinHq: "Cuartel",
        pinGen: "Energía",
        pinReb: "GE",
        pinMetal: "Metal",
        pinPlastic: "Plástico",
        pinHangar: "Hangar",
        pinPolygon: "Polígono",
        pinHospital: "Hospital",
        cardHq: "Centro de Mando",
        cardGen: "Generador de Energía",
        cardMetal: "Fábrica de Metal",
        cardPlastic: "Taller de Plástico",
        cardHangar: "Base de Drones",
        cardHangarDesc: "Desbloquea nuevos planos (30 modelos)",
        cardReb: "Estación GE «Domo»",
        cardPolygon: "Polígono de Pilotos",
        cardHospital: "Hospital Militar",
        lvlWord: "Nivel",
        btnCollect: "Recoger",
        btnRecharge: "Recargar",
        btnUpgrade: "Mejorar",
        btnOpenHangar: "🛸 Abrir Hangar y Ensamblaje",
        btnBuilding: "⏳ Construyendo...",
        upgModalTitle: "MEJORAR EDIFICIO",
        upgWillSpend: "📦 Recursos a gastar:",
        upgTimeLabel: "⏱️ Tiempo de mejora:",
        btnCancel: "Cancelar",
        btnStartUpg: "🔨 Iniciar mejora",
        btnNoRes: "❌ Faltan recursos"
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
        shieldSkill2: "Abilità «Industria Pesante»: +20% produzione di risorse.",
        shieldBonus: "Bonus iniziale: +100 Composito ⚙️ per espandere la base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Negozio",
        statDefense: "Difesa (EW)",
        statAttack: "Attacco (Droni)",
        seasonPool: "MONTEPREMI",
        seasonFinal: "Fine",
        baseTitle: "🛡️ QG SOTTERRANEO",
        radarTitle: "📡 RADAR SETTORE",
        radarBadge: "Nebbia di guerra",
        shopTitle: "🛒 NEGOZIO MILITARE (TON)",
        shopBadge: "Paga con TON",
        pinHq: "QG",
        pinGen: "Energia",
        pinReb: "EW",
        pinMetal: "Metallo",
        pinPlastic: "Plastica",
        pinHangar: "Hangar",
        pinPolygon: "Poligono",
        pinHospital: "Ospedale",
        cardHq: "Centro Comando",
        cardGen: "Generatore Energia",
        cardMetal: "Fabbrica Metallo",
        cardPlastic: "Laboratorio Plastica",
        cardHangar: "Base Droni",
        cardHangarDesc: "Sblocca nuovi progetti (30 modelli)",
        cardReb: "Stazione EW «Cupola»",
        cardPolygon: "Poligono Piloti",
        cardHospital: "Ospedale Militare",
        lvlWord: "Livello",
        btnCollect: "Raccogli",
        btnRecharge: "Ricarica",
        btnUpgrade: "Potenzia",
        btnOpenHangar: "🛸 Apri Hangar e Assemblaggio",
        btnBuilding: "⏳ Costruzione...",
        upgModalTitle: "POTENZIAMENTO",
        upgWillSpend: "📦 Risorse richieste:",
        upgTimeLabel: "⏱️ Tempo:",
        btnCancel: "Annulla",
        btnStartUpg: "🔨 Avvia potenziamento",
        btnNoRes: "❌ Risorse insufficienti"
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
        shieldSkill2: "Habilidade «Indústria Pesada»: +20% de produção de recursos.",
        shieldBonus: "Bônus inicial: +100 Compósito ⚙️ para expandir a base.",
        tabBase: "🛡️ Base",
        tabHangar: "🛸 Hangar",
        tabRadar: "📡 Radar",
        tabShop: "🛒 Loja",
        statDefense: "Defesa (GE)",
        statAttack: "Ataque (Drones)",
        seasonPool: "PRÊMIO TEMPORADA",
        seasonFinal: "Fim",
        baseTitle: "🛡️ QG SUBTERRÂNEO",
        radarTitle: "📡 RADAR DO SETOR",
        radarBadge: "Névoa de guerra",
        shopTitle: "🛒 LOJA MILITAR (TON)",
        shopBadge: "Pague com TON",
        pinHq: "QG",
        pinGen: "Energia",
        pinReb: "GE",
        pinMetal: "Metal",
        pinPlastic: "Plástico",
        pinHangar: "Hangar",
        pinPolygon: "Polígono",
        pinHospital: "Hospital",
        cardHq: "Centro de Comando",
        cardGen: "Gerador de Energia",
        cardMetal: "Fábrica de Metal",
        cardPlastic: "Oficina de Plástico",
        cardHangar: "Base de Drones",
        cardHangarDesc: "Desbloqueia novos projetos (30 modelos)",
        cardReb: "Estação GE «Domo»",
        cardPolygon: "Polígono de Pilotos",
        cardHospital: "Hospital Militar",
        lvlWord: "Nível",
        btnCollect: "Coletar",
        btnRecharge: "Recarregar",
        btnUpgrade: "Melhorar",
        btnOpenHangar: "🛸 Abrir Hangar e Montagem",
        btnBuilding: "⏳ Construindo...",
        upgModalTitle: "MELHORAR PRÉDIO",
        upgWillSpend: "📦 Recursos necessários:",
        upgTimeLabel: "⏱️ Tempo:",
        btnCancel: "Cancelar",
        btnStartUpg: "🔨 Iniciar melhoria",
        btnNoRes: "❌ Recursos insuficientes"
    }
};
function detectInitialLang() {
    const savedLang = localStorage.getItem('drone_cmd_lang');
    if (savedLang && TRANSLATIONS[savedLang]) return savedLang;

    const tgLang = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code;
    if (tgLang) {
        const shortCode = tgLang.slice(0, 2).toLowerCase();
        if (TRANSLATIONS[shortCode]) return shortCode;
    }
    return 'uk';
}

let currentLang = detectInitialLang();

function tLang(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.uk;
    return dict[key] || TRANSLATIONS.uk[key] || key;
}

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem('drone_cmd_lang', lang);
    applyLanguage();
    if (typeof syncExtendedUI === 'function') syncExtendedUI();
    if (typeof updateUI === 'function') updateUI();
}

function proceedToCorpsSelection() {
    document.getElementById('welcome-modal').classList.add('hidden');
    document.getElementById('faction-modal').classList.remove('hidden');
}

function applyLanguage() {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uk;

    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const headerSelect = document.getElementById('header-lang-select');
    const welcomeSelect = document.getElementById('welcome-lang-select');
    if (headerSelect) headerSelect.value = currentLang;
    if (welcomeSelect) welcomeSelect.value = currentLang;

    const safeText = (id, val) => {
        const el = document.getElementById(id);
        if (el && val) el.textContent = val;
    };

    safeText('txt-welcome-title', t.welcomeTitle);
    safeText('txt-welcome-sub', t.welcomeSubtitle);
    safeText('txt-welcome-desc', t.welcomeDesc);
    safeText('btn-start-briefing', t.btnStartBriefing);

    safeText('txt-corps-title', t.chooseCorpsTitle);
    safeText('txt-corps-sub', t.chooseCorpsSub);

    safeText('txt-phantom-name', t.phantomName);
    safeText('txt-phantom-tag', t.phantomTag);
    safeText('txt-phantom-s1', t.phantomSkill1);
    safeText('txt-phantom-s2', t.phantomSkill2);
    safeText('txt-phantom-bonus', t.phantomBonus);

    safeText('txt-hammer-name', t.hammerName);
    safeText('txt-hammer-tag', t.hammerTag);
    safeText('txt-hammer-s1', t.hammerSkill1);
    safeText('txt-hammer-s2', t.hammerSkill2);
    safeText('txt-hammer-bonus', t.hammerBonus);

    safeText('txt-shield-name', t.shieldName);
    safeText('txt-shield-tag', t.shieldTag);
    safeText('txt-shield-s1', t.shieldSkill1);
    safeText('txt-shield-s2', t.shieldSkill2);
    safeText('txt-shield-bonus', t.shieldBonus);

    const navBtns = document.querySelectorAll('.nav-btn');
    if (navBtns.length >= 4) {
        navBtns[0].innerText = t.tabBase;
        navBtns[1].innerText = t.tabHangar;
        navBtns[2].innerText = t.tabRadar;
        navBtns[3].innerText = t.tabShop;
    }
    const baseH2 = document.querySelector('#tab-base .section-header h2');
    if (baseH2) baseH2.textContent = t.baseTitle;

    const radarH2 = document.querySelector('#tab-radar .section-header h2');
    if (radarH2) radarH2.textContent = t.radarTitle;
    const radarBadge = document.querySelector('#tab-radar .section-header .badge');
    if (radarBadge) radarBadge.textContent = t.radarBadge;

    const shopH2 = document.querySelector('#tab-shop .section-header h2');
    if (shopH2) shopH2.textContent = t.shopTitle;
    const shopBadge = document.querySelector('#tab-shop .section-header .badge-ton');
    if (shopBadge) shopBadge.textContent = t.shopBadge;

    const defPill = document.querySelector('.stat-pill.defense');
    const defVal = document.getElementById('stat-defense')?.textContent || '125';
    if (defPill) defPill.innerHTML = `🛡️ ${t.statDefense}: <b id="stat-defense">${defVal}</b> МВт`;

    const attPill = document.querySelector('.stat-pill.attack');
    const attVal = document.getElementById('stat-attack')?.textContent || '60';
    if (attPill) attPill.innerHTML = `⚔️ ${t.statAttack}: <b id="stat-attack">${attVal}</b>`;

    const cardTitles = document.querySelectorAll('#tab-base .buildings-grid .card h3');
    const cardNames = [
        { name: t.cardHq,       lvlId: 'lvl-hq' },
        { name: t.cardGen,      lvlId: 'lvl-gen' },
        { name: t.cardMetal,    lvlId: 'lvl-factory' },
        { name: t.cardPlastic,  lvlId: 'lvl-plastic' },
        { name: t.cardHangar,   lvlId: 'lvl-hangar', max: ' / 30' },
        { name: t.cardReb,      lvlId: 'lvl-reb' },
        { name: t.cardPolygon,  lvlId: 'lvl-polygon' },
        { name: t.cardHospital, lvlId: 'lvl-hospital' }
    ];
    cardTitles.forEach((h3, idx) => {
        const cfg = cardNames[idx];
        if (!cfg) return;
        const curLvl = document.getElementById(cfg.lvlId)?.textContent || '1';
        h3.innerHTML = `${cfg.name} (${t.lvlWord} <b id="${cfg.lvlId}">${curLvl}</b>${cfg.max || ''})`;
    });

    const hangarDesc = document.querySelector('#tab-base .buildings-grid .card:nth-child(5) p');
    if (hangarDesc) hangarDesc.textContent = t.cardHangarDesc;

    const hangarBtn = document.querySelector('#tab-base .buildings-grid .card:nth-child(5) .btn-action');
    if (hangarBtn) hangarBtn.textContent = t.btnOpenHangar;

    const setPin = (elId, icon, label, lvlId) => {
        const el = document.getElementById(elId);
        const l = document.getElementById(lvlId)?.textContent || '1';
        if (el) el.textContent = `${icon} ${label} ${l}`;
    };
    setPin('pin-text-hq', '🏢', t.pinHq, 'lvl-hq');
    setPin('pin-text-gen', '⚡', t.pinGen, 'lvl-gen');
    setPin('pin-text-reb', '📡', t.pinReb, 'lvl-reb');
    setPin('pin-text-factory', '⚙️', t.pinMetal, 'lvl-factory');
    setPin('pin-text-plastic', '🧱', t.pinPlastic, 'lvl-plastic');
    setPin('pin-text-hangar', '🛸', t.pinHangar, 'lvl-hangar');
    setPin('pin-text-polygon', '🎯', t.pinPolygon, 'lvl-polygon');
    setPin('pin-text-hospital', '🏥', t.pinHospital, 'lvl-hospital');
}

window.addEventListener('DOMContentLoaded', () => {
    applyLanguage();
});
