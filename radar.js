// ТАКТИЧНИЙ РАДАР СЕКТОРУ (Туман війни, РЕБ та атаки на бази)

const SECTOR_TARGETS = [
    { id: "A-1", name: "Бункер «Тінь»", reb: 80, lootComp: 45, lootBo: 35, isConvoy: false },
    { id: "B-3", name: "Колона постачання #4", reb: 40, lootComp: 70, lootBo: 60, isConvoy: true },
    { id: "C-2", name: "Аванпост «Скеля»", reb: 180, lootComp: 110, lootBo: 90, isConvoy: false },
    { id: "D-4", name: "Вузол зв'язку «Вежа»", reb: 320, lootComp: 200, lootBo: 180, isConvoy: false },
    { id: "E-1", name: "Бронеконвой «Альфа»", reb: 140, lootComp: 130, lootBo: 120, isConvoy: true },
    { id: "F-5", name: "Штаб Корпусу «Залізо»", reb: 550, lootComp: 400, lootBo: 350, isConvoy: false }
];

// Зберігаємо розвідані квадрати в стані гри
if (!gameState.scannedSectors) {
    gameState.scannedSectors = [];
    saveGame();
}

// Відмальовка сітки радару
function renderRadar() {
    const container = document.getElementById('radar-grid-container');
    if (!container) return;

    container.innerHTML = SECTOR_TARGETS.map(target => {
        const isScanned = gameState.scannedSectors.includes(target.id);

        if (!isScanned) {
            return `
                <div class="card" style="border-left: 3px solid #4b5563;">
                    <div class="card-top">
                        <span class="icon">🌫️</span>
                        <div>
                            <h3>Квадрат [${target.id}] — ТУМАН ВІЙНИ</h3>
                            <p>Координати та потужність РЕБ невідомі</p>
                        </div>
                    </div>
                    <button class="btn-secondary" style="width: 100%;" onclick="scanSector('${target.id}')">
                        👁️ Запустити розвідку (Потрібен «Око»)
                    </button>
                </div>
            `;
        } else {
            return `
                <div class="card" style="border-left: 3px solid ${target.isConvoy ? '#ffcc00' : '#ef4444'};">
                    <div class="card-top">
                        <span class="icon">${target.isConvoy ? '🚚' : '🎯'}</span>
                        <div>
                            <h3>[${target.id}] ${target.name}</h3>
                            <p>РЕБ цілі: <b style="color:#a855f7;">${target.reb} МВт</b> | Здобич: <b>+${target.lootComp} ⚙️</b>, <b>+${target.lootBo} BO</b></p>
                        </div>
                    </div>
                    <div class="btn-row">
                        <button class="btn-action" onclick="attackTarget('${target.id}', 'fpv')">
                            🐝 Удар FPV (${gameState.drones.fpv})
                        </button>
                        <button class="btn-ton" onclick="attackTarget('${target.id}', 'fiber')">
                            🕸️ Оптоволокно (${gameState.drones.fiber})
                        </button>
                    </div>
                </div>
            `;
        }
    }).join('');
}

// Сканування квадрату розвідником
function scanSector(sectorId) {
    if (gameState.drones.scout <= 0) {
        return alert("Немає вільних розвідників «Око»! Зберіть його в Ангарі.");
    }

    const target = SECTOR_TARGETS.find(t => t.id === sectorId);
    if (!target) return;

    // Розрахунок сили сигналу розвідника
    let scoutSignal = 120 + (gameState.buildings.hq * 35);
    if (gameState.faction === 'Фантом') scoutSignal = Math.floor(scoutSignal * 1.25);

    gameState.drones.scout--;
    updateUI();

    if (scoutSignal >= target.reb) {
        gameState.scannedSectors.push(sectorId);
        gameState.drones.scout++; // Розвідник успішно повернувся
        gameState.bo += 15;
        addLog(`[РАДАР] Квадрат ${sectorId} розвідано! Виявлено: ${target.name} (РЕБ ${target.reb} МВт). +15 BO`);
        alert(`✅ Ціль виявлено: ${target.name}!\nПотужність РЕБ: ${target.reb} МВт.`);
    } else {
        addLog(`[ПЕРЕШКОДИ] Розвідник втратив зв'язок у квадраті ${sectorId}! Потужний РЕБ (${target.reb} МВт). Покращуйте Штаб!`);
        alert(`❌ Сигнал втрачено! РЕБ ворога (${target.reb} МВт) придушив розвідника (ваш сигнал: ${scoutSignal} МВт). Покращіть Командний Центр!`);
    }

    saveGame();
    updateUI();
    renderRadar();
}

// Атака на розвідану ціль
function attackTarget(sectorId, droneType) {
    const target = SECTOR_TARGETS.find(t => t.id === sectorId);
    if (!target) return;

    if (droneType === 'fpv') {
        if (gameState.drones.fpv <= 0) return alert("Немає дронів FPV «Шершень»! Зберіть їх в Ангарі.");
        gameState.drones.fpv--;

        // Сила атаки FPV
        let attackPower = 150 + (gameState.buildings.hq * 40);
        if (gameState.faction === 'Молот') attackPower = Math.floor(attackPower * 1.25);

        if (attackPower < target.reb) {
            addLog(`[РЕБ] FPV «Шершень» посаджено ворожим РЕБом у квадраті ${sectorId}! Потрібне Оптоволокно або вищий рівень Штабу.`);
            alert(`⚠️ Ворожий РЕБ (${target.reb} МВт) збив ваш FPV! Використайте дрон на оптоволокні «Павук» — він ігнорує РЕБ.`);
        } else {
            gameState.composite += target.lootComp;
            gameState.bo += target.lootBo;
            // Після атаки ціль ховається знову (туман війни)
            gameState.scannedSectors = gameState.scannedSectors.filter(id => id !== sectorId);
            addLog(`[ПЕРЕМОГА] Ціль ${target.name} знищено! Здобич: +${target.lootComp} ⚙️ та +${target.lootBo} BO!`);
            alert(`💥 Пряме влучання! Знищено ${target.name}.\nЗдобич: +${target.lootComp} ⚙️ та +${target.lootBo} BO.`);
        }
    } else if (droneType === 'fiber') {
        if (gameState.drones.fiber <= 0) return alert("Немає дронів на оптоволокні «Павук»! Придбайте котушки в Магазині.");
        gameState.drones.fiber--;

        // Оптоволокно ігнорує РЕБ на 100%
        gameState.composite += target.lootComp;
        gameState.bo += Math.floor(target.lootBo * 1.2); // +20% бонус BO за точний удар
        gameState.scannedSectors = gameState.scannedSectors.filter(id => id !== sectorId);
        addLog(`[ОПТОВОЛОКНО] РЕБ проігноровано! ${target.name} знищено! +${target.lootComp} ⚙️ та +${Math.floor(target.lootBo * 1.2)} BO!`);
        alert(`🕸️ Оптоволокно пройшло крізь РЕБ!\nЦіль ${target.name} знищено!\nОтримано: +${target.lootComp} ⚙️ та +${Math.floor(target.lootBo * 1.2)} BO.`);
    }

    saveGame();
    updateUI();
    renderRadar();
}
