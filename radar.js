// ТАКТИЧНИЙ РАДАР СЕКТОРУ (Туман війни, РЕБ, Міцність HP та атака загоном дронів)

const SECTOR_TARGETS = [
    { id: "A-1", name: "Бункер «Тінь»", reb: 80, maxHp: 50, lootComp: 45, lootBo: 35, isConvoy: false },
    { id: "B-3", name: "Колона постачання #4", reb: 40, maxHp: 100, lootComp: 70, lootBo: 60, isConvoy: true },
    { id: "C-2", name: "Аванпост «Скеля»", reb: 180, maxHp: 150, lootComp: 110, lootBo: 90, isConvoy: false },
    { id: "D-4", name: "Вузол зв'язку «Вежа»", reb: 320, maxHp: 250, lootComp: 200, lootBo: 180, isConvoy: false },
    { id: "E-1", name: "Бронеконвой «Альфа»", reb: 140, maxHp: 200, lootComp: 130, lootBo: 120, isConvoy: true },
    { id: "F-5", name: "Штаб Корпусу «Залізо»", reb: 550, maxHp: 450, lootComp: 400, lootBo: 350, isConvoy: false }
];

// Зберігаємо розвідані квадрати та поточне HP цілей
if (!gameState.scannedSectors) gameState.scannedSectors = [];
if (!gameState.targetHp) gameState.targetHp = {};

// Базовий урон наших дронів
function getDroneStats() {
    let fpvDamage = 50 + (gameState.buildings.hq * 10);
    let fpvPenetration = 150 + (gameState.buildings.hq * 40);
    if (gameState.faction === 'Молот') {
        fpvDamage = Math.floor(fpvDamage * 1.2);
        fpvPenetration = Math.floor(fpvPenetration * 1.25);
    }
    const fiberDamage = 150 + (gameState.buildings.hq * 20);
    return { fpvDamage, fpvPenetration, fiberDamage };
}

function renderRadar() {
    const container = document.getElementById('radar-grid-container');
    if (!container) return;

    const stats = getDroneStats();

    container.innerHTML = SECTOR_TARGETS.map(target => {
        const isScanned = gameState.scannedSectors.includes(target.id);

        if (!isScanned) {
            return `
                <div class="card" style="border-left: 3px solid #4b5563;">
                    <div class="card-top">
                        <span class="icon">🌫️</span>
                        <div>
                            <h3>Квадрат [${target.id}] — ТУМАН ВІЙНИ</h3>
                            <p>Координати, РЕБ та міцність невідомі</p>
                        </div>
                    </div>
                    <button class="btn-secondary" style="width: 100%;" onclick="scanSector('${target.id}')">
                        👁️ Запустити розвідку (Є «Око»: ${gameState.drones.scout})
                    </button>
                </div>
            `;
        } else {
            const currentHp = gameState.targetHp[target.id] || target.maxHp;
            const canFpvPass = stats.fpvPenetration >= target.reb;
            const neededFpv = Math.ceil(currentHp / stats.fpvDamage);
            const neededFiber = Math.ceil(currentHp / stats.fiberDamage);

            const rebStatus = canFpvPass 
                ? `<span style="color:#00ff88;">✔ Пробивається FPV</span>` 
                : `<span style="color:#ef4444;">✖ Потрібне Оптоволокно!</span>`;

            return `
                <div class="card" style="border-left: 3px solid ${target.isConvoy ? '#ffcc00' : '#ef4444'};">
                    <div class="card-top">
                        <span class="icon">${target.isConvoy ? '🚚' : '🎯'}</span>
                        <div>
                            <h3>[${target.id}] ${target.name}</h3>
                            <p>Міцність: <b style="color:#fff;">${currentHp}/${target.maxHp} HP</b> | РЕБ: <b style="color:#a855f7;">${target.reb} МВт</b> (${rebStatus})</p>
                            <p style="margin-top:3px; color:#7cc4fa;">Потрібно: <b>${canFpvPass ? neededFpv + 'x FPV або ' : ''}${neededFiber}x Оптоволокно</b></p>
                        </div>
                    </div>
                    <div class="btn-row">
                        <button class="btn-action" onclick="attackTarget('${target.id}', 'fpv')">
                            🐝 Удар FPV (-${stats.fpvDamage} HP)
                        </button>
                        <button class="btn-ton" onclick="attackTarget('${target.id}', 'fiber')">
                            🕸️ Оптоволокно (-${stats.fiberDamage} HP)
                        </button>
                    </div>
                </div>
            `;
        }
    }).join('');
}

