// =========================================================================
// ЧАСТИНА 1: ЦІЛІ СЕКТОРУ, ХАРАКТЕРИСТИКИ ДРОНІВ ТА ВІДМАЛЬОВКА РАДАРА
// =========================================================================

// Час підльоту (flightSec) вказано в секундах: 300 сек = 5 хвилин, 600 сек = 10 хвилин
const SECTOR_TARGETS = [
    { id: "A-1", name: "Бункер «Тінь»", reb: 80, maxHp: 100, lootComp: 60, lootBo: 40, flightSec: 300 },
    { id: "B-3", name: "Колона постачання #4", reb: 40, maxHp: 150, lootComp: 95, lootBo: 70, flightSec: 360 },
    { id: "C-2", name: "Аванпост «Скеля»", reb: 180, maxHp: 250, lootComp: 150, lootBo: 110, flightSec: 420 },
    { id: "D-4", name: "Вузол зв'язку «Вежа»", reb: 320, maxHp: 400, lootComp: 260, lootBo: 200, flightSec: 540 },
    { id: "F-5", name: "Штаб Корпусу «Залізо»", reb: 550, maxHp: 750, lootComp: 500, lootBo: 420, flightSec: 600 }
];

if (!gameState.scannedSectors) gameState.scannedSectors = [];
if (!gameState.targetHp) gameState.targetHp = {};
if (!gameState.activeMissions) gameState.activeMissions = [];
if (!gameState.incomingAttack) gameState.incomingAttack = null;
if (typeof gameState.rebOverdrive === 'undefined') gameState.rebOverdrive = 0;

// Допоміжна функція форматування часу (ХВ:СЕК)
function formatTimeLeft(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}хв ${secs < 10 ? '0' : ''}${secs}с`;
}

// Характеристики наших дронів (урон та пробиття РЕБ)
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

// Відмальовка сітки квадратів на Радарі
function renderRadar() {
    renderActiveOperations();
    const container = document.getElementById('radar-grid-container');
    if (!container) return;

    const stats = getDroneStats();

    container.innerHTML = SECTOR_TARGETS.map(target => {
        const isScanned = gameState.scannedSectors.includes(target.id);
        const isMissionActive = gameState.activeMissions.some(m => m.targetId === target.id);

        if (isMissionActive) {
            return `
                <div class="card" style="border-left: 3px solid #0098EA; opacity: 0.8;">
                    <div class="card-top" style="margin-bottom:0;">
                        <span class="icon">🛰️</span>
                        <div>
                            <h3>Квадрат [${target.id}] — Виконується операція</h3>
                            <p>БПЛА на маршруті. Слідкуйте за таймером зверху.</p>
                        </div>
                    </div>
                </div>
            `;
        }

        if (!isScanned) {
            const scoutTime = Math.floor(target.flightSec / 2);
            return `
                <div class="card" style="border-left: 3px solid #4b5563;">
                    <div class="card-top">
                        <span class="icon">🌫️</span>
                        <div>
                            <h3>Квадрат [${target.id}] — ТУМАН ВІЙНИ</h3>
                            <p>Час розвідки: <b>${formatTimeLeft(scoutTime)}</b> | Дані приховані</p>
                        </div>
                    </div>
                    <button class="btn-secondary" style="width: 100%;" onclick="startScoutMission('${target.id}')">
                        👁️ Відправити розвідку (Є «Око»: ${gameState.drones.scout})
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
                : `<span style="color:#ef4444;">✖ Глушиться РЕБом!</span>`;

            return `
                <div class="card" style="border-left: 3px solid #ef4444;">
                    <div class="card-top">
                        <span class="icon">🎯</span>
                        <div>
                            <h3>[${target.id}] ${target.name}</h3>
                            <p>HP: <b>${currentHp}/${target.maxHp}</b> | РЕБ: <b style="color:#a855f7;">${target.reb} МВт</b> (${rebStatus})</p>
                            <p style="margin-top:3px; color:#7cc4fa;">Підліт: <b>${formatTimeLeft(target.flightSec)}</b> | Треба: <b>${canFpvPass ? neededFpv + 'x FPV / ' : ''}${neededFiber}x Оптоволокно</b></p>
                        </div>
                    </div>
                    <div style="display:flex; gap:6px; align-items:center; margin-bottom:8px;">
                        <label style="font-size:12px; color:#8b949e;">Кількість дронів:</label>
                        <select id="squad-count-${target.id}" style="background:#0a0e12; color:#fff; border:1px solid #1f2d3d; padding:5px; border-radius:5px; flex:1;">
                            <option value="1">1 дрон</option>
                            <option value="2">2 дрони (загін)</option>
                            <option value="3">3 дрони (хвиля)</option>
                            <option value="5">5 дронів (масований удар)</option>
                        </select>
                    </div>
                    <div class="btn-row">
                        <button class="btn-action" style="flex:1;" onclick="startAttackMission('${target.id}', 'fpv')">
                            🐝 Загін FPV (${gameState.drones.fpv})
                        </button>
                        <button class="btn-ton" style="flex:1; width:auto;" onclick="startAttackMission('${target.id}', 'fiber')">
                            🕸️ Оптоволокно (${gameState.drones.fiber})
                        </button>
                    </div>
                </div>
            `;
        }
    }).join('');
}
// =========================================================================
// ЧАСТИНА 2: АКТИВНІ ОПЕРАЦІЇ В ПОВІТРІ, СИРЕНА ТРИВОГИ ТА ФОРСАЖ РЕБ
// =========================================================================

