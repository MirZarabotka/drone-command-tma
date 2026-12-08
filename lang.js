<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Drone Fighters</title>
    <link rel="icon" href="image/scout.png">
    <link rel="stylesheet" href="style.css?v=16">
    <script src="https://telegram.org"></script>
    <script src="https://unpkg.com"></script>
    <style>
        .base-3d-viewport {
            aspect-ratio: 1 / 1;
            height: auto !important;
            min-height: 330px;
            max-height: 440px;
            background: #070d14;
        }
        .base-3d-bg {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .map-pin {
            transform: translate(-50%, -100%);
            padding: 4px 9px !important;
            font-size: 10.5px !important;
            white-space: nowrap;
            z-index: 12;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.9);
            position: absolute;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            border-radius: 12px;
        }
        .map-pin::after {
            content: '';
            position: absolute;
            bottom: -6px;
            left: 50%;
            transform: translateX(-50%);
            border-width: 6px 5px 0 5px;
            border-style: solid;
            border-color: currentColor transparent transparent transparent;
        }
        .geo-dot {
            position: absolute;
            bottom: -13px;
            left: 50%;
            transform: translateX(-50%);
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: currentColor;
            box-shadow: 0 0 8px currentColor, 0 0 0 3px rgba(0, 0, 0, 0.65);
            pointer-events: none;
        }
        .map-pin.metal { border-color: #f97316; color: #fdba74; }
        .map-pin.plastic { border-color: #38bdf8; color: #7dd3fc; }
        .map-pin.hangar { border-color: #facc15; color: #fef08a; }
        .map-pin.hospital { border-color: #4ade80; color: #bbf7d0; }
        .map-pin.polygon { border-color: #c084fc; color: #e9d5ff; }
        .map-pin.energy-pin { border-color: #22d3ee; color: #a5f3fc; }

        .collect-bubble {
            transform: translate(-50%, -50%);
            padding: 3px 7px !important;
            font-size: 10px !important;
            z-index: 14;
        }
        .collect-bubble.plastic {
            background: rgba(2, 132, 199, 0.92);
            border: 1px solid #38bdf8;
            color: #fff;
        }
        .upg-bonus-box {
            background: rgba(0, 255, 136, 0.08);
            border: 1px solid rgba(0, 255, 136, 0.45);
            border-radius: 8px;
            padding: 8px 10px;
            margin-bottom: 10px;
            text-align: left;
            font-size: 12.5px;
        }
        .upg-bonus-val {
            color: #00ff88;
            font-weight: bold;
            font-size: 13.5px;
            margin-top: 3px;
        }
        .upg-cost-list {
            display: flex;
            flex-direction: column;
            gap: 6px;
            margin-top: 6px;
        }
        .upg-cost-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #111822;
            padding: 6px 10px;
            border-radius: 6px;
            border: 1px solid #1f2d3d;
            font-size: 12.5px;
        }
        .upg-cost-row.lack {
            border-color: #ef4444;
            color: #fca5a5;
        }
    </style>
</head>
<body>

    <header class="top-header">
        <div class="user-profile-row">
            <div class="profile-card-pill" onclick="openLoginModal()">
                <img id="user-avatar-img" src="image/scout.png" alt="Avatar" class="user-avatar">
                <div class="user-name-wrap">
                    <b id="player-login">user_0000001</b>
                    <span class="lvl-badge">LVL <span id="player-level">2</span></span>
                    <span style="font-size: 11px;">✏️</span>
                </div>
            </div>
            <div class="header-actions">
                <select id="header-lang-select" onchange="setLanguage(this.value)" class="lang-btn-pill" style="cursor: pointer;">
                    <option value="uk">🇺🇦 UA</option>
                    <option value="ru">🇷🇺 RU</option>
                    <option value="en">🇬🇧 EN</option>
                    <option value="ar">🇸🇦 AR</option>
                    <option value="tr">🇹🇷 TR</option>
                    <option value="fr">🇫🇷 FR</option>
                    <option value="es">🇪🇸 ES</option>
                    <option value="it">🇮🇹 IT</option>
                    <option value="pt">🇧🇷 PT</option>
                </select>
                <button id="custom-ton-btn" onclick="connectWalletManual()" class="btn-ton-small">
                    💎 TON
                </button>
            </div>
        </div>

        <div class="combat-stats-row">
            <div class="stat-pill defense">
                🛡️ Захист (РЕБ): <b id="stat-defense">125</b> МВт
            </div>
            <div class="stat-pill attack">
                ⚔️ Атака (БПЛА): <b id="stat-attack">60</b> ур.
            </div>
        </div>

        <div class="resources-row" style="flex-wrap: wrap; gap: 4px;">
            <div class="res-item" title="Енергія">
                ⚡ <span id="res-energy">100</span> <small id="rate-energy">(+5/хв)</small>
            </div>
            <div class="res-item" title="Метал (Шестерні)">
                ⚙️ <span id="res-composite">50</span> <small id="rate-composite">(+2/хв)</small>
            </div>
            <div class="res-item" title="Пластик (Полімери)">
                🧱 <span id="res-plastic">40</span> <small id="rate-plastic">(+3/хв)</small>
            </div>
            <div class="res-item war-points" title="Бойові Очки">
                🎖️ <span id="res-bo">0</span> BO
            </div>
        </div>
    </header>

    <div class="season-banner" onclick="window.location.href='pool.html'" style="cursor: pointer;">
        <span>🏆 ПУЛ СЕЗОНУ: <b id="season-pool">1 450.00 TON</b> ℹ️</span>
        <span>⏳ Фінал: <b>58д 14г</b> ➔</span>
    </div>

    <main id="app-content">
        <div id="base-alert-container"></div>
        <div id="active-missions-container"></div>

        <section id="tab-base" class="tab-section active">
            <div class="section-header">
                <h2>🛡️ ПІДЗЕМНИЙ ШТАБ</h2>
                <span class="badge" id="faction-badge">Корпус: Не обрано</span>
            </div>

            <div class="base-3d-viewport">
                <img src="image/base_bg.png" onerror="this.style.display='none'" alt="3D Base" class="base-3d-bg">

                <!-- 1. Штаб -->
                <button id="pin-btn-hq" class="map-pin" style="top: 25%; left: 26%;" onclick="openSmartUpgrade('hq')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-hq">🏢 Штаб 1</span>
                    <span class="geo-dot"></span>
                </button>

                <!-- 2. Генератор енергії -->
                <button id="pin-btn-gen" class="map-pin energy-pin" style="top: 17%; left: 66%;" onclick="openSmartUpgrade('gen')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-gen">⚡ ТЕС 1</span>
                    <span class="geo-dot"></span>
                </button>
                <button id="bubble-collect-energy" class="collect-bubble" style="top: 24%; left: 66%;" onclick="collectResource('energy')">
                    ⚡ +<span id="stored-energy-pin">0</span>
                </button>

                <!-- 3. Купол РЕБ -->
                <button id="pin-btn-reb" class="map-pin reb" style="top: 33%; left: 77%;" onclick="openSmartUpgrade('reb')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-reb">📡 РЕБ 1</span>
                    <span class="geo-dot"></span>
                </button>

                <!-- 4. Завод Металу -->
                <button id="pin-btn-factory" class="map-pin metal" style="top: 44%; left: 47%;" onclick="openSmartUpgrade('factory')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-factory">⚙️ Метал 1</span>
                    <span class="geo-dot"></span>
                </button>
                <button id="bubble-collect-comp" class="collect-bubble comp" style="top: 50%; left: 47%;" onclick="collectResource('composite')">
                    ⚙️ +<span id="stored-comp-pin">0</span>
                </button>

                <!-- 5. Цех Пластику -->
                <button id="pin-btn-plastic" class="map-pin plastic" style="top: 57%; left: 61%;" onclick="openSmartUpgrade('plastic')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-plastic">🧱 Пластик 1</span>
                    <span class="geo-dot"></span>
                </button>
                <button id="bubble-collect-plastic" class="collect-bubble plastic" style="top: 63%; left: 61%;" onclick="collectPlasticResource()">
                    🧱 +<span id="stored-plastic-pin">0</span>
                </button>

                <!-- 6. База Дронів / Ангар -->
                <button id="pin-btn-hangar" class="map-pin hangar" style="top: 66%; left: 26%;" onclick="window.location.href='angar.html'">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-hangar">🛸 Ангар 1</span>
                    <span class="geo-dot"></span>
                </button>

                <!-- 7. Полігон навчання пілотів -->
                <button id="pin-btn-polygon" class="map-pin polygon" style="top: 74%; left: 77%;" onclick="openSmartUpgrade('polygon')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-polygon">🎯 Полігон 1</span>
                    <span class="geo-dot"></span>
                </button>

                <!-- 8. Лікарня / Медблок -->
                <button id="pin-btn-hospital" class="map-pin hospital" style="top: 85%; left: 48%;" onclick="openSmartUpgrade('hospital')">
                    <span class="pin-pulse"></span>
                    <span id="pin-text-hospital">🏥 Лікарня 1</span>
                    <span class="geo-dot"></span>
                </button>
            </div>
            <div class="buildings-grid">
                <!-- 1. Штаб -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">🏢</span>
                        <div>
                            <h3>Командний Центр (Рівень <b id="lvl-hq">1</b>)</h3>
                            <p id="desc-hq">Слотів польоту: <b id="slots-hq">1</b></p>
                        </div>
                    </div>
                    <div id="actions-hq">
                        <button class="btn-upgrade" onclick="openSmartUpgrade('hq')">
                            Покращити (<span id="cost-hq">40</span> ⚙️)
                        </button>
                    </div>
                </div>

                <!-- 2. Генератор Енергії -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">🔋</span>
                        <div>
                            <h3>Генератор Енергії (Рівень <b id="lvl-gen">1</b>)</h3>
                            <p id="desc-gen">Видобуток: +<span id="prod-gen">5</span> ⚡/хв | Зібрано: <b id="stored-energy-card">0</b> ⚡</p>
                        </div>
                    </div>
                    <div id="actions-gen" class="btn-row">
                        <button class="btn-action" onclick="collectResource('energy')">⚡ Зібрати</button>
                        <button class="btn-upgrade" style="flex:1;" onclick="openSmartUpgrade('gen')">
                            Покращити (<span id="cost-gen">30</span> ⚙️)
                        </button>
                    </div>
                </div>

                <!-- 3. Завод Металу -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">⚙️</span>
                        <div>
                            <h3>Завод Металу (Рівень <b id="lvl-factory">1</b>)</h3>
                            <p id="desc-factory">Видобуток: +<span id="prod-factory">2</span> ⚙️/хв | Зібрано: <b id="stored-comp-card">0</b> ⚙️</p>
                        </div>
                    </div>
                    <div id="actions-factory" class="btn-row">
                        <button class="btn-action" onclick="collectResource('composite')">⚙️ Зібрати</button>
                        <button class="btn-upgrade" style="flex:1;" onclick="openSmartUpgrade('factory')">
                            Покращити (<span id="cost-factory">35</span> ⚡)
                        </button>
                    </div>
                </div>

                <!-- 4. Цех Пластику -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">🧱</span>
                        <div>
                            <h3>Цех Пластику (Рівень <b id="lvl-plastic">1</b>)</h3>
                            <p id="desc-plastic">Видобуток: +<span id="prod-plastic">3</span> 🧱/хв | Зібрано: <b id="stored-plastic-card">0</b> 🧱</p>
                        </div>
                    </div>
                    <div id="actions-plastic" class="btn-row">
                        <button class="btn-action" onclick="collectPlasticResource()">🧱 Зібрати</button>
                        <button class="btn-upgrade" style="flex:1;" onclick="openSmartUpgrade('plastic')">
                            Покращити (<span id="cost-plastic">30</span>⚡ <span id="cost-plastic-comp">20</span>⚙️)
                        </button>
                    </div>
                </div>

                <!-- 5. База Дронів (Ангар) -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">🛸</span>
                        <div>
                            <h3>База Дронів (Рівень <b id="lvl-hangar">1</b> / 30)</h3>
                            <p>Відкриває нові креслення БПЛА (30 видів)</p>
                        </div>
                    </div>
                    <div class="btn-row">
                        <button class="btn-action" style="width: 100%;" onclick="window.location.href='angar.html'">
                            🛸 Відкрити Ангар та Збірку
                        </button>
                    </div>
                </div>

                <!-- 6. Купол РЕБ -->
                <div class="card reb-card">
                    <div class="card-top">
                        <span class="icon">📡</span>
                        <div>
                            <h3>Станція РЕБ «Купол» (Рівень <b id="lvl-reb">1</b>)</h3>
                            <p id="desc-reb">Захист: <b id="power-reb">100</b>/<b id="max-power-reb">100</b> МВт</p>
                        </div>
                    </div>
                    <div id="actions-reb" class="btn-row">
                        <button class="btn-secondary" onclick="rechargeReb()">
                            ⚡ Зарядити (30 ⚡)
                        </button>
                        <button class="btn-upgrade" style="flex:1;" onclick="openSmartUpgrade('reb')">
                            Покращити (<span id="cost-reb">50</span>⚡ <span id="cost-reb-comp">20</span>⚙️)
                        </button>
                    </div>
                </div>

                <!-- 7. Полігон навчання пілотів -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">🎯</span>
                        <div>
                            <h3>Полігон Пілотів (Рівень <b id="lvl-polygon">1</b>)</h3>
                            <p id="desc-polygon">Місткість навчання: <b id="cap-polygon">5</b> пілотів (+<b id="bonus-polygon">5</b>% до атаки)</p>
                        </div>
                    </div>
                    <div id="actions-polygon">
                        <button class="btn-upgrade" style="width: 100%;" onclick="openSmartUpgrade('polygon')">
                            Покращити (<span id="cost-polygon">45</span>⚡ <span id="cost-polygon-plastic">25</span>🧱)
                        </button>
                    </div>
                </div>

                <!-- 8. Лікарня (Медблок) -->
                <div class="card">
                    <div class="card-top">
                        <span class="icon">🏥</span>
                        <div>
                            <h3>Військова Лікарня (Рівень <b id="lvl-hospital">1</b>)</h3>
                            <p id="desc-hospital">Місткість ремонту/відновлення: <b id="cap-hospital">10</b> дронів</p>
                        </div>
                    </div>
                    <div id="actions-hospital">
                        <button class="btn-upgrade" style="width: 100%;" onclick="openSmartUpgrade('hospital')">
                            Покращити (<span id="cost-hospital">40</span>⚡ <span id="cost-hospital-plastic">30</span>🧱)
                        </button>
                    </div>
                </div>
            </div>
        </section>
        <section id="tab-radar" class="tab-section">
            <div class="section-header">
                <h2>📡 РАДАР СЕКТОРУ</h2>
                <span class="badge">Туман війни</span>
            </div>
            <div id="radar-grid-container" class="buildings-grid"></div>
        </section>

        <section id="tab-shop" class="tab-section">
            <div class="section-header">
                <h2>🛒 ВІЙСЬКОВИЙ МАГАЗИН (TON)</h2>
                <span class="badge-ton">Оплата в TON</span>
            </div>
            <div id="shop-items-container" class="buildings-grid"></div>
        </section>

        <div class="combat-log" id="combat-log">
            <div class="log-entry">[СИСТЕМА] Тактичний планшет активовано. Усі 8 модулів бази онлайн.</div>
        </div>

    </main>

    <nav class="bottom-nav">
        <button class="nav-btn active" onclick="switchTab('base', this)">🛡️ База</button>
        <button class="nav-btn" onclick="window.location.href='angar.html'">🛸 Ангар</button>
        <button class="nav-btn" onclick="switchTab('radar', this)">📡 Радар</button>
        <button class="nav-btn" onclick="switchTab('shop', this)">🛒 Магазин</button>
    </nav>

    <div id="upgrade-modal" class="modal hidden">
        <div class="modal-content" style="max-width: 365px;">
            <h2 id="upg-modal-title" style="font-size: 16px; margin-bottom: 4px;">ПОКРАЩЕННЯ БУДІВЛІ</h2>
            <p id="upg-modal-desc" style="color: #7cc4fa; font-size: 13px; margin-bottom: 10px;">Рівень 1 ➔ 2</p>

            <div class="upg-bonus-box">
                <div style="font-size: 11px; color: #8b949e;" id="upg-bonus-label">📈 Характеристика після покращення:</div>
                <div class="upg-bonus-val" id="upg-bonus-value">Місткість: 10 ➔ 12 дронів (+2 дрона)</div>
            </div>

            <div style="background: #0a0e12; border: 1px solid #1f2d3d; border-radius: 8px; padding: 10px; margin-bottom: 14px; text-align: left;">
                <div style="font-size: 11.5px; color: #8b949e; margin-bottom: 4px;">📦 Буде списано ресурсів:</div>
                <div id="upg-modal-cost" class="upg-cost-list"></div>

                <div style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed #1f2d3d; display: flex; justify-content: space-between; font-size: 13px;">
                    <span style="color: #e6edf3;">⏱️ Час покращення:</span>
                    <b id="upg-modal-time" style="color: #ffcc00;">2 хв 00 с</b>
                </div>
            </div>

            <div class="btn-row">
                <button class="btn-secondary" onclick="document.getElementById('upgrade-modal').classList.add('hidden')">Скасувати</button>
                <button id="btn-confirm-upg" class="btn-action" onclick="confirmSmartUpgrade()">🔨 Почати</button>
            </div>
        </div>
    </div>
    <div id="welcome-modal" class="modal hidden">
        <div class="modal-content" style="max-width: 390px;">
            <div style="margin-bottom: 14px;">
                <label style="font-size: 11px; color: #8b949e; display: block; margin-bottom: 5px;">🌐 Language / Мова:</label>
                <select id="welcome-lang-select" onchange="setLanguage(this.value)" style="width: 100%; padding: 9px; background: #0a0e12; color: #00ff88; border: 1px solid #00ff88; border-radius: 6px; font-size: 14px; font-weight: bold;">
                    <option value="uk">🇺🇦 Українська</option>
                    <option value="ru">🇷🇺 Русский</option>
                    <option value="en">🇬🇧 English</option>
                    <option value="ar">🇸🇦 العربية (Arabic)</option>
                    <option value="tr">🇹🇷 Türkçe</option>
                    <option value="fr">🇫🇷 Français</option>
                    <option value="es">🇪🇸 Español</option>
                    <option value="it">🇮🇹 Italiano</option>
                    <option value="pt">🇧🇷 Português (Brasil)</option>
                </select>
            </div>
            <h2 id="txt-welcome-title" style="font-size: 17px; margin-bottom: 4px;">ЛАСКАВО ПРОСИМО В DRONE FIGHTERS</h2>
            <p id="txt-welcome-sub" style="color: #7cc4fa; font-weight: bold; margin-bottom: 10px;">Тактична онлайн-стратегія на блокчейні TON</p>
            <div style="background: #0a0e12; border: 1px solid #1f2d3d; border-radius: 8px; padding: 12px; margin-bottom: 16px; text-align: left;">
                <p id="txt-welcome-desc" style="color: #e6edf3; font-size: 12px; line-height: 1.5; margin: 0;">
                    Розвивайте підземний штаб, збирайте ударні та розвідувальні БПЛА, пробивайте ворожий РЕБ та заробляйте Бойові Очки (BO). Наприкінці 60-денного сезону весь призовий пул TON розподіляється між гравцями за кількістю набраних очок!
                </p>
            </div>
            <button id="btn-start-briefing" class="btn-action" style="width: 100%; padding: 12px; font-size: 14px;" onclick="proceedToCorpsSelection()">
                Обрати свій корпус ➔
            </button>
        </div>
    </div>

    <div id="faction-modal" class="modal hidden">
        <div class="modal-content" style="max-width: 400px; max-height: 92vh; overflow-y: auto; text-align: left;">
            <h2 id="txt-corps-title" style="text-align: center;">ОБЕРІТЬ СВІЙ КОРПУС</h2>
            <p id="txt-corps-sub" style="text-align: center; margin-bottom: 12px;">Кожен корпус має 2 унікальні здібності та стартовий набір:</p>
            <button class="corps-card phantom" onclick="selectFaction('Фантом')">
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                    <b id="txt-phantom-name" style="font-size: 15px; color:#38bdf8;">👻 КОРПУС «ФАНТОМ»</b>
                    <span id="txt-phantom-tag" class="badge" style="color:#38bdf8; border-color:#0098EA;">Розвідка / Стелс</span>
                </div>
                <small style="color:#e6edf3; line-height:1.4;">
                    • <span id="txt-phantom-s1">Скіл «Глибокий радар»: +30% до потужності сигналу розвідників.</span><br>
                    • <span id="txt-phantom-s2">Скіл «Форсаж двигунів»: розвідка квадратів на 25% швидша.</span><br>
                    • <b id="txt-phantom-bonus" style="color:#00ff88;">Бонус на старті: +2 розвідники «Око» в ангар.</b>
                </small>
            </button>
            <button class="corps-card hammer" onclick="selectFaction('Молот')">
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                    <b id="txt-hammer-name" style="font-size: 15px; color:#f87171;">🔨 КОРПУС «МОЛОТ»</b>
                    <span id="txt-hammer-tag" class="badge" style="color:#f87171; border-color:#ef4444;">Штурм / Атака</span>
                </div>
                <small style="color:#e6edf3; line-height:1.4;">
                    • <span id="txt-hammer-s1">Скіл «Пробивний заряд»: +25% до урону дронів та пробиття РЕБ.</span><br>
                    • <span id="txt-hammer-s2">Скіл «Трофейник»: +25% більше награбованого Металу ⚙️.</span><br>
                    • <b id="txt-hammer-bonus" style="color:#00ff88;">Бонус на старті: +1 ударний FPV «Шершень».</b>
                </small>
            </button>
            <button class="corps-card shield" onclick="selectFaction('Щит')" style="margin-bottom: 0;">
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                    <b id="txt-shield-name" style="font-size: 15px; color:#c084fc;">🛡️ КОРПУС «ЩИТ»</b>
                    <span id="txt-shield-tag" class="badge" style="color:#c084fc; border-color:#a855f7;">Оборона / Економіка</span>
                </div>
                <small style="color:#e6edf3; line-height:1.4;">
                    • <span id="txt-shield-s1">Скіл «Енергокупол»: +25% до потужності захисту РЕБ бази.</span><br>
                    • <span id="txt-shield-s2">Скіл «Промисловість»: +20% до видобутку ресурсів.</span><br>
                    • <b id="txt-shield-bonus" style="color:#00ff88;">Бонус на старті: +100 Металу ⚙️ на розбудову бази.</b>
                </small>
            </button>
        </div>
    </div>

    <div id="login-modal" class="modal hidden">
        <div class="modal-content">
            <h2>ЗМІНА ПОЗИВНОГО</h2>
            <p>Введіть новий логін (від 3 до 16 символів):</p>
            <input type="text" id="new-login-input" maxlength="16" placeholder="Наприклад: Ghost_UA" style="width: 100%; padding: 10px; margin-bottom: 12px; background: #0a0e12; border: 1px solid #00ff88; color: #fff; border-radius: 6px; font-size: 14px;">
            <div class="btn-row">
                <button class="btn-secondary" onclick="document.getElementById('login-modal').classList.add('hidden')">Скасувати</button>
                <button class="btn-action" onclick="saveNewLogin()">Зберегти</button>
            </div>
        </div>
    </div>

    <script src="lang.js?v=17"></script>
    <script src="shop.js?v=16"></script>
    <script src="game.js?v=16"></script>
    <script src="radar.js?v=16"></script>
    <script>
        const EXT_KEY = 'df_base_ext_v1';
        let pendingUpgType = null;

        function loadExtState() {
            try {
                const raw = localStorage.getItem(EXT_KEY);
                if (raw) return JSON.parse(raw);
            } catch (e) {}
            return {
                plastic: 40,
                storedPlastic: 0,
                lastTick: Date.now(),
                levels: { plastic: 1, polygon: 1, hospital: 1 },
                timers: { plastic: 0, polygon: 0, hospital: 0 }
            };
        }

        function saveExtState(st) {
            localStorage.setItem(EXT_KEY, JSON.stringify(st));
        }

        let extState = loadExtState();

        function formatUpgTime(sec) {
            sec = Math.max(0, Math.ceil(sec));
            const h = Math.floor(sec / 3600);
            const m = Math.floor((sec % 3600) / 60);
            const s = sec % 60;
            if (h > 0) return `${h} год ${m} хв ${s} с`;
            if (m > 0) return `${m} хв ${s} с`;
            return `${s} с`;
        }

        function getCurrentResources() {
            const en = Number(document.getElementById('res-energy')?.textContent || 0);
            const comp = Number(document.getElementById('res-composite')?.textContent || 0);
            const pl = Math.floor(extState.plastic);
            return { energy: en, composite: comp, plastic: pl };
        }

        function spendFromGame(enCost, compCost, plCost) {
            if (plCost > 0) {
                extState.plastic = Math.max(0, extState.plastic - plCost);
                saveExtState(extState);
            }
            if (typeof state !== 'undefined' && state) {
                state.energy = Math.max(0, (state.energy || 0) - enCost);
                state.composite = Math.max(0, (state.composite || 0) - compCost);
                if (typeof saveGame === 'function') saveGame();
                if (typeof updateUI === 'function') updateUI();
            } else {
                const curEn = Math.max(0, Number(document.getElementById('res-energy')?.textContent || 0) - enCost);
                const curComp = Math.max(0, Number(document.getElementById('res-composite')?.textContent || 0) - compCost);
                localStorage.setItem('df_energy', String(curEn));
                localStorage.setItem('df_composite', String(curComp));
                document.getElementById('res-energy').textContent = curEn;
                document.getElementById('res-composite').textContent = curComp;
            }
        }

        function getBuildingUpgradeInfo(type) {
            const getLvl = (id, fallback) => Number(document.getElementById(id)?.textContent || fallback || 1);

            const hqLvl = getLvl('lvl-hq', 1);
            const genLvl = getLvl('lvl-gen', 1);
            const facLvl = getLvl('lvl-factory', 1);
            const rebLvl = getLvl('lvl-reb', 1);
            const plLvl = extState.levels.plastic || 1;
            const polyLvl = extState.levels.polygon || 1;
            const hospLvl = extState.levels.hospital || 1;

            const configs = {
                hq: {
                    title: '🏢 Командний Центр (Штаб)',
                    lvl: hqLvl,
                    statLabel: 'Слоти одночасних вильотів БПЛА:',
                    statCompare: `${hqLvl} ➔ ${hqLvl + 1} слотів (+1 слот)`,
                    en: Math.round(25 * Math.pow(1.35, hqLvl - 1)),
                    comp: Math.round(40 * Math.pow(1.35, hqLvl - 1)),
                    plastic: Math.round(20 * Math.pow(1.32, hqLvl - 1)),
                    sec: Math.round(60 * Math.pow(1.35, hqLvl - 1))
                },
                gen: {
                    title: '⚡ Генератор Енергії (ТЕС)',
                    lvl: genLvl,
                    statLabel: 'Видобуток Енергії за хвилину:',
                    statCompare: `${genLvl * 5} ➔ ${(genLvl + 1) * 5} ⚡/хв (+5 ⚡/хв)`,
                    en: Math.round(15 * Math.pow(1.32, genLvl - 1)),
                    comp: Math.round(30 * Math.pow(1.35, genLvl - 1)),
                    plastic: Math.round(15 * Math.pow(1.30, genLvl - 1)),
                    sec: Math.round(45 * Math.pow(1.32, genLvl - 1))
                },
                factory: {
                    title: '⚙️ Завод Металу (Шестерні)',
                    lvl: facLvl,
                    statLabel: 'Виробництво Металу за хвилину:',
                    statCompare: `${facLvl * 2} ➔ ${(facLvl + 1) * 2} ⚙️/хв (+2 ⚙️/хв)`,
                    en: Math.round(35 * Math.pow(1.35, facLvl - 1)),
                    comp: Math.round(20 * Math.pow(1.32, facLvl - 1)),
                    plastic: Math.round(15 * Math.pow(1.30, facLvl - 1)),
                    sec: Math.round(50 * Math.pow(1.32, facLvl - 1))
                },
                plastic: {
                    title: '🧱 Цех Пластику (Полімери)',
                    lvl: plLvl,
                    statLabel: 'Виробництво Пластику за хвилину:',
                    statCompare: `${2 + plLvl} ➔ ${2 + plLvl + 1} 🧱/хв (+1 🧱/хв)`,
                    en: Math.round(30 * Math.pow(1.34, plLvl - 1)),
                    comp: Math.round(20 * Math.pow(1.34, plLvl - 1)),
                    plastic: Math.round(10 * Math.pow(1.28, plLvl - 1)),
                    sec: Math.round(45 * Math.pow(1.32, plLvl - 1))
                },
                reb: {
                    title: '📡 Станція РЕБ «Купол»',
                    lvl: rebLvl,
                    statLabel: 'Потужність захисту бази РЕБ:',
                    statCompare: `${rebLvl * 100} ➔ ${(rebLvl + 1) * 100} МВт (+100 МВт)`,
                    en: Math.round(50 * Math.pow(1.36, rebLvl - 1)),
                    comp: Math.round(25 * Math.pow(1.36, rebLvl - 1)),
                    plastic: Math.round(25 * Math.pow(1.34, rebLvl - 1)),
                    sec: Math.round(70 * Math.pow(1.35, rebLvl - 1))
                },
                polygon: {
                    title: '🎯 Полігон Пілотів БПЛА',
                    lvl: polyLvl,
                    statLabel: 'Місткість навчання та бонус атаки:',
                    statCompare: `${3 + polyLvl * 2} ➔ ${3 + (polyLvl + 1) * 2} пілотів (+2 пілоти, +5% атаки)`,
                    en: Math.round(45 * Math.pow(1.35, polyLvl - 1)),
                    comp: Math.round(20 * Math.pow(1.32, polyLvl - 1)),
                    plastic: Math.round(25 * Math.pow(1.35, polyLvl - 1)),
                    sec: Math.round(65 * Math.pow(1.34, polyLvl - 1))
                },
                hospital: {
                    title: '🏥 Військова Лікарня',
                    lvl: hospLvl,
                    statLabel: 'Місткість ремонту та відновлення:',
                    statCompare: `${8 + hospLvl * 2} ➔ ${8 + (hospLvl + 1) * 2} дронів (+2 дрона)`,
                    en: Math.round(40 * Math.pow(1.35, hospLvl - 1)),
                    comp: Math.round(20 * Math.pow(1.32, hospLvl - 1)),
                    plastic: Math.round(30 * Math.pow(1.35, hospLvl - 1)),
                    sec: Math.round(60 * Math.pow(1.34, hospLvl - 1))
                }
            };
            return configs[type];
        }
        function openSmartUpgrade(type) {
            const info = getBuildingUpgradeInfo(type);
            if (!info) return;
            pendingUpgType = type;

            const langCode = localStorage.getItem('drone_cmd_lang') || 'uk';
            const tr = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[langCode]) || {};

            const res = getCurrentResources();
            const lackEn = res.energy < info.en;
            const lackComp = res.composite < info.comp;
            const lackPl = res.plastic < info.plastic;
            const canBuild = !lackEn && !lackComp && !lackPl;

            document.getElementById('upg-modal-title').textContent = info.title;
            document.getElementById('upg-modal-desc').innerHTML = `${tr.lvlWord || 'Рівень'}: <b>${info.lvl} ➔ ${info.lvl + 1}</b>`;

            document.getElementById('upg-bonus-label').textContent = info.statLabel;
            document.getElementById('upg-bonus-value').textContent = info.statCompare;

            document.getElementById('upg-modal-cost').innerHTML = `
                <div class="upg-cost-row ${lackEn ? 'lack' : ''}">
                    <span>⚡ ${tr.pinGen || 'Енергія'}:</span>
                    <b>${info.en} ⚡ <small>(${res.energy})</small></b>
                </div>
                <div class="upg-cost-row ${lackComp ? 'lack' : ''}">
                    <span>⚙️ ${tr.pinMetal || 'Метал'}:</span>
                    <b>${info.comp} ⚙️ <small>(${res.composite})</small></b>
                </div>
                <div class="upg-cost-row ${lackPl ? 'lack' : ''}">
                    <span>🧱 ${tr.pinPlastic || 'Пластик'}:</span>
                    <b>${info.plastic} 🧱 <small>(${res.plastic})</small></b>
                </div>
            `;

            document.getElementById('upg-modal-time').textContent = formatUpgTime(info.sec);

            const confirmBtn = document.getElementById('btn-confirm-upg');
            confirmBtn.disabled = !canBuild;
            confirmBtn.textContent = canBuild ? (tr.btnStartUpg || '🔨 Почати покращення') : (tr.btnNoRes || '❌ Не вистачає ресурсів');

            document.getElementById('upgrade-modal').classList.remove('hidden');
        }

        function confirmSmartUpgrade() {
            if (!pendingUpgType) return;
            const info = getBuildingUpgradeInfo(pendingUpgType);
            const res = getCurrentResources();

            if (res.energy < info.en || res.composite < info.comp || res.plastic < info.plastic) return;

            document.getElementById('upgrade-modal').classList.add('hidden');

            if (['plastic', 'polygon', 'hospital'].includes(pendingUpgType)) {
                if (extState.timers[pendingUpgType] > Date.now()) return;
                spendFromGame(info.en, info.comp, info.plastic);
                extState.timers[pendingUpgType] = Date.now() + info.sec * 1000;
                saveExtState(extState);
                syncExtendedUI();
                return;
            }

            spendFromGame(0, 0, info.plastic);
            if (typeof window.selectedBuildingToUpgrade !== 'undefined') {
                window.selectedBuildingToUpgrade = pendingUpgType;
            }
            if (typeof confirmStartUpgrade === 'function') {
                confirmStartUpgrade();
            }
        }

        function collectPlasticResource() {
            const gain = Math.floor(extState.storedPlastic);
            if (gain <= 0) return;
            extState.plastic += gain;
            extState.storedPlastic = 0;
            saveExtState(extState);
            syncExtendedUI();
        }

        function updatePinTextSafe(elId, text) {
            const el = document.getElementById(elId);
            if (el && el.textContent !== text) {
                el.textContent = text;
            }
        }

        function syncExtendedUI() {
            const now = Date.now();
            const dtMin = Math.max(0, (now - extState.lastTick) / 60000);
            extState.lastTick = now;

            const langCode = localStorage.getItem('drone_cmd_lang') || 'uk';
            const tr = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[langCode]) || {};

            const plLvl = extState.levels.plastic || 1;
            const plRate = 2 + plLvl;
            const maxCap = plLvl * 60;
            extState.storedPlastic = Math.min(maxCap, (extState.storedPlastic || 0) + plRate * dtMin);

            for (const key of ['plastic', 'polygon', 'hospital']) {
                if (extState.timers[key] > 0 && now >= extState.timers[key]) {
                    extState.timers[key] = 0;
                    extState.levels[key] = (extState.levels[key] || 1) + 1;
                }
            }
            saveExtState(extState);

            document.getElementById('res-plastic').textContent = Math.floor(extState.plastic);
            document.getElementById('rate-plastic').textContent = `(+${plRate}/хв)`;

            const storedPl = Math.floor(extState.storedPlastic);
            document.getElementById('stored-plastic-pin').textContent = storedPl;
            document.getElementById('stored-plastic-card').textContent = storedPl;

            // Переклад усіх 8 табличок на карті бази
            const hqLvl = document.getElementById('lvl-hq')?.textContent || 1;
            const genLvl = document.getElementById('lvl-gen')?.textContent || 1;
            const rebLvl = document.getElementById('lvl-reb')?.textContent || 1;
            const facLvl = document.getElementById('lvl-factory')?.textContent || 1;

            updatePinTextSafe('pin-text-hq', `🏢 ${tr.pinHq || 'Штаб'} ${hqLvl}`);
            updatePinTextSafe('pin-text-gen', `⚡ ${tr.pinGen || 'ТЕС'} ${genLvl}`);
            updatePinTextSafe('pin-text-reb', `📡 ${tr.pinReb || 'РЕБ'} ${rebLvl}`);
            updatePinTextSafe('pin-text-factory', `⚙️ ${tr.pinMetal || 'Метал'} ${facLvl}`);
            updatePinTextSafe('pin-text-plastic', `🧱 ${tr.pinPlastic || 'Пластик'} ${extState.levels.plastic}`);
            updatePinTextSafe('pin-text-polygon', `🎯 ${tr.pinPolygon || 'Полігон'} ${extState.levels.polygon}`);
            updatePinTextSafe('pin-text-hospital', `🏥 ${tr.pinHospital || 'Лікарня'} ${extState.levels.hospital}`);

            try {
                const angarRaw = JSON.parse(localStorage.getItem('df_angar_v2') || '{}');
                const bLvl = angarRaw.baseLevel || 1;
                updatePinTextSafe('pin-text-hangar', `🛸 ${tr.pinHangar || 'Ангар'} ${bLvl}`);
                document.getElementById('lvl-hangar').textContent = bLvl;
            } catch (e) {}

            document.getElementById('lvl-plastic').textContent = extState.levels.plastic;
            document.getElementById('prod-plastic').textContent = plRate;

            const polyLvl = extState.levels.polygon || 1;
            document.getElementById('lvl-polygon').textContent = polyLvl;
            document.getElementById('cap-polygon').textContent = 3 + polyLvl * 2;
            document.getElementById('bonus-polygon').textContent = polyLvl * 5;

            const hospLvl = extState.levels.hospital || 1;
            document.getElementById('lvl-hospital').textContent = hospLvl;
            document.getElementById('cap-hospital').textContent = 8 + hospLvl * 2;

            for (const key of ['plastic', 'polygon', 'hospital']) {
                const actEl = document.getElementById(`actions-${key}`);
                if (!actEl) continue;
                const inf = getBuildingUpgradeInfo(key);
                if (extState.timers[key] > now) {
                    const left = formatUpgTime((extState.timers[key] - now) / 1000);
                    actEl.innerHTML = `<button class="btn-secondary" style="width:100%;" disabled>${tr.btnBuilding || '⏳ Будується...'} (${left})</button>`;
                } else if (key === 'plastic') {
                    actEl.innerHTML = `
                        <button class="btn-action" onclick="collectPlasticResource()">🧱 ${tr.btnCollect || 'Зібрати'}</button>
                        <button class="btn-upgrade" style="flex:1;" onclick="openSmartUpgrade('plastic')">
                            ${tr.btnUpgrade || 'Покращити'} (${inf.en}⚡ ${inf.comp}⚙️ ${inf.plastic}🧱)
                        </button>
                    `;
                } else {
                    actEl.innerHTML = `
                        <button class="btn-upgrade" style="width:100%;" onclick="openSmartUpgrade('${key}')">
                            ${tr.btnUpgrade || 'Покращити'} (${inf.en}⚡ ${inf.comp}⚙️ ${inf.plastic}🧱)
                        </button>
                    `;
                }
            }
        }

        window.addEventListener('DOMContentLoaded', () => {
            const targetTab = sessionStorage.getItem('open_tab_on_load');
            if (targetTab) {
                sessionStorage.removeItem('open_tab_on_load');
                const btns = document.querySelectorAll('.bottom-nav .nav-btn');
                const tabMap = { base: 0, radar: 2, shop: 3 };
                const btn = btns[tabMap[targetTab]];
                if (typeof switchTab === 'function' && btn) switchTab(targetTab, btn);
            }

            if (typeof window.updateUI === 'function') {
                const origUpdateUI = window.updateUI;
                window.updateUI = function() {
                    origUpdateUI.apply(this, arguments);
                    syncExtendedUI();
                };
            }

            syncExtendedUI();
            setInterval(syncExtendedUI, 1000);
        });
    </script>
</body>
</html>