function scanSector(sectorId) {
    if (gameState.drones.scout <= 0) {
        return alert("Немає вільних розвідників «Око»! Зберіть його в Ангарі.");
    }

    const target = SECTOR_TARGETS.find(t => t.id === sectorId);
    if (!target) return;

    let scoutSignal = 120 + (gameState.buildings.hq * 35);
    if (gameState.faction === 'Фантом') scoutSignal = Math.floor(scoutSignal * 1.25);

    gameState.drones.scout--;
    updateUI();

    if (scoutSignal >= target.reb) {
        gameState.scannedSectors.push(sectorId);
        gameState.targetHp[sectorId] = target.maxHp;
        gameState.drones.scout++;
        gameState.bo += 15;
        addLog(`[РАДАР] Квадрат ${sectorId} розвідано! Ціль: ${target.name} (${target.maxHp} HP, РЕБ ${target.reb} МВт). +15 BO`);
    } else {
        addLog(`[ПЕРЕШКОДИ] Розвідник подавлений РЕБом (${target.reb} МВт) у квадраті ${sectorId}! Покращуйте Штаб!`);
        alert(`❌ Сигнал втрачено! РЕБ ворога (${target.reb} МВт) сильніший за ваш розвідник (${scoutSignal} МВт).`);
    }

    saveGame();
    updateUI();
    renderRadar();
}

function attackTarget(sectorId, droneType) {
    const target = SECTOR_TARGETS.find(t => t.id === sectorId);
    if (!target) return;

    const stats = getDroneStats();
    let currentHp = gameState.targetHp[sectorId] || target.maxHp;

    if (droneType === 'fpv') {
        if (gameState.drones.fpv <= 0) return alert("Немає дронів FPV «Шершень»! Зберіть їх в Ангарі.");
        gameState.drones.fpv--;

        if (stats.fpvPenetration < target.reb) {
            addLog(`[РЕБ] FPV «Шершень» втратив зв'язок через РЕБ (${target.reb} МВт) у квадраті ${sectorId}!`);
            alert(`⚠️ Ворожий РЕБ (${target.reb} МВт) глушить звичайні FPV! Використайте Оптоволокно або покращіть Штаб.`);
            saveGame();
            updateUI();
            renderRadar();
            return;
        }

        currentHp -= stats.fpvDamage;
        addLog(`[УДАР] FPV влучив у ${target.name} (-${stats.fpvDamage} HP).`);
    } else if (droneType === 'fiber') {
        if (gameState.drones.fiber <= 0) return alert("Немає дронів на оптоволокні «Павук»! Придбайте котушки в Магазині.");
        gameState.drones.fiber--;

        currentHp -= stats.fiberDamage;
        addLog(`[ОПТОВОЛОКНО] Пряме влучання в ${target.name} (-${stats.fiberDamage} HP)!`);
    }

    // Перевірка, чи знищено ціль повністю
    if (currentHp <= 0) {
        const bonusBo = droneType === 'fiber' ? Math.floor(target.lootBo * 1.2) : target.lootBo;
        gameState.composite += target.lootComp;
        gameState.bo += bonusBo;
        delete gameState.targetHp[sectorId];
        gameState.scannedSectors = gameState.scannedSectors.filter(id => id !== sectorId);
        addLog(`[ПЕРЕМОГА] ${target.name} повністю знищено! Здобич: +${target.lootComp} ⚙️ та +${bonusBo} BO!`);
        alert(`💥 Ціль ${target.name} знищено!\nОтримано: +${target.lootComp} ⚙️ та +${bonusBo} BO.`);
    } else {
        gameState.targetHp[sectorId] = currentHp;
    }

    saveGame();
    updateUI();
    renderRadar();
}
