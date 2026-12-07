// =========================================================================
// ЧАСТИНА 1: ІНІЦІАЛІЗАЦІЯ, СТАН ГРАВЦЯ, 4-ГОДИННИЙ ЛІМІТ ТА ЗБІР РЕСУРСІВ
// =========================================================================

// ВСТАВТЕ СЮДИ АДРЕСУ ВАШОГО TON-ГАМАНЦЯ ДЛЯ ПРИЙОМУ ПЛАТЕЖІВ
const PROJECT_TON_WALLET = "UQB_ВАШ_ГАМАНЕЦЬ_TON_ТУТ";

const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) {
    tg.expand();
}

function getInitialLogin() {
    let counter = parseInt(localStorage.getItem('drone_cmd_user_seq') || '0') + 1;
    localStorage.setItem('drone_cmd_user_seq', counter.toString());
    return 'user_' + String(counter).padStart(7, '0');
}

// Стан гравця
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
    buildings: {
        hq: 1,
        gen: 1,
        factory: 1,
        reb: 1
    },
    bonusProd: {
        energy: 0,
        composite: 0,
        reb: 0
    },
    drones: {
        scout: 1,
        fpv: 0,
        fiber: 0
    },
    scannedSectors: []
};

if (!gameState.login) gameState.login = getInitialLogin();
if (typeof gameState.rebDamage === 'undefined') gameState.rebDamage = 0;
if (typeof gameState.storedEnergy === 'undefined') gameState.storedEnergy = 0;
if (typeof gameState.storedComposite === 'undefined') gameState.storedComposite = 0;
if (!gameState.lastTickTime) gameState.lastTickTime = Date.now();

function saveGame() {
    gameState.lastTickTime = Date.now();
    localStorage.setItem('drone_cmd_save', JSON.stringify(gameState));
}

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
}

// Розрахунок швидкості видобутку за хвилину та 4-годинного ліміту складу (240 хвилин)
function getProductionRates() {
    let energyRate = (gameState.buildings.gen * 5) + gameState.bonusProd.energy;
    let compRate = (gameState.buildings.factory * 2) + gameState.bonusProd.composite;
    if (gameState.faction === 'Щит') {
        energyRate = Math.floor(energyRate * 1.20);
        compRate = Math.floor(compRate * 1.20);
    }
    const maxEnergyCap = energyRate * 240; // Ліміт за 4 години
    const maxCompCap = compRate * 240;     // Ліміт за 4 години
    return { energyRate, compRate, maxEnergyCap, maxCompCap };
}

// Нарахування накопичених ресурсів за час, поки гра була закрита (не більше 4 годин)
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

