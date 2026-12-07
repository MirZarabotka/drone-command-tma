// =========================================================================
// ЧАСТИНА 1: ІНІЦІАЛІЗАЦІЯ, АВАТАР TELEGRAM, СТАН ГРАВЦЯ ТА ЗБІР РЕСУРСІВ
// =========================================================================

// ВСТАВТЕ СЮДИ ВАШУ СПРАВЖНЮ АДРЕСУ TON-ГАМАНЦЯ ДЛЯ ПРИЙОМУ ПЛАТЕЖІВ (починається з UQ або EQ)
const PROJECT_TON_WALLET = "UQApXpMl1_vHibi_H_pcCQ2wRZZHsoWQk60di6lxOx8YXOG7";

const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) {
    tg.expand();
}

function getInitialLogin() {
    let counter = parseInt(localStorage.getItem('drone_cmd_user_seq') || '0') + 1;
    localStorage.setItem('drone_cmd_user_seq', counter.toString());
    return 'user_' + String(counter).padStart(7, '0');
}

let gameState = JSON.parse(localStorage.getItem('drone_cmd_save')) || {
    login: getInitialLogin(),
    wallet: null,
    faction: null,
    energy: 100,
    composite: 50,
    storedEnergy: 0,
    storedComposite: 0,
    lastTickTime: Date.now(),
    bo: 0,
    rebDamage: 0,
    buildings: { hq: 1, gen: 1, factory: 1, reb: 1 },
    activeUpgrades: {},
    bonusProd: { energy: 0, composite: 0, reb: 0 },
    drones: { scout: 1, fpv: 0, fiber: 0 },
    scannedSectors: []
};

if (!gameState.login) gameState.login = getInitialLogin();
if (typeof gameState.rebDamage === 'undefined') gameState.rebDamage = 0;
if (typeof gameState.storedEnergy === 'undefined') gameState.storedEnergy = 0;
if (typeof gameState.storedComposite === 'undefined') gameState.storedComposite = 0;
if (!gameState.lastTickTime) gameState.lastTickTime = Date.now();
if (!gameState.activeUpgrades) gameState.activeUpgrades = {};

function saveGame() {
    gameState.lastTickTime = Date.now();
    localStorage.setItem('drone_cmd_save', JSON.stringify(gameState));
}

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
}

function loadTelegramAvatar() {
    const avatarEl = document.getElementById('user-avatar-img');
    const photoUrl = tg?.initDataUnsafe?.user?.photo_url;
    if (avatarEl && photoUrl) {
        avatarEl.src = photoUrl;
    }
}

function getProductionRates() {
    let energyRate = (gameState.buildings.gen * 5) + gameState.bonusProd.energy;
    let compRate = (gameState.buildings.factory * 2) + gameState.bonusProd.composite;
    if (gameState.faction === 'Щит') {
        energyRate = Math.floor(energyRate * 1.20);
        compRate = Math.floor(compRate * 1.20);
    }
    const maxEnergyCap = energyRate * 240;
    const maxCompCap = compRate * 240;
    return { energyRate, compRate, maxEnergyCap, maxCompCap };
}

function calculateOfflineProduction() {
    const now = Date.now();
    const elapsedMinutes = Math.max(0, (now - gameState.lastTickTime) / 60000);
    if (elapsedMinutes > 0) {
        const rates = getProductionRates();
        gameState.storedEnergy = Math.min(rates.maxEnergyCap, gameState.storedEnergy + (rates.energyRate * elapsedMinutes));
        gameState.storedComposite = Math.min(rates.maxCompCap, gameState.storedComposite + (rates.compRate * elapsedMinutes));
        gameState.lastTickTime = now;
    }
}

function collectResource(type) {
    if (type === 'energy') {
        const amount = Math.floor(gameState.storedEnergy);
        if (amount <= 0) {
            addLog(`[ТЕС] У накопичувачі ще порожньо.`);
            return;
        }
        gameState.energy += amount;
        gameState.storedEnergy -= amount;
        addLog(`[ЗБІР] Зібрано +${amount} ⚡ Енергії з Мікро-ТЕС!`);
    } else if (type === 'composite') {
        const amount = Math.floor(gameState.storedComposite);
        if (amount <= 0) {
            addLog(`[ЦЕХ] На складі майстерні ще порожньо.`);
            return;
        }
        gameState.composite += amount;
        gameState.storedComposite -= amount;
        addLog(`[ЗБІР] Зібрано +${amount} ⚙️ Композиту з Майстерні!`);
    }
    saveGame();
    updateUI();
}
// =========================================================================
// ЧАСТИНА 2: ПЕРЕВІРКА БЛОКЧЕЙНУ TON, ПОКРАЩЕННЯ БУДІВЕЛЬ ТА ПРИСКОРЕННЯ
// =========================================================================

