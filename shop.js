// КОНФІГУРАЦІЯ МАГАЗИНУ (Редагуйте ціни та товари тут)
const SHOP_CATALOG = [
    {
        id: "fiber_pack_3",
        image: "image/fiber.png",
        icon: "🕸️",
        title: "Набір котушок Оптоволокна (3 шт.)",
        description: "Дає 3 дрони «Павук», які ігнорують 100% РЕБ ворога.",
        priceTon: 0.5,
        rewardType: "fiber_drones",
        rewardAmount: 3
    },
    {
        id: "mini_factory",
        icon: "🏭",
        title: "Приватний Цех БПЛА (Завод 1-го рівня)",
        description: "Пасивно виробляє +10 Композиту та +15 Енергії щохвилини!",
        priceTon: 5.0,
        rewardType: "factory_boost",
        rewardAmount: 1
    },
    {
        id: "reb_overdrive",
        icon: "🛡️",
        title: "Підсилювач РЕБ «Купол-М»",
        description: "Миттєво додає +250 МВт до захисту вашої бази на весь сезон.",
        priceTon: 1.5,
        rewardType: "reb_power",
        rewardAmount: 250
    },
    {
        id: "heavy_factory",
        icon: "🏗️",
        title: "Оптоволоконний Завод (Максимум)",
        description: "Дає +35 Композиту/хв та +1 безкоштовний дрон «Павук» щодня.",
        priceTon: 15.0,
        rewardType: "mega_factory",
        rewardAmount: 1
    }
];

function renderShop() {
    const container = document.getElementById('shop-items-container');
    if (!container) return;

    container.innerHTML = SHOP_CATALOG.map(item => {
        const visual = item.image 
            ? `<img src="${item.image}" alt="${item.title}" class="asset-img">`
            : `<span class="icon">${item.icon}</span>`;

        return `
            <div class="card fiber-card">
                <div class="card-top">
                    ${visual}
                    <div>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                </div>
                <button class="btn-ton" onclick="buyShopItem('${item.id}')">
                    Купити за ${item.priceTon} TON
                </button>
            </div>
        `;
    }).join('');
}
