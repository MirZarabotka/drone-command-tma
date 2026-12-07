// ВСТАВТЕ СЮДИ АДРЕСУ ВАШОГО TON-ГАМАНЦЯ ДЛЯ ПРИЙОМУ ПЛАТЕЖІВ
const PROJECT_TON_WALLET = "EQC_ВАШ_ГАМАНЕЦЬ_TON_ТУТ";

// Безпечна ініціалізація Telegram WebApp
const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) {
    tg.expand();
}

// Ініціалізація TON Connect
let tonConnectUI = null;
function initTonConnect() {
    if (window.TON_CONNECT_UI) {
        try {
            const baseUrl = window.location.origin + window.location.pathname.replace(/\/[^\/]*$/, '/');
            tonConnectUI = new TON_CONNECT_UI.TonConnectUI({
                manifestUrl: baseUrl + 'tonconnect-manifest.json',
                buttonRootId: 'ton-connect-btn'
            });
        } catch (e) {
            console.error("Помилка ініціалізації TON Connect:", e);
        }
    }
}

// Стан гравця
let gameState = JSON.parse(localStorage.getItem('drone_cmd_save')) || {
    faction: null,
    energy: 100,
    composite: 50,
    bo: 0,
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
    }
};

function saveGame() {
    localStorage.setItem('drone_cmd_save', JSON.stringify(gameState));
}

// Вибір корпусу
function selectFaction(name) {
    gameState.faction = name;
    document.getElementById('faction-modal').classList.add('hidden');
    addLog(`[ШТАБ] Ви приєдналися до корпусу «${name}».`);
    saveGame();
    updateUI();
}

// Перемикання вкладок
function switchTab(tabName, btnElement) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById('tab-' + tabName);
    if (target) target.classList.add('active');

    if (btnElement) {
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }
}

// Розрахунок видобутку за хвилину
function getProductionRates() {
    let energyRate = (gameState.buildings.gen * 5) + gameState.bonusProd.energy;
    let compRate = (gameState.buildings.factory * 2) + gameState.bonusProd.composite;
    if (gameState.faction === 'Щит') {
        compRate = Math.floor(compRate * 1.15);
    }
    return { energyRate, compRate };
}

// Покращення будівель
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

// Збірка дронів у ангарі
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

// Запуск дрона на завдання
function launchMission(type) {
    if (gameState.drones[type] <= 0) {
        return alert("У вас немає вільних дронів цього типу!");
    }
    gameState.drones[type]--;
    updateUI();
    addLog(`[ВИЛІТ] Дрон ${type.toUpperCase()} вилетів у сектор... (5 сек)`);

    setTimeout(() => {
        if (type === 'scout') {
            const earnedBo = gameState.faction === 'Фантом' ? 20 : 15;
            gameState.bo += earnedBo;
            gameState.drones.scout++;
            addLog(`[УСПІХ] Розвідник повернувся! Знайдено склад ворога: +${earnedBo} BO.`);
        } else if (type === 'fpv') {
            const earnedBo = gameState.faction === 'Молот' ? 50 : 40;
            const lootComp = 25;
            gameState.bo += earnedBo;
            gameState.composite += lootComp;
            addLog(`[УДАР] FPV-камікадзе вразив ціль! +${earnedBo} BO та +${lootComp} ⚙️.`);
        } else if (type === 'fiber') {
            gameState.bo += 150;
            gameState.composite += 60;
            addLog(`[КРИТИЧНИЙ УДАР] Оптоволокно пробило РЕБ ворога! +150 BO та +60 ⚙️.`);
        }
        saveGame();
        updateUI();
    }, 5000);
}

// Покупка товару в магазині за TON
async function buyShopItem(itemId) {
    const item = SHOP_CATALOG.find(i => i.id === itemId);
    if (!item) return;

    if (!tonConnectUI || !tonConnectUI.connected) {
        alert("Будь ласка, спочатку підключіть TON-гаманець у верхньому правому куті!");
        return;
    }

    const amountNano = Math.floor(item.priceTon * 1e9).toString();
    const transaction = {
        validUntil: Math.floor(Date.now() / 1000) + 300,
        messages: [
            {
                address: PROJECT_TON_WALLET,
                amount: amountNano
            }
        ]
    };

    try {
        await tonConnectUI.sendTransaction(transaction);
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
        addLog(`[МАГАЗИН] Придбано: ${item.title}!`);
        saveGame();
        updateUI();
    } catch (e) {
        addLog(`[МАГАЗИН] Оплату скасовано користувачем.`);
    }
}

// Додавання запису в журнал боїв
function addLog(text) {
    const logBox = document.getElementById('combat-log');
    if (!logBox) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    logBox.innerHTML = `<div class="log-entry"><b>[${time}]</b> ${text}</div>` + logBox.innerHTML;
}

// Оновлення цифр на екрані
function updateUI() {
    const rates = getProductionRates();
    document.getElementById('res-energy').innerText = Math.floor(gameState.energy);
    document.getElementById('res-composite').innerText = Math.floor(gameState.composite);
    document.getElementById('rate-energy').innerText = `(+${rates.energyRate}/хв)`;
    document.getElementById('rate-composite').innerText = `(+${rates.compRate}/хв)`;
    document.getElementById('res-bo').innerText = gameState.bo;

    document.getElementById('faction-badge').innerText = `Корпус: ${gameState.faction || 'Не обрано'} ▾`;
    document.getElementById('lvl-hq').innerText = gameState.buildings.hq;
    document.getElementById('slots-hq').innerText = gameState.buildings.hq;
    document.getElementById('max-missions').innerText = gameState.buildings.hq;
    document.getElementById('cost-hq').innerText = gameState.buildings.hq * 40;

    document.getElementById('lvl-gen').innerText = gameState.buildings.gen;
    document.getElementById('prod-gen').innerText = rates.energyRate;
    document.getElementById('cost-gen').innerText = gameState.buildings.gen * 30;

    document.getElementById('lvl-factory').innerText = gameState.buildings.factory;
    document.getElementById('prod-factory').innerText = rates.compRate;
    document.getElementById('cost-factory').innerText = gameState.buildings.factory * 35;

    document.getElementById('lvl-reb').innerText = gameState.buildings.reb;
    let rebTotal = (gameState.buildings.reb * 100) + gameState.bonusProd.reb;
    if (gameState.faction === 'Щит') rebTotal = Math.floor(rebTotal * 1.25);
    document.getElementById('power-reb').innerText = rebTotal;
    document.getElementById('cost-reb').innerText = gameState.buildings.reb * 50;

    document.getElementById('count-scout').innerText = gameState.drones.scout;
    document.getElementById('count-fpv').innerText = gameState.drones.fpv;
    document.getElementById('count-fiber').innerText = gameState.drones.fiber;
}

// Нарахування ресурсів щосекунди
setInterval(() => {
    const rates = getProductionRates();
    gameState.energy += rates.energyRate / 60;
    gameState.composite += rates.compRate / 60;
    updateUI();
}, 1000);

// Автозбереження кожні 10 секунд
setInterval(saveGame, 10000);

// Запуск при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
    initTonConnect();
    if (!gameState.faction) {
        document.getElementById('faction-modal').classList.remove('hidden');
    }
    if (typeof renderShop === 'function') {
        renderShop();
    }
    if (typeof renderRadar === 'function') {
        renderRadar();
    }
    updateUI();
});

