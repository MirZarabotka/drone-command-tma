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

function saveGame() {
    localStorage.setItem('drone_cmd_save', JSON.stringify(gameState));
}

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
}

// Відкриття вікна зміни логіна
function openLoginModal() {
    const modal = document.getElementById('login-modal');
    const input = document.getElementById('new-login-input');
    if (input) input.value = gameState.login;
    if (modal) modal.classList.remove('hidden');
}

// Збереження нового логіна
function saveNewLogin() {
    const input = document.getElementById('new-login-input');
    if (!input) return;

    const cleaned = input.value.trim().replace(/[^a-zA-Z0-9а-яА-ЯіІїЇєЄ_-]/g, '');
    if (cleaned.length < 3 || cleaned.length > 16) {
        alert("Логін має містити від 3 до 16 символів (літери, цифри, _ або -).");
        return;
    }

    gameState.login = cleaned;
    document.getElementById('login-modal').classList.add('hidden');
    saveGame();
    updateUI();
    addLog(`[ПРОФІЛЬ] Позивний змінено на: ${gameState.login}`);
}

// Розрахунок Рівня гравця (залежить від прокачки будівель та куплених заводів/підсилювачів)
function getPlayerLevel() {
    const b = gameState.buildings;
    const buildingsSum = b.hq + b.gen + b.factory + b.reb;
    const bonusPoints = Math.floor((gameState.bonusProd.composite + gameState.bonusProd.energy) / 15) + Math.floor(gameState.bonusProd.reb / 150);
    return Math.max(1, Math.floor(buildingsSum / 2) + bonusPoints);
}

// Підключення / відключення гаманця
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
        alert("Некоректна адреса TON-гаманця. Вона має починатися з UQ або EQ.");
    }
}

function updateWalletButton() {
    const btn = document.getElementById('custom-ton-btn');
    if (!btn) return;
    if (gameState.wallet) {
        btn.innerText = "💎 " + gameState.wallet.slice(0, 4) + "..." + gameState.wallet.slice(-4);
        btn.style.background = "#16a34a";
    } else {
        btn.innerText = "💎 Підключити TON";
        btn.style.background = "#0098EA";
    }
}

function selectFaction(name) {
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

function getProductionRates() {
    let energyRate = (gameState.buildings.gen * 5) + gameState.bonusProd.energy;
    let compRate = (gameState.buildings.factory * 2) + gameState.bonusProd.composite;
    if (gameState.faction === 'Щит') {
        compRate = Math.floor(compRate * 1.15);
    }
    return { energyRate, compRate };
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

function buyShopItem(itemId) {
    const item = SHOP_CATALOG.find(i => i.id === itemId);
    if (!item) return;

    if (!gameState.wallet) {
        alert("Спочатку натисніть «💎 Підключити TON» у верхньому правому куті!");
        return;
    }

    const amountNano = Math.floor(item.priceTon * 1e9);
    const comment = encodeURIComponent(`order_${item.id}`);
    const tonLink = `https://tonkeeper.com{PROJECT_TON_WALLET}?amount=${amountNano}&text=${comment}`;

    if (tg) {
        tg.openLink(tonLink);
    } else {
        window.open(tonLink, '_blank');
    }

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

    setText('count-scout', gameState.drones.scout);
    setText('count-fpv', gameState.drones.fpv);
    setText('count-fiber', gameState.drones.fiber);
}

setInterval(() => {
    const rates = getProductionRates();
    gameState.energy += rates.energyRate / 60;
    gameState.composite += rates.compRate / 60;
    updateUI();
}, 1000);

setInterval(saveGame, 10000);

document.addEventListener('DOMContentLoaded', () => {
    updateWalletButton();
    if (typeof applyLanguage === 'function') applyLanguage();

    // Спочатку показуємо ЕТАП 1 (вибір мови та привітання), якщо гравець ще не обрав корпус
    if (!gameState.faction) {
        const welcome = document.getElementById('welcome-modal');
        if (welcome) welcome.classList.remove('hidden');
    }
    if (typeof renderShop === 'function') renderShop();
    if (typeof renderRadar === 'function') renderRadar();
    updateUI();
});