// Збір ресурсів зі складу будівлі при натисканні на кнопку над будівлею
function collectResource(type) {
    if (type === 'energy') {
        const amount = Math.floor(gameState.storedEnergy);
        if (amount <= 0) {
            addLog(`[ТЕС] У накопичувачі ще порожньо. Зачекайте вироблення Енергії.`);
            return;
        }
        gameState.energy += amount;
        gameState.storedEnergy -= amount;
        addLog(`[ЗБІР] Зібрано +${amount} ⚡ Енергії з Мікро-ТЕС!`);
    } else if (type === 'composite') {
        const amount = Math.floor(gameState.storedComposite);
        if (amount <= 0) {
            addLog(`[ЦЕХ] На складі майстерні ще порожньо. Зачекайте виготовлення деталей.`);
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
// ЧАСТИНА 2: ПРОФІЛЬ, ГАМАНЕЦЬ TON, КОРПУСИ ТА БУДІВНИЦТВО / КРАФТ
// =========================================================================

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

function connectWalletManual() {
    if (gameState.wallet) {
        if (confirm("Відключити гаманець " + gameState.wallet + "?")) {
            gameState.wallet = null;
            saveGame();
            updateWalletButton();
        }
        return;
    }
    const input = prompt("Введіть адресу вашого TON-гаманця (Tonkeeper / Telegram Wallet):");
    if (input && input.trim().length > 20) {
        gameState.wallet = input.trim();
        saveGame();
        updateWalletButton();
        addLog(`[TON] Гаманець прив'язано: ${gameState.wallet.slice(0, 6)}...`);
    } else if (input !== null) {
        alert("Некоректна адреса TON-гаманця.");
    }
}

function updateWalletButton() {
    const btn = document.getElementById('custom-ton-btn');
    if (!btn) return;
    if (gameState.wallet) {
        btn.innerText = "💎 " + gameState.wallet.slice(0, 4) + "..." + gameState.wallet.slice(-4);
        btn.style.background = "#16a34a";
    } else {
        btn.innerText = "💎 TON";
        btn.style.background = "#0098EA";
    }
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
    if (gameState.faction === 'Щит') {
        maxDefense = Math.floor(maxDefense * 1.25);
    }
    const currentDefense = Math.max(0, maxDefense - (gameState.rebDamage || 0));

    let attackPower = 50 + (gameState.buildings.hq * 10);
    if (gameState.faction === 'Молот') {
        attackPower = Math.floor(attackPower * 1.2);
    }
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

function upgradeBuilding(type) {
    const lvl = gameState.buildings[type];
    if (type === 'hq') {
        const cost = lvl * 40;
        if (gameState.composite < cost) return alert("Недостатньо Композиту ⚙️!");
        gameState.composite -= cost;
        gameState.buildings.hq++;
        addLog(`[БАЗА] Командний Центр покращено до рівня ${gameState.buildings.hq}!`);
    } else if (type === 'gen') {
        const cost = lvl * 30;
        if (gameState.composite < cost) return alert("Недостатньо Композиту ⚙️!");
        gameState.composite -= cost;
        gameState.buildings.gen++;
        addLog(`[БАЗА] Мікро-ТЕС покращено до рівня ${gameState.buildings.gen}!`);
    } else if (type === 'factory') {
        const cost = lvl * 35;
        if (gameState.energy < cost) return alert("Недостатньо Енергії ⚡!");
        gameState.energy -= cost;
        gameState.buildings.factory++;
        addLog(`[БАЗА] Майстерню покращено до рівня ${gameState.buildings.factory}!`);
    } else if (type === 'reb') {
        const costE = lvl * 50;
        const costC = lvl * 20;
        if (gameState.energy < costE || gameState.composite < costC) return alert("Недостатньо ресурсів!");
        gameState.energy -= costE;
        gameState.composite -= costC;
        gameState.buildings.reb++;
        addLog(`[РЕБ] Станцію РЕБ посилено до рівня ${gameState.buildings.reb}!`);
    }
    saveGame();
    updateUI();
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
// =========================================================================
// ЧАСТИНА 3: МАГАЗИН TON, ОНОВЛЕННЯ ІНТЕРФЕЙСУ ТА ТАЙМЕР ВИДОБУТКУ
// =========================================================================

function buyShopItem(itemId) {
    const item = SHOP_CATALOG.find(i => i.id === itemId);
    if (!item) return;

    if (!gameState.wallet) {
        alert("Спочатку натисніть «💎 TON» у верхньому правому куті!");
        return;
    }

    const amountNano = Math.floor(item.priceTon * 1e9);
    const comment = encodeURIComponent(`order_${item.id}`);
    const tonLink = `https://tonkeeper.com{PROJECT_TON_WALLET}?amount=${amountNano}&text=${comment}`;

    if (tg) tg.openLink(tonLink);
    else window.open(tonLink, '_blank');

    if (confirm(`Ви відкрили оплату ${item.priceTon} TON для «${item.title}».\nНатисніть ОК, щоб симулювати успішну оплату в прототипі:`)) {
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
        const newPool = currentPool + (item.priceTon * 0.7);
        localStorage.setItem('drone_cmd_pool', newPool.toFixed(2));

        addLog(`[МАГАЗИН] Придбано: ${item.title}! Пул сезону зріс на +${(item.priceTon * 0.7).toFixed(2)} TON.`);
        saveGame();
        updateUI();
    }
}

function addLog(text) {
    const logBox = document.getElementById('combat-log');
    if (!logBox) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    logBox.innerHTML = `<div class="log-entry"><b>[${time}]</b> ${text}</div>` + logBox.innerHTML;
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

    // Оновлення лічильників накопичення (ліміт 4 години) на 3D-карті та в картках
    const stEnergy = Math.floor(gameState.storedEnergy);
    const stComp = Math.floor(gameState.storedComposite);

    setText('stored-energy-pin', stEnergy);
    setText('cap-energy-pin', rates.maxEnergyCap);
    setText('stored-energy-card', stEnergy);
    setText('cap-energy-card', rates.maxEnergyCap);

    setText('stored-comp-pin', stComp);
    setText('cap-comp-pin', rates.maxCompCap);
    setText('stored-comp-card', stComp);
    setText('cap-comp-card', rates.maxCompCap);

    // Підсвітка кнопок збору, коли 4-годинний склад заповнився на 100%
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

    setText('faction-badge', `Корпус: ${gameState.faction || 'Не обрано'} ▾`);
    setText('lvl-hq', gameState.buildings.hq);
    setText('slots-hq', gameState.buildings.hq);
    setText('cost-hq', gameState.buildings.hq * 40);

    setText('lvl-gen', gameState.buildings.gen);
    setText('prod-gen', rates.energyRate);
    setText('cost-gen', gameState.buildings.gen * 30);

    setText('lvl-factory', gameState.buildings.factory);
    setText('prod-factory', rates.compRate);
    setText('cost-factory', gameState.buildings.factory * 35);

    setText('lvl-reb', gameState.buildings.reb);
    setText('power-reb', combat.currentDefense);
    setText('max-power-reb', combat.maxDefense);
    setText('cost-reb', gameState.buildings.reb * 50);
    setText('cost-reb-comp', gameState.buildings.reb * 20);

    setText('pin-lvl-hq', gameState.buildings.hq);
    setText('pin-lvl-reb', gameState.buildings.reb);

    setText('count-scout', gameState.drones.scout);
    setText('count-fpv', gameState.drones.fpv);
    setText('count-fiber', gameState.drones.fiber);
}

// Щосекундне накопичення у внутрішні склади будівель (зупиняється при досягненні ліміту 4 год)
setInterval(() => {
    const rates = getProductionRates();
    if (gameState.storedEnergy < rates.maxEnergyCap) {
        gameState.storedEnergy = Math.min(rates.maxEnergyCap, gameState.storedEnergy + (rates.energyRate / 60));
    }
    if (gameState.storedComposite < rates.maxCompCap) {
        gameState.storedComposite = Math.min(rates.maxCompCap, gameState.storedComposite + (rates.compRate / 60));
    }
    updateUI();
}, 1000);

setInterval(saveGame, 10000);

document.addEventListener('DOMContentLoaded', () => {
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