// Відмальовка блоку активних місій у повітрі та сирени тривоги
function renderActiveOperations() {
    const alertBox = document.getElementById('base-alert-container');
    if (alertBox) {
        if (gameState.incomingAttack) {
            const leftSec = Math.max(0, Math.ceil((gameState.incomingAttack.endTime - Date.now()) / 1000));
            const baseReb = getBaseRebPower();
            alertBox.innerHTML = `
                <div class="card" style="border: 2px solid #ef4444; background: rgba(239, 68, 68, 0.15); margin-bottom: 12px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <b style="color:#ff4d4d;">🚨 ТРИВОГА! НАЛІТ НА ВАШУ БАЗУ!</b>
                        <span style="background:#ef4444; color:#fff; padding:2px 6px; border-radius:4px; font-size:12px;">⏱️ ${formatTimeLeft(leftSec)}</span>
                    </div>
                    <p style="font-size:12px; margin-bottom:8px;">
                        Сила ворожого загону: <b>${gameState.incomingAttack.enemyPower} МВт</b> | Ваш РЕБ: <b style="color:#00ff88;">${baseReb} МВт</b>
                    </p>
                    <button class="btn-upgrade" style="border-color:#ff4d4d; color:#fff; background:#991b1b;" onclick="boostRebDefense()">
                        ⚡ Форсаж РЕБ (+120 МВт за 40 ⚡)
                    </button>
                </div>
            `;
        } else {
            alertBox.innerHTML = '';
        }
    }

    const missionsBox = document.getElementById('active-missions-container');
    if (!missionsBox) return;

    if (gameState.activeMissions.length === 0) {
        missionsBox.innerHTML = '';
        return;
    }

    missionsBox.innerHTML = `
        <div style="margin-bottom: 12px;">
            <h3 style="font-size:12px; color:#7cc4fa; margin-bottom:6px;">✈️ БПЛА В ПОВІТРІ (${gameState.activeMissions.length}/${gameState.buildings.hq}):</h3>
            ${gameState.activeMissions.map(m => {
                const leftSec = Math.max(0, Math.ceil((m.endTime - Date.now()) / 1000));
                const pct = Math.min(100, Math.max(5, Math.floor(((m.duration - leftSec) / m.duration) * 100)));
                return `
                    <div class="card" style="padding:8px 10px; margin-bottom:6px; border-left:3px solid #0098EA;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                            <span>${m.title}</span>
                            <b style="color:#00ff88;">${m.phase} (${formatTimeLeft(leftSec)})</b>
                        </div>
                        <div style="width:100%; height:6px; background:#0a0e12; border-radius:3px; overflow:hidden;">
                            <div style="width:${pct}%; height:100%; background:#0098EA; transition:0.3s;"></div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// Поточний захист РЕБ бази гравця
function getBaseRebPower() {
    let rebTotal = (gameState.buildings.reb * 100) + gameState.bonusProd.reb + gameState.rebOverdrive;
    if (gameState.faction === 'Щит') rebTotal = Math.floor(rebTotal * 1.25);
    return rebTotal;
}

// Екстрене підсилення РЕБ під час підльоту ворога
function boostRebDefense() {
    if (gameState.energy < 40) {
        addLog(`[ПОМИЛКА] Недостатньо Енергії (потрібно 40 ⚡) для форсажу РЕБ!`);
        return;
    }
    gameState.energy -= 40;
    gameState.rebOverdrive += 120;
    addLog(`[ОБОРОНА] Активовано форсаж РЕБ! Захист бази посилено на +120 МВт.`);
    saveGame();
    updateUI();
    renderActiveOperations();
}

// Запуск розвідника
function startScoutMission(sectorId) {
    if (gameState.activeMissions.length >= gameState.buildings.hq) {
        addLog(`[ШТАБ] Усі слоти вильотів зайняті (${gameState.buildings.hq}/${gameState.buildings.hq})! Покращуйте Командний Центр.`);
        return;
    }
    if (gameState.drones.scout <= 0) {
        addLog(`[АНГАР] Немає вільних розвідників «Око»!`);
        return;
    }

    const target = SECTOR_TARGETS.find(t => t.id === sectorId);
    const duration = Math.floor(target.flightSec / 2);

    gameState.drones.scout--;
    gameState.activeMissions.push({
        id: Date.now(),
        type: 'scout',
        targetId: sectorId,
        title: `👁️ Розвідка квадрату [${sectorId}]`,
        phase: 'Політ до цілі',
        duration: duration,
        endTime: Date.now() + duration * 1000
    });

    addLog(`[ВИЛІТ] Розвідник «Око» вилетів у квадрат ${sectorId} (час польоту: ${formatTimeLeft(duration)}).`);
    saveGame();
    updateUI();
    renderRadar();
}

// Запуск ударного загону дронів (підліт не менше 5 хвилин)
function startAttackMission(sectorId, droneType) {
    if (gameState.activeMissions.length >= gameState.buildings.hq) {
        addLog(`[ШТАБ] Усі слоти вильотів зайняті! Покращуйте Командний Центр.`);
        return;
    }

    const selectEl = document.getElementById(`squad-count-${sectorId}`);
    const count = selectEl ? parseInt(selectEl.value) : 1;
    const target = SECTOR_TARGETS.find(t => t.id === sectorId);

    if (droneType === 'fpv' && gameState.drones.fpv < count) {
        addLog(`[АНГАР] Не вистачає FPV «Шершень» (потрібно ${count} шт., є ${gameState.drones.fpv}).`);
        return;
    }
    if (droneType === 'fiber' && gameState.drones.fiber < count) {
        addLog(`[АНГАР] Не вистачає дронів на Оптоволокні (потрібно ${count} шт.).`);
        return;
    }

    gameState.drones[droneType] -= count;
    gameState.activeMissions.push({
        id: Date.now(),
        type: 'attack',
        droneType: droneType,
        count: count,
        targetId: sectorId,
        title: `${droneType === 'fpv' ? '🐝' : '🕸️'} Удар по [${sectorId}] (${count} шт.)`,
        phase: 'Підліт до цілі',
        duration: target.flightSec,
        endTime: Date.now() + target.flightSec * 1000
    });

    addLog(`[АТАКА] Загін із ${count} БПЛА вилетів на ${target.name} (час підльоту: ${formatTimeLeft(target.flightSec)}).`);
    saveGame();
    updateUI();
    renderRadar();
}
// =========================================================================
// ЧАСТИНА 3: ЩОСЕКУНДНИЙ ТАЙМЕР ПОЛЬОТІВ ТА РОЗРАХУНОК БОЮ ПРИ ПІДЛЬОТІ
// =========================================================================

setInterval(() => {
    const now = Date.now();
    let changed = false;

    // 1. Перевірка завершення наших вильотів (розвідка та удари)
    for (let i = gameState.activeMissions.length - 1; i >= 0; i--) {
        const m = gameState.activeMissions[i];
        if (now >= m.endTime) {
            const target = SECTOR_TARGETS.find(t => t.id === m.targetId);
            if (m.type === 'scout') {
                let scoutSignal = 120 + (gameState.buildings.hq * 35);
                if (gameState.faction === 'Фантом') scoutSignal = Math.floor(scoutSignal * 1.25);

                if (scoutSignal >= target.reb) {
                    if (!gameState.scannedSectors.includes(target.id)) {
                        gameState.scannedSectors.push(target.id);
                        gameState.targetHp[target.id] = target.maxHp;
                    }
                    gameState.drones.scout++;
                    gameState.bo += 15;
                    addLog(`[РАДАР] Розвідник повернувся з [${target.id}]! Виявлено ${target.name} (${target.maxHp} HP, РЕБ ${target.reb} МВт). +15 BO`);
                } else {
                    addLog(`[ПЕРЕШКОДИ] Зв'язок із розвідником у [${target.id}] втрачено! РЕБ цілі (${target.reb} МВт) сильніший за сигнал (${scoutSignal} МВт).`);
                }
            } else if (m.type === 'attack') {
                const stats = getDroneStats();
                let currentHp = gameState.targetHp[target.id] || target.maxHp;

                if (m.droneType === 'fpv' && stats.fpvPenetration < target.reb) {
                    addLog(`[РЕБ] Весь загін FPV (${m.count} шт.) подавлено ворожим РЕБом (${target.reb} МВт) біля ${target.name}!`);
                } else {
                    const dmgPerDrone = m.droneType === 'fpv' ? stats.fpvDamage : stats.fiberDamage;
                    const totalDamage = dmgPerDrone * m.count;
                    currentHp -= totalDamage;

                    if (currentHp <= 0) {
                        const bonusBo = m.droneType === 'fiber' ? Math.floor(target.lootBo * 1.2) : target.lootBo;
                        gameState.composite += target.lootComp;
                        gameState.bo += bonusBo;
                        delete gameState.targetHp[target.id];
                        gameState.scannedSectors = gameState.scannedSectors.filter(id => id !== target.id);
                        addLog(`[ПЕРЕМОГА] Загін знищив ${target.name}! Захоплено: +${target.lootComp} ⚙️ та +${bonusBo} BO!`);
                    } else {
                        gameState.targetHp[target.id] = currentHp;
                        addLog(`[УДАР] Загін завдав ${totalDamage} урону по ${target.name}. Залишилось міцності: ${currentHp}/${target.maxHp} HP.`);
                    }
                }
            }
            gameState.activeMissions.splice(i, 1);
            changed = true;
        }
    }

    // 2. Перевірка ворожого нальоту на нашу базу
    if (gameState.incomingAttack && now >= gameState.incomingAttack.endTime) {
        const baseReb = getBaseRebPower();
        const enemyPower = gameState.incomingAttack.enemyPower;

        if (baseReb >= enemyPower) {
            gameState.bo += 25;
            addLog(`[ОБОРОНА УСПІШНА] Ваш РЕБ (${baseReb} МВт) посадив ворожі дрони (${enemyPower} МВт)! +25 BO за оборону.`);
        } else {
            const stolenComp = Math.min(Math.floor(gameState.composite), 30);
            gameState.composite -= stolenComp;
            addLog(`[ПРОРИВ ОБОРОНИ] Ворожі БПЛА пробили ваш РЕБ (${baseReb} < ${enemyPower} МВт)! Втрачено ${stolenComp} ⚙️ зі складу.`);
        }
        gameState.incomingAttack = null;
        gameState.rebOverdrive = 0;
        changed = true;
    }

    // 3. Запуск ворожого нальоту на базу (підліт рівно 5 хвилин = 300 000 мс, щоб гравець встиг підготуватись)
    if (gameState.faction && !gameState.incomingAttack && Math.random() < 0.005) {
        const enemyPower = 90 + (gameState.buildings.hq * 35);
        gameState.incomingAttack = {
            enemyPower: enemyPower,
            endTime: now + 300000 // 5 хвилин (300 секунд) на підготовку оборони
        };
        addLog(`🚨 [ТРИВОГА] Радар зафіксував ворожі БПЛА (${enemyPower} МВт)! Підліт через 5 хвилин! Встигніть підсилити РЕБ!`);
        changed = true;
    }

    if (changed) {
        saveGame();
        updateUI();
        renderRadar();
    } else if (gameState.activeMissions.length > 0 || gameState.incomingAttack) {
        renderActiveOperations();
    }
}, 1000);