let pendingUpgradeType = null;
let isPaymentProcessing = false;

// Перевірка реального надходження TON на гаманець проєкту через TonAPI
async function verifyTransactionOnChain(expectedAmountNano, minTimestampSec) {
    const apiBase = 'https://' + 'tonapi.io' + '/v2/blockchain/accounts/';
    const url = `${apiBase}${PROJECT_TON_WALLET}/transactions?limit=5`;

    for (let attempt = 1; attempt <= 15; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        try {
            const response = await fetch(url);
            if (!response.ok) continue;
            
            const data = await response.json();
            const txs = data.transactions || [];

            for (const tx of txs) {
                if (tx.success && tx.utime >= minTimestampSec - 15) {
                    const inMsg = tx.in_msg;
                    if (inMsg && inMsg.value) {
                        const receivedNano = BigInt(inMsg.value);
                        const expectedNano = BigInt(expectedAmountNano);
                        
                        if (receivedNano >= (expectedNano * 99n) / 100n) {
                            return true;
                        }
                    }
                }
            }
        } catch (err) {
            console.warn(`Спроба перевірки ${attempt} не вдалася:`, err);
        }
    }
    return false;
}

function getUpgradeSpecs(type) {
    const lvl = gameState.buildings[type];
    const durationSec = lvl * lvl * 60;
    const speedUpTon = Number((0.1 * lvl).toFixed(1));

    if (type === 'hq') {
        return { name: "Командний Центр", nextLvl: lvl + 1, costComp: lvl * 40, costEnergy: 0, costText: `${lvl * 40} ⚙️`, durationSec, speedUpTon };
    } else if (type === 'gen') {
        return { name: "Мікро-ТЕС", nextLvl: lvl + 1, costComp: lvl * 30, costEnergy: 0, costText: `${lvl * 30} ⚙️`, durationSec, speedUpTon };
    } else if (type === 'factory') {
        return { name: "Майстерня Композитів", nextLvl: lvl + 1, costComp: 0, costEnergy: lvl * 35, costText: `${lvl * 35} ⚡`, durationSec, speedUpTon };
    } else if (type === 'reb') {
        return { name: "Станція РЕБ «Купол»", nextLvl: lvl + 1, costComp: lvl * 20, costEnergy: lvl * 50, costText: `${lvl * 50} ⚡ + ${lvl * 20} ⚙️`, durationSec, speedUpTon };
    }
}

function formatBuildTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}г ${m}хв ${s}с`;
    return `${m}хв ${s < 10 ? '0' : ''}${s}с`;
}

function openUpgradeConfirm(type) {
    if (gameState.activeUpgrades[type]) {
        addLog(`[БУДІВНИЦТВО] Ця будівля вже покращується! Зачекайте завершення або прискорте за TON.`);
        return;
    }

    const specs = getUpgradeSpecs(type);
    pendingUpgradeType = type;

    setText('upg-modal-title', `ПОКРАЩЕННЯ: ${specs.name.toUpperCase()}`);
    setText('upg-modal-desc', `Підвищення з рівня ${specs.nextLvl - 1} до рівня ${specs.nextLvl}`);
    setText('upg-modal-cost', specs.costText);
    setText('upg-modal-time', formatBuildTime(specs.durationSec));

    document.getElementById('upgrade-modal').classList.remove('hidden');
}

function confirmStartUpgrade() {
    if (!pendingUpgradeType) return;
    const type = pendingUpgradeType;
    const specs = getUpgradeSpecs(type);

    if (gameState.composite < specs.costComp || gameState.energy < specs.costEnergy) {
        alert("Недостатньо ресурсів для початку будівництва!");
        document.getElementById('upgrade-modal').classList.add('hidden');
        return;
    }

    gameState.composite -= specs.costComp;
    gameState.energy -= specs.costEnergy;
    gameState.activeUpgrades[type] = {
        endTime: Date.now() + specs.durationSec * 1000,
        targetLvl: specs.nextLvl
    };

    document.getElementById('upgrade-modal').classList.add('hidden');
    addLog(`[БУДІВНИЦТВО] Розпочато покращення «${specs.name}» до рівня ${specs.nextLvl} (${formatBuildTime(specs.durationSec)}).`);
    saveGame();
    updateUI();
}

async function speedUpUpgradeWithTon(type) {
    if (isPaymentProcessing) return;

    const upg = gameState.activeUpgrades[type];
    if (!upg) return;

    if (!tonConnectUI || !tonConnectUI.connected) {
        await connectWalletManual();
        return;
    }

    if (PROJECT_TON_WALLET.includes("ВСТАВ_СЮДИ") || PROJECT_TON_WALLET.length < 30) {
        alert("Вкажіть адресу вашого TON-гаманця у файлі game.js (рядок 6)!");
        return;
    }

    isPaymentProcessing = true;
    const specs = getUpgradeSpecs(type);
    const amountNano = Math.floor(specs.speedUpTon * 1e9).toString();
    const beforeTxTime = Math.floor(Date.now() / 1000);

    const transaction = {
        validUntil: beforeTxTime + 300,
        messages: [{ address: PROJECT_TON_WALLET, amount: amountNano }]
    };

    try {
        addLog(`[TON] Підтвердіть переказ ${specs.speedUpTon} TON у вашому гаманці...`);
        const result = await tonConnectUI.sendTransaction(transaction);

        if (!result || !result.boc) {
            throw new Error("Не отримано підпис транзакції");
        }

        addLog(`⏳ [БЛОКЧЕЙН] Переказ відправлено! Очікування надходження монет на гаманець (до 45 с)...`);

        const isConfirmed = await verifyTransactionOnChain(amountNano, beforeTxTime);

        if (!isConfirmed) {
            addLog(`❌ [ПОМИЛКА] Монети не надійшли на гаманець проєкту. Прискорення не зараховано.`);
            return;
        }

        gameState.buildings[type] = upg.targetLvl;
        delete gameState.activeUpgrades[type];

        const currentPool = parseFloat(localStorage.getItem('drone_cmd_pool') || '1450.00');
        localStorage.setItem('drone_cmd_pool', (currentPool + specs.speedUpTon * 0.7).toFixed(2));

        addLog(`✅ [ПРИСКОРЕННЯ TON] Надходження підтверджено! «${specs.name}» покращено до рівня ${upg.targetLvl}!`);
        saveGame();
        updateUI();
    } catch (e) {
        addLog(`[TON] Прискорення скасовано в гаманці.`);
    } finally {
        isPaymentProcessing = false;
    }
}
// =========================================================================
// ЧАСТИНА 3: ПРОФІЛЬ, ПІДКЛЮЧЕННЯ TON CONNECT UI, КОРПУСИ ТА МАГАЗИН
// =========================================================================

let tonConnectUI = null;

function initTonConnect() {
    if (window.TON_CONNECT_UI && !tonConnectUI) {
        try {
            const manifestLink = 'https://' + 'mirzarabotka.github.io' + '/drone-command-tma/tonconnect-manifest.json';
            tonConnectUI = new TON_CONNECT_UI.TonConnectUI({
                manifestUrl: manifestLink
            });

            tonConnectUI.onStatusChange(wallet => {
                const btn = document.getElementById('custom-ton-btn');
                if (wallet) {
                    gameState.wallet = wallet.account.address;
                    if (btn) {
                        btn.innerText = "💎 Підключено";
                        btn.style.background = "#16a34a";
                    }
                    addLog(`[TON] Гаманець успішно підключено!`);
                } else {
                    gameState.wallet = null;
                    if (btn) {
                        btn.innerText = "💎 TON";
                        btn.style.background = "#0098EA";
                    }
                }
                saveGame();
            });
        } catch (e) {
            console.error("TON Connect init error:", e);
        }
    }
}

async function connectWalletManual() {
    if (!tonConnectUI) {
        initTonConnect();
    }
    if (!tonConnectUI) {
        alert("Модуль TON Connect завантажується, спробуйте ще раз через секунду.");
        return;
    }

    if (tonConnectUI.connected) {
        if (confirm("Відключити підключений TON-гаманець?")) {
            await tonConnectUI.disconnect();
        }
    } else {
        await tonConnectUI.openModal();
    }
}

function updateWalletButton() {
    initTonConnect();
}

function openLoginModal() {
    const modal = document.getElementById('login-modal');
    const input = document.getElementById('new-login-input');
    if (input) input.value = gameState.login;
    if (modal) modal.classList.remove('hidden');
}

function saveNewLogin() {
    const input = document.getElementById('new-login-input');
    if (!input) return;
    const cleaned = input.value.trim().replace(/[^a-zA-Z0-9а-яА-ЯіІїЇєЄ_-]/g, '');
    if (cleaned.length < 3 || cleaned.length > 16) {
        alert("Логін має містити від 3 до 16 символів.");
        return;
    }
    gameState.login = cleaned;
    document.getElementById('login-modal').classList.add('hidden');
    saveGame();
    updateUI();
    addLog(`[ПРОФІЛЬ] Позивний змінено на: ${gameState.login}`);
}

function getPlayerLevel() {
    const b = gameState.buildings;
    const buildingsSum = b.hq + b.gen + b.factory + b.reb;
    const bonusPoints = Math.floor((gameState.bonusProd.composite + gameState.bonusProd.energy) / 15) + Math.floor(gameState.bonusProd.reb / 150);
    return Math.max(1, Math.floor(buildingsSum / 2) + bonusPoints);
}

function selectFaction(name) {
    if (!gameState.faction) {
        if (name === 'Фантом') {
            gameState.drones.scout += 2;
            addLog(`[БОНУС] Отримано +2 розвідники «Око» за вибір корпусу «Фантом»!`);
        } else if (name === 'Молот') {
            gameState.drones.fpv += 1;
            addLog(`[БОНУС] Отримано +1 ударний FPV «Шершень» за вибір корпусу «Молот»!`);
        } else if (name === 'Щит') {
            gameState.composite += 100;
            addLog(`[БОНУС] Отримано +100 Композиту ⚙️ за вибір корпусу «Щит»!`);
        }
    }
    gameState.faction = name;
    const modal = document.getElementById('faction-modal');
    if (modal) modal.classList.add('hidden');
    addLog(`[ШТАБ] Ви приєдналися до корпусу «${name}».`);
    saveGame();
    updateUI();
}

function switchTab(tabName, btnElement) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById('tab-' + tabName);
    if (target) target.classList.add('active');

    if (btnElement) {
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }
}

function getCombatStats() {
    let maxDefense = (gameState.buildings.reb * 100) + gameState.bonusProd.reb;
    if (gameState.faction === 'Щит') maxDefense = Math.floor(maxDefense * 1.25);
    const currentDefense = Math.max(0, maxDefense - (gameState.rebDamage || 0));

    let attackPower = 50 + (gameState.buildings.hq * 10);
    if (gameState.faction === 'Молот') attackPower = Math.floor(attackPower * 1.2);
    return { currentDefense, maxDefense, attackPower };
}

function rechargeReb() {
    if ((gameState.rebDamage || 0) <= 0) {
        addLog(`[РЕБ] Станція РЕБ заряджена на 100%, відновлення не потрібне.`);
        return;
    }
    if (gameState.energy < 30) {
        addLog(`[ПОМИЛКА] Недостатньо Енергії (потрібно 30 ⚡) для зарядки РЕБ!`);
        return;
    }
    gameState.energy -= 30;
    const restored = Math.min(gameState.rebDamage, 100);
    gameState.rebDamage -= restored;
    addLog(`[РЕБ] Відновлено +${restored} МВт потужності захисту!`);
    saveGame();
    updateUI();
    if (typeof renderActiveOperations === 'function') renderActiveOperations();
}

function craftDrone(type, costComp, costEnergy) {
    if (gameState.composite < costComp || gameState.energy < costEnergy) {
        return alert("Не вистачає Енергії або Композиту для збірки!");
    }
    gameState.composite -= costComp;
    gameState.energy -= costEnergy;
    gameState.drones[type]++;
    addLog(`[АНГАР] Зібрано новий БПЛА (${type.toUpperCase()}).`);
    saveGame();
    updateUI();
}

async function buyShopItem(itemId) {
    if (isPaymentProcessing) return;

    const item = SHOP_CATALOG.find(i => i.id === itemId);
    if (!item) return;

    if (!tonConnectUI || !tonConnectUI.connected) {
        await connectWalletManual();
        return;
    }

    if (PROJECT_TON_WALLET.includes("ВСТАВ_СЮДИ") || PROJECT_TON_WALLET.length < 30) {
        alert("Вкажіть адресу вашого TON-гаманця у файлі game.js (рядок 6)!");
        return;
    }

    isPaymentProcessing = true;
    const amountNano = Math.floor(item.priceTon * 1e9).toString();
    const beforeTxTime = Math.floor(Date.now() / 1000);

    const transaction = {
        validUntil: beforeTxTime + 300,
        messages: [{ address: PROJECT_TON_WALLET, amount: amountNano }]
    };

    try {
        addLog(`[МАГАЗИН] Підтвердіть оплату ${item.priceTon} TON у вашому гаманці...`);
        const result = await tonConnectUI.sendTransaction(transaction);

        if (!result || !result.boc) {
            throw new Error("Не отримано підпис транзакції");
        }

        addLog(`⏳ [БЛОКЧЕЙН] Переказ відправлено! Перевіряємо надходження монет на гаманець (до 45 с)...`);

        const isConfirmed = await verifyTransactionOnChain(amountNano, beforeTxTime);

        if (!isConfirmed) {
            addLog(`❌ [МАГАЗИН] Монети не надійшли на гаманець проєкту. Товар не видано.`);
            return;
        }

        if (item.rewardType === 'fiber_drones') gameState.drones.fiber += item.rewardAmount;
        if (item.rewardType === 'factory_boost') {
            gameState.bonusProd.composite += 10;
            gameState.bonusProd.energy += 15;
        }
        if (item.rewardType === 'reb_power') gameState.bonusProd.reb += item.rewardAmount;
        if (item.rewardType === 'mega_factory') {
            gameState.bonusProd.composite += 35;
            gameState.drones.fiber += 1;
        }

        const currentPool = parseFloat(localStorage.getItem('drone_cmd_pool') || '1450.00');
        localStorage.setItem('drone_cmd_pool', (currentPool + item.priceTon * 0.7).toFixed(2));

        addLog(`✅ [МАГАЗИН] Монети отримано! Придбано: ${item.title}! (+${(item.priceTon * 0.7).toFixed(2)} TON у пул)`);
        saveGame();
        updateUI();
    } catch (e) {
        addLog(`❌ [МАГАЗИН] Оплату скасовано в гаманці.`);
    } finally {
        isPaymentProcessing = false;
    }
}
// =========================================================================
// ЧАСТИНА 4: ЖУРНАЛ, ОНОВЛЕННЯ ІНТЕРФЕЙСУ ТА ЩОСЕКУНДНИЙ ТАЙМЕР ГРИ
// =========================================================================

function addLog(text) {
    const logBox = document.getElementById('combat-log');
    if (!logBox) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    logBox.innerHTML = `<div class="log-entry"><b>[${time}]</b> ${text}</div>` + logBox.innerHTML;
}

function updateBuildingUIState(type) {
    const upg = gameState.activeUpgrades[type];
    const specs = getUpgradeSpecs(type);
    const actionsBox = document.getElementById(`actions-${type}`);
    const pinBtn = document.getElementById(`pin-btn-${type}`);
    const pinText = document.getElementById(`pin-text-${type}`);

    if (upg) {
        const leftSec = Math.max(0, Math.ceil((upg.endTime - Date.now()) / 1000));
        const timeStr = formatBuildTime(leftSec);

        if (pinBtn) pinBtn.classList.add('building-now');
        if (pinText) pinText.innerText = `⏳ ${timeStr}`;

        if (actionsBox) {
            actionsBox.innerHTML = `
                <button class="btn-ton" style="width:100%;" onclick="speedUpUpgradeWithTon('${type}')">
                    ⏳ Будується (${timeStr}) • ⚡ Прискорити за ${specs.speedUpTon} TON
                </button>
            `;
        }
    } else {
        if (pinBtn) pinBtn.classList.remove('building-now');
        if (pinText) {
            pinText.innerText = type === 'hq' ? `🏢 Штаб ${gameState.buildings.hq}` : `📡 РЕБ ${gameState.buildings.reb}`;
        }

        if (actionsBox) {
            if (type === 'hq') {
                actionsBox.innerHTML = `<button class="btn-upgrade" onclick="openUpgradeConfirm('hq')">Покращити (${specs.costText})</button>`;
            } else if (type === 'gen') {
                actionsBox.innerHTML = `
                    <button class="btn-action" onclick="collectResource('energy')">⚡ Зібрати</button>
                    <button class="btn-upgrade" style="flex:1;" onclick="openUpgradeConfirm('gen')">Покращити (${specs.costText})</button>
                `;
            } else if (type === 'factory') {
                actionsBox.innerHTML = `
                    <button class="btn-action" onclick="collectResource('composite')">⚙️ Зібрати</button>
                    <button class="btn-upgrade" style="flex:1;" onclick="openUpgradeConfirm('factory')">Покращити (${specs.costText})</button>
                `;
            } else if (type === 'reb') {
                actionsBox.innerHTML = `
                    <button class="btn-secondary" onclick="rechargeReb()">⚡ Зарядити (30 ⚡)</button>
                    <button class="btn-upgrade" style="flex:1;" onclick="openUpgradeConfirm('reb')">Покращити (${specs.costText})</button>
                `;
            }
        }
    }
}

function updateUI() {
    const rates = getProductionRates();
    const combat = getCombatStats();
    const poolTotal = parseFloat(localStorage.getItem('drone_cmd_pool') || '1450.00');

    setText('player-login', gameState.login);
    setText('player-level', getPlayerLevel());
    setText('season-pool', poolTotal.toFixed(2) + ' TON');

    setText('stat-defense', `${combat.currentDefense}/${combat.maxDefense}`);
    setText('stat-attack', combat.attackPower);

    setText('res-energy', Math.floor(gameState.energy));
    setText('res-composite', Math.floor(gameState.composite));
    setText('rate-energy', `(+${rates.energyRate}/хв)`);
    setText('rate-composite', `(+${rates.compRate}/хв)`);
    setText('res-bo', gameState.bo);

    const stEnergy = Math.floor(gameState.storedEnergy);
    const stComp = Math.floor(gameState.storedComposite);

    setText('stored-energy-pin', stEnergy);
    setText('stored-energy-card', stEnergy);
    setText('stored-comp-pin', stComp);
    setText('stored-comp-card', stComp);

    const bubbleEnergy = document.getElementById('bubble-collect-energy');
    if (bubbleEnergy) {
        if (gameState.storedEnergy >= rates.maxEnergyCap) bubbleEnergy.classList.add('full');
        else bubbleEnergy.classList.remove('full');
    }
    const bubbleComp = document.getElementById('bubble-collect-comp');
    if (bubbleComp) {
        if (gameState.storedComposite >= rates.maxCompCap) bubbleComp.classList.add('full');
        else bubbleComp.classList.remove('full');
    }

    setText('faction-badge', `Корпус: ${gameState.faction || 'Не обрано'}`);
    setText('lvl-hq', gameState.buildings.hq);
    setText('slots-hq', gameState.buildings.hq);
    setText('lvl-gen', gameState.buildings.gen);
    setText('prod-gen', rates.energyRate);
    setText('lvl-factory', gameState.buildings.factory);
    setText('prod-factory', rates.compRate);
    setText('lvl-reb', gameState.buildings.reb);
    setText('power-reb', combat.currentDefense);
    setText('max-power-reb', combat.maxDefense);

    ['hq', 'gen', 'factory', 'reb'].forEach(updateBuildingUIState);

    setText('count-scout', gameState.drones.scout);
    setText('count-fpv', gameState.drones.fpv);
    setText('count-fiber', gameState.drones.fiber);
}

setInterval(() => {
    const now = Date.now();
    const rates = getProductionRates();

    if (gameState.storedEnergy < rates.maxEnergyCap) {
        gameState.storedEnergy = Math.min(rates.maxEnergyCap, gameState.storedEnergy + (rates.energyRate / 60));
    }
    if (gameState.storedComposite < rates.maxCompCap) {
        gameState.storedComposite = Math.min(rates.maxCompCap, gameState.storedComposite + (rates.compRate / 60));
    }

    let upgradeCompleted = false;
    for (const type of ['hq', 'gen', 'factory', 'reb']) {
        const upg = gameState.activeUpgrades[type];
        if (upg && now >= upg.endTime) {
            gameState.buildings[type] = upg.targetLvl;
            delete gameState.activeUpgrades[type];
            addLog(`✅ [ГОТОВО] Покращення будівлі завершено (Рівень ${gameState.buildings[type]})!`);
            upgradeCompleted = true;
        }
    }

    if (upgradeCompleted) saveGame();
    updateUI();
}, 1000);

setInterval(saveGame, 10000);

document.addEventListener('DOMContentLoaded', () => {
    loadTelegramAvatar();
    calculateOfflineProduction();
    updateWalletButton();
    if (typeof applyLanguage === 'function') applyLanguage();

    if (!gameState.faction) {
        const welcome = document.getElementById('welcome-modal');
        if (welcome) welcome.classList.remove('hidden');
    }
    if (typeof renderShop === 'function') renderShop();
    if (typeof renderRadar === 'function') renderRadar();
    updateUI();
});
