const PRODUCTS_DATA = [
    {
        id: "prod_001",
        name: "Форма для бокса CHAMP",
        description: "Боксёрская форма CHAMP: майка и шорты, размерный ряд 36–54. Подходит для соревнований федерального уровня.",
        price: 6200,
        priceFormatted: "6 200 ₽",
        currency: "RUB",
        category: "boxing",
        imageUrl: "img1.jpg",
        stock: 20,
    },
    {
        id: "prod_002",
        name: "Кимоно для карате",
        description: "Плотное белое кимоно для карате из хлопка. Прочные швы, свободный крой для полной амплитуды движений.",
        price: 5400,
        priceFormatted: "5 400 ₽",
        currency: "RUB",
        category: "karate",
        imageUrl: "img2.jpg",
        stock: 16,
    },
    {
        id: "prod_003",
        name: "Рашгард MMA с длинным рукавом",
        description: "Компрессионный рашгард с ярким принтом. Быстросохнущая ткань, плоские швы, отлично держит форму на тренировках и в спаррингах.",
        price: 4800,
        priceFormatted: "4 800 ₽",
        currency: "RUB",
        category: "mma",
        imageUrl: "img3.jpg",
        stock: 22,
    },
    {
        id: "prod_004",
        name: "Добок для тхэквондо",
        description: "Классический добок с чёрной окантовкой на воротнике. Лёгкая дышащая ткань, усиленные швы для интенсивных тренировок.",
        price: 5100,
        priceFormatted: "5 100 ₽",
        currency: "RUB",
        category: "taekwondo",
        imageUrl: "img4.jpg",
        stock: 14,
    },
    {
        id: "prod_005",
        name: "Трико для борьбы",
        description: "Борцовское трико из эластичной ткани. Плотно облегает, не сковывает движения, выдерживает высокие нагрузки на ковре.",
        price: 3600,
        priceFormatted: "3 600 ₽",
        currency: "RUB",
        category: "wrestling",
        imageUrl: "img5.jpg",
        stock: 25,
    },
    {
        id: "prod_006",
        name: "Комплект для кикбоксинга",
        description: "Штаны, шлем и перчатки для кикбоксинга. Надёжная защита головы и рук, яркий дизайн, усиленная фиксация.",
        price: 7200,
        priceFormatted: "7 200 ₽",
        currency: "RUB",
        category: "kickboxing",
        imageUrl: "img6.jpg",
        stock: 9,
    },
];

const categoryLabels = {
    ru: {
        all: "Все",
        boxing: "Бокс",
        karate: "Карате",
        mma: "ММА",
        taekwondo: "Тхэквондо",
        wrestling: "Борьба",
        kickboxing: "Кикбоксинг"
    },
    en: {
        all: "All",
        boxing: "Boxing",
        karate: "Karate",
        mma: "MMA",
        taekwondo: "Taekwondo",
        wrestling: "Wrestling",
        kickboxing: "Kickboxing"
    }
};

const promoWheel = document.getElementById("promo-wheel");
const promoSpinBtn = document.getElementById("promo-spin-btn");
const promoAgainBtn = document.getElementById("promo-again-btn");
const promoCopyBtn = document.getElementById("promo-copy-btn");
const promoIdleState = document.getElementById("promo-idle-state");
const promoResultState = document.getElementById("promo-result-state");
const promoDiscountLabel = document.getElementById("promo-discount-label");
const promoCodeValue = document.getElementById("promo-code-value");
const shopGrid = document.getElementById("shop-grid");
const categoryFilters = document.getElementById("category-filters");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartEmptyMessage = document.getElementById("cart-empty-message");
const cartTotal = document.getElementById("cart-total");
const checkoutOpen = document.getElementById("checkout-open");
const checkoutClose = document.getElementById("checkout-close");
const checkoutPanel = document.getElementById("checkout-panel");
const checkoutForm = document.getElementById("checkout-form");
const checkoutSuccess = document.getElementById("checkout-success");
const paymentMethodInput = document.getElementById("payment-method");
const cardFields = document.getElementById("card-fields");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

const languageKey = "fight-club-lang";
const themeKey = "fight-club-theme";
const translations = {
    ru: {
        "nav.home": "Главная",
        "nav.catalog": "Каталог",
        "nav.rules": "Правила",
        "nav.contacts": "Контакты",
        "hero.tag": "// БОЙЦОВСКИЙ КЛУБ — ДОМ БОЙЦА",
        "hero.title": "ЭКИПИРОВКА ДЛЯ БОЙЦОВ",
        "hero.subtitle": "Профессиональное снаряжение для тренировок, спаррингов и боев.",
        "features.prof.title": "// ПРОФ. ЭКИПИРОВКА",
        "features.prof.text": "Лучшие материалы, проверенная защита и свободный комфорт во время тренировок, спаррингов и соревнований.",
        "features.delivery.title": "// БЫСТРАЯ ДОСТАВКА",
        "features.delivery.text": "Выберите товар, оформите заказ и оплатите картой прямо на сайте. Доставка по России в кратчайшие сроки.",
        "features.support.title": "// ПОДДЕРЖКА 24/7",
        "features.support.text": "Поможем подобрать размер и тренировочный комплект, ответим на все вопросы по заказу и доставке.",
        "hits.title": "Самые востребованные",
        "hits.fullCatalog": "Полный каталог →",
        "promo.title": "Колесо бойца",
        "promo.subtitle": "> Крутани колесо и получи промокод на скидку.",
        "promo.hint": "Один бой — один шанс на трофей. Жми и получай код на скидку.",
        "promo.spinBtn": "Крутить колесо",
        "promo.spinAgain": "Крутить ещё раз",
        "promo.won": "Ты выбил трофей:",
        "promo.copy": "Копировать",
        "promo.copied": "Скопировано!",
        "rules.title": "Правила бойцовского клуба",
        "rules.mainTitle": "Основные",
        "rules.main1": "Честь превыше всего — уважайте соперника.",
        "rules.main2": "Бой по правилам — безопасность и спортивный дух.",
        "rules.main3": "Запрещены запрещённые приёмы и агрессия вне ринга.",
        "rules.newcomersTitle": "Для новичков",
        "rules.new1": "Перед первым боем обязательно пройти разминку и медосмотр.",
        "rules.new2": "Используйте защитную экипировку — шлем, капа, перчатки.",
        "rules.new3": "Следуйте указаниям тренера и рефери.",
        "contacts.title": "Связь с клубом",
        "contacts.addressTitle": "Адрес",
        "contacts.addressLine1": "ул. Победы, 12",
        "contacts.addressLine2": "Москва, Россия",
        "contacts.phoneTitle": "Телефон",
        "contacts.hoursTitle": "Часы работы",
        "contacts.hoursLine1": "Пн–Пт: 08:00–22:00",
        "contacts.hoursLine2": "Сб–Вс: 10:00–20:00",
        "catalog.heroTitle": "Каталог экипировки",
        "catalog.heroText": "Полный ассортимент для боевых искусств. Быстрое оформление, корзина и доставка по России.",
        "catalog.shopButton": "В магазин",
        "catalog.cartButton": "Корзина",
        "catalog.inventoryTitle": "Экипировка для всех боев",
        "catalog.moreButton": "Загрузить ещё",
        "cart.title": "Ваши товары",
        "cart.empty": "> Корзина пуста. Добавьте товар из каталога.",
        "cart.totalLabel": "ИТОГО",
        "cart.checkoutButton": "Оформить заказ",
        "cart.tipTitle": "// СОВЕТ",
        "cart.tipText": "Выбирайте одежду по размеру и типу тренировки. Для интенсивных нагрузок — быстросохнущие материалы и компрессионные модели.",
        "cart.guaranteeTitle": "// ГАРАНТИЯ",
        "cart.guaranteeText": "Только проверенные товары. Изменить заказ можно до оформления или через менеджера.",
        "checkout.title": "Оформление заказа",
        "checkout.caption": "> Заполните форму для завершения транзакции.",
        "checkout.nameLabel": "> Имя",
        "checkout.namePlaceholder": "Иван Иванов",
        "checkout.phoneLabel": "> Телефон",
        "checkout.phonePlaceholder": "+7 (999) 123-45-67",
        "checkout.emailLabel": "> Email",
        "checkout.emailPlaceholder": "you@example.com",
        "checkout.addressLabel": "> Адрес доставки",
        "checkout.addressPlaceholder": "Город, улица, дом",
        "checkout.paymentLabel": "> Метод оплаты",
        "checkout.paymentCard": "Оплата картой",
        "checkout.paymentCash": "Наличные при доставке",
        "checkout.paymentBank": "Банковский перевод",
        "checkout.cardNumberLabel": "> Номер карты",
        "checkout.cardNumberPlaceholder": "1234 5678 9012 3456",
        "checkout.cardExpiryLabel": "> Срок",
        "checkout.cardExpiryPlaceholder": "MM/ГГ",
        "checkout.cardCvcLabel": "> CVC",
        "checkout.cardCvcPlaceholder": "123",
        "checkout.commentLabel": "> Комментарий",
        "checkout.commentPlaceholder": "Размер, время доставки...",
        "checkout.submitButton": "Оплатить и оформить",
        "checkout.successTitle": "Заказ оформлен!",
        "checkout.successText": "Спасибо за покупку. Мы свяжемся с вами для подтверждения и доставки.",
        "checkout.closeTitle": "Закрыть",
        "cart.totalText": "товаров",
        "cart.itemSingular": "товар",
        "cart.itemPlural": "товара",
        "cart.itemsMany": "товаров",
        "toast.added": "Товар добавлен в корзину",
        "toast.more": "Спасибо за интерес к нашим товарам!",
        "catalog.confirmTitle": "> ПЕРЕХОД В КАТАЛОГ?",
        "catalog.confirmSubtitle": "Подтвердите навигацию",
        "catalog.confirmCancel": "Отмена",
        "catalog.confirmOk": "Да",
        "checkout.emptyAlert": "Ваша корзина пуста. Добавьте товар перед оформлением заказа.",
        "checkout.requiredAlert": "Пожалуйста, заполните все обязательные поля.",
        "checkout.cardError1": "Введите корректный номер карты.",
        "checkout.cardError2": "Введите дату истечения карты в формате ММ/ГГ.",
        "checkout.cardError3": "Введите корректный CVC/CVV код.",
        "checkout.paymentCardText": "Онлайн-оплата картой",
        "checkout.paymentCashText": "Наличные при доставке",
        "checkout.paymentBankText": "Банковский перевод"
    },
    en: {
        "nav.home": "Home",
        "nav.catalog": "Catalog",
        "nav.rules": "Rules",
        "nav.contacts": "Contacts",
        "hero.tag": "// FIGHT CLUB — HOME OF THE FIGHTER",
        "hero.title": "EQUIPMENT FOR FIGHTERS",
        "hero.subtitle": "Professional gear for training, sparring and fights.",
        "features.prof.title": "// PRO. GEAR",
        "features.prof.text": "Best materials, proven protection and freedom of movement during training, sparring and competitions.",
        "features.delivery.title": "// FAST DELIVERY",
        "features.delivery.text": "Choose a product, place an order and pay by card directly on the site. Delivery across Russia in the shortest time.",
        "features.support.title": "// SUPPORT 24/7",
        "features.support.text": "We will help you choose the right size and training set and answer all your order and delivery questions.",
        "hits.title": "Most in demand",
        "hits.fullCatalog": "Full catalog →",
        "promo.title": "Fighter's wheel",
        "promo.subtitle": "> Spin the wheel and win a discount code.",
        "promo.hint": "One spin, one trophy. Hit the button and grab your discount code.",
        "promo.spinBtn": "Spin the wheel",
        "promo.spinAgain": "Spin again",
        "promo.won": "You won:",
        "promo.copy": "Copy",
        "promo.copied": "Copied!",
        "rules.title": "Fight club rules",
        "rules.mainTitle": "Main rules",
        "rules.main1": "Honor comes first — respect your opponent.",
        "rules.main2": "Fight by the rules — safety and sportsmanship.",
        "rules.main3": "Forbidden techniques and aggression outside the ring are prohibited.",
        "rules.newcomersTitle": "For beginners",
        "rules.new1": "Before your first fight, warm up and complete a medical checkup.",
        "rules.new2": "Use protective gear — helmet, mouthguard, gloves.",
        "rules.new3": "Follow the coach and referee instructions.",
        "contacts.title": "Contact the club",
        "contacts.addressTitle": "Address",
        "contacts.addressLine1": "Victory St., 12",
        "contacts.addressLine2": "Moscow, Russia",
        "contacts.phoneTitle": "Phone",
        "contacts.hoursTitle": "Opening hours",
        "contacts.hoursLine1": "Mon–Fri: 08:00–22:00",
        "contacts.hoursLine2": "Sat–Sun: 10:00–20:00",
        "catalog.heroTitle": "Equipment catalog",
        "catalog.heroText": "Full range for combat sports. Fast checkout, cart and delivery across Russia.",
        "catalog.shopButton": "Shop now",
        "catalog.cartButton": "Cart",
        "catalog.inventoryTitle": "Gear for every fight",
        "catalog.moreButton": "Load more",
        "cart.title": "Your items",
        "cart.empty": "> Cart is empty. Add a product from the catalog.",
        "cart.totalLabel": "TOTAL",
        "cart.checkoutButton": "Place order",
        "cart.tipTitle": "// TIP",
        "cart.tipText": "Choose clothing by size and training type. For intense workouts, choose quick-drying and compression models.",
        "cart.guaranteeTitle": "// GUARANTEE",
        "cart.guaranteeText": "Only verified products. You can change your order before checkout or through the manager.",
        "checkout.title": "Checkout",
        "checkout.caption": "> Fill in the form to complete the transaction.",
        "checkout.nameLabel": "> Name",
        "checkout.namePlaceholder": "John Smith",
        "checkout.phoneLabel": "> Phone",
        "checkout.phonePlaceholder": "+1 (555) 123-45-67",
        "checkout.emailLabel": "> Email",
        "checkout.emailPlaceholder": "you@example.com",
        "checkout.addressLabel": "> Delivery address",
        "checkout.addressPlaceholder": "City, street, house",
        "checkout.paymentLabel": "> Payment method",
        "checkout.paymentCard": "Pay by card",
        "checkout.paymentCash": "Cash on delivery",
        "checkout.paymentBank": "Bank transfer",
        "checkout.cardNumberLabel": "> Card number",
        "checkout.cardNumberPlaceholder": "1234 5678 9012 3456",
        "checkout.cardExpiryLabel": "> Expiry",
        "checkout.cardExpiryPlaceholder": "MM/YY",
        "checkout.cardCvcLabel": "> CVC",
        "checkout.cardCvcPlaceholder": "123",
        "checkout.commentLabel": "> Comment",
        "checkout.commentPlaceholder": "Size, delivery time...",
        "checkout.submitButton": "Pay and place order",
        "checkout.successTitle": "Order placed!",
        "checkout.successText": "Thank you for your purchase. We will contact you for confirmation and delivery.",
        "checkout.closeTitle": "Close",
        "cart.totalText": "products",
        "cart.itemSingular": "product",
        "cart.itemPlural": "products",
        "cart.itemsMany": "products",
        "toast.added": "Product added to cart",
        "toast.more": "Thanks for your interest in our products!",
        "catalog.confirmTitle": "> GO TO CATALOG?",
        "catalog.confirmSubtitle": "Confirm navigation",
        "catalog.confirmCancel": "Cancel",
        "catalog.confirmOk": "Yes",
        "checkout.emptyAlert": "Your cart is empty. Add a product before checkout.",
        "checkout.requiredAlert": "Please fill in all required fields.",
        "checkout.cardError1": "Enter a valid card number.",
        "checkout.cardError2": "Enter the card expiry date in MM/YY format.",
        "checkout.cardError3": "Enter a valid CVC/CVV code.",
        "checkout.paymentCardText": "Online card payment",
        "checkout.paymentBankText": "Bank transfer",
        "checkout.paymentCashText": "Cash on delivery"
    }
};

const localCartKey = "fight-club-cart";
let products = [];
let cart = loadCart();
let currentLanguage = localStorage.getItem(languageKey) || "ru";
let currentTheme = localStorage.getItem(themeKey) || "dark";

const productLocales = {
    ru: {
        prod_001: { name: "Форма для бокса CHAMP", description: "Боксёрская форма CHAMP: майка и шорты, размерный ряд 36–54. Подходит для соревнований федерального уровня." },
        prod_002: { name: "Кимоно для карате", description: "Плотное белое кимоно для карате из хлопка. Прочные швы, свободный крой для полной амплитуды движений." },
        prod_003: { name: "Рашгард MMA с длинным рукавом", description: "Компрессионный рашгард с ярким принтом. Быстросохнущая ткань, плоские швы, отлично держит форму на тренировках и в спаррингах." },
        prod_004: { name: "Добок для тхэквондо", description: "Классический добок с чёрной окантовкой на воротнике. Лёгкая дышащая ткань, усиленные швы для интенсивных тренировок." },
        prod_005: { name: "Трико для борьбы", description: "Борцовское трико из эластичной ткани. Плотно облегает, не сковывает движения, выдерживает высокие нагрузки на ковре." },
        prod_006: { name: "Комплект для кикбоксинга", description: "Штаны, шлем и перчатки для кикбоксинга. Надёжная защита головы и рук, яркий дизайн, усиленная фиксация." }
    },
    en: {
        prod_001: { name: "CHAMP Boxing Set", description: "CHAMP boxing uniform: top and shorts, size range 36–54. Designed for high-level competitions." },
        prod_002: { name: "Karate Kimono", description: "Dense white karate kimono made of cotton. Strong seams and a roomy cut for full range of motion." },
        prod_003: { name: "Long Sleeve MMA Rashguard", description: "Compression rashguard with a bold print. Fast-drying fabric, flat seams, holds shape during training and sparring." },
        prod_004: { name: "Taekwondo Dobok", description: "Classic dobok with black piping on the collar. Lightweight breathable fabric with reinforced seams for intense workouts." },
        prod_005: { name: "Wrestling Singlet", description: "Wrestling singlet made of elastic fabric. Snug fit without restricting movement, strong enough for hard mat work." },
        prod_006: { name: "Kickboxing Set", description: "Kickboxing pants, helmet and gloves. Reliable head and hand protection, bright design, reinforced fixation." }
    }
};

function formatPrice(amount) {
    return `${amount.toLocaleString("ru-RU")} ₽`;
}

function translateText(key) {
    return translations[currentLanguage]?.[key] || translations.ru[key] || key;
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage === "en" ? "en" : "ru";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const value = translateText(key);
        if (value) {
            element.textContent = value;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        const value = translateText(key);
        if (value) {
            element.placeholder = value;
        }
    });

    document.querySelectorAll(".lang-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.lang === currentLanguage);
    });

    if (typeof updateCartUI === "function") {
        updateCartUI();
    }

    if (typeof renderCategoryFilters === "function" && categoryFilters) {
        renderCategoryFilters();
        applyCategoryFilter("all");
    }

    if (typeof renderHits === "function" && document.getElementById("hits-container")) {
        renderHits();
    }

    if (typeof renderShopGrid === "function" && shopGrid) {
        renderShopGrid(products);
    }
}

function setLanguage(lang) {
    if (!translations[lang]) {
        return;
    }

    currentLanguage = lang;
    localStorage.setItem(languageKey, lang);
    refreshLocalizedProducts();
    applyLanguage();
}

function applyTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);

    document.querySelectorAll(".theme-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.themeBtn === currentTheme);
    });

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
        themeColorMeta.setAttribute("content", currentTheme === "light" ? "#f4ede1" : "#0c0a09");
    }
}

function setTheme(theme) {
    if (theme !== "dark" && theme !== "light") {
        return;
    }

    currentTheme = theme;
    localStorage.setItem(themeKey, theme);
    applyTheme();
}

function refreshLocalizedProducts() {
    products = PRODUCTS_DATA.map(product => {
        const localized = productLocales[currentLanguage]?.[product.id] || productLocales.ru[product.id] || {};
        return {
            ...product,
            name: localized.name || product.name,
            description: localized.description || product.description,
        };
    });
    return products;
}

function showToast(message) {
    const existing = document.querySelector(".site-toast");
    if (existing) {
        existing.remove();
    }

    const toast = document.createElement("div");
    toast.className = "site-toast fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-5 py-4 sm:px-6 sm:py-4 opacity-0 translate-y-3 transition-all duration-300 max-w-[90vw] text-sm sm:text-base";
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-[#c9a227]"></i><span>${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.remove("opacity-0", "translate-y-3");
    });

    setTimeout(() => {
        toast.classList.add("opacity-0", "translate-y-3");
        setTimeout(() => toast.remove(), 300);
    }, 2200);
}

function showCatalogConfirm(url) {
    const existing = document.querySelector(".catalog-confirm-overlay");
    if (existing) {
        existing.remove();
    }

    const confirmTitle = translateText("catalog.confirmTitle");
    const confirmSubtitle = translateText("catalog.confirmSubtitle");
    const confirmCancel = translateText("catalog.confirmCancel");
    const confirmOk = translateText("catalog.confirmOk");

    const overlay = document.createElement("div");
    overlay.className = "catalog-confirm-overlay fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4";
    overlay.innerHTML = `
        <div class="modal-box p-6 sm:p-8 max-w-sm w-full text-center">
            <p class="text-lg sm:text-xl font-semibold mb-2 text-[#c9a227] heading-cyber">${confirmTitle}</p>
            <p class="text-[#888] font-mono text-sm mb-6">${confirmSubtitle}</p>
            <div class="flex gap-3 justify-center">
                <button type="button" data-action="cancel" class="btn-cyber-outline flex-1 px-5 py-3">${confirmCancel}</button>
                <button type="button" data-action="confirm" class="btn-cyber flex-1 px-5 py-3">${confirmOk}</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay || event.target.dataset.action === "cancel") {
            overlay.remove();
            return;
        }

        if (event.target.dataset.action === "confirm") {
            window.location.href = url;
        }
    });
}

function declension(number, titles) {
    const cases = [2, 0, 1, 1, 1, 2];
    return titles[(number % 100 > 4 && number % 100 < 20) ? 2 : cases[(number % 10 < 5) ? number % 10 : 5]];
}

function getCartLabel(count) {
    if (currentLanguage === "en") {
        return count === 1 ? "1 product" : `${count} products`;
    }

    return `${count} ${declension(count, ["товар", "товара", "товаров"])}`;
}

function loadCart() {
    try {
        const stored = localStorage.getItem(localCartKey);
        const parsed = stored ? JSON.parse(stored) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(localCartKey, JSON.stringify(cart));
}

const PROMO_WHEEL_PRIZES = [
    { code: "FIGHT5", label: "-5%" },
    { code: "FIGHT10", label: "-10%" },
    { code: "FIGHTFREE", label: "Доставка 0₽" },
    { code: "FIGHT15", label: "-15%" },
    { code: "FIGHT7", label: "-7%" },
    { code: "FIGHT20", label: "-20%" },
    { code: "FIGHT12", label: "-12%" },
    { code: "FIGHT3", label: "-3%" },
];

const PROMO_WHEEL_COLORS = ["#c9a227", "#3a1216", "#8a2334", "#1a1512"];

let promoWheelRotation = 0;
let promoWheelSpinning = false;

function buildPromoWheel() {
    if (!promoWheel) {
        return;
    }

    const total = PROMO_WHEEL_PRIZES.length;
    const segAngle = 360 / total;

    const gradientStops = PROMO_WHEEL_PRIZES.map((_, i) => {
        const color = PROMO_WHEEL_COLORS[i % PROMO_WHEEL_COLORS.length];
        return `${color} ${i * segAngle}deg ${(i + 1) * segAngle}deg`;
    }).join(", ");
    promoWheel.style.background = `conic-gradient(from 0deg, ${gradientStops})`;

    promoWheel.querySelectorAll(".wheel-label").forEach(el => el.remove());

    const radius = 38;
    PROMO_WHEEL_PRIZES.forEach((prize, i) => {
        const centerAngleDeg = i * segAngle + segAngle / 2;
        const rad = ((centerAngleDeg - 90) * Math.PI) / 180;
        const x = 50 + radius * Math.cos(rad);
        const y = 50 + radius * Math.sin(rad);

        const label = document.createElement("span");
        label.className = "wheel-label";
        label.textContent = prize.label;
        label.style.left = `${x}%`;
        label.style.top = `${y}%`;
        promoWheel.appendChild(label);
    });
}

function spinPromoWheel() {
    if (!promoWheel || promoWheelSpinning) {
        return;
    }

    promoWheelSpinning = true;
    if (promoSpinBtn) {
        promoSpinBtn.disabled = true;
    }

    const total = PROMO_WHEEL_PRIZES.length;
    const segAngle = 360 / total;
    const prizeIndex = Math.floor(Math.random() * total);
    const targetCenter = prizeIndex * segAngle + segAngle / 2;
    const jitter = (Math.random() - 0.5) * segAngle * 0.6;
    const extraSpins = 5 + Math.floor(Math.random() * 3);

    const currentMod = ((promoWheelRotation % 360) + 360) % 360;
    const neededToTarget = (360 - targetCenter - currentMod + 360) % 360;
    promoWheelRotation += extraSpins * 360 + neededToTarget + jitter;

    promoWheel.style.transform = `rotate(${promoWheelRotation}deg)`;

    window.setTimeout(() => {
        promoWheelSpinning = false;
        if (promoSpinBtn) {
            promoSpinBtn.disabled = false;
        }
        showPromoResult(PROMO_WHEEL_PRIZES[prizeIndex]);
    }, 4200);
}

function showPromoResult(prize) {
    if (promoDiscountLabel) {
        promoDiscountLabel.textContent = prize.label;
    }
    if (promoCodeValue) {
        promoCodeValue.textContent = prize.code;
    }
    if (promoIdleState) {
        promoIdleState.classList.add("hidden");
    }
    if (promoResultState) {
        promoResultState.classList.remove("hidden");
    }
    if (promoCopyBtn) {
        promoCopyBtn.textContent = translateText("promo.copy") || "Копировать";
    }
}

function copyPromoCode() {
    if (!promoCodeValue || !promoCopyBtn) {
        return;
    }

    const code = promoCodeValue.textContent;
    const markCopied = () => {
        promoCopyBtn.textContent = translateText("promo.copied") || "Скопировано!";
        window.setTimeout(() => {
            promoCopyBtn.textContent = translateText("promo.copy") || "Копировать";
        }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(markCopied).catch(markCopied);
    } else {
        markCopied();
    }
}

function renderHits() {
    const hitsContainer = document.getElementById("hits-container");
    if (!hitsContainer || products.length === 0) {
        return;
    }

    hitsContainer.innerHTML = "";

    const hits = products.slice(0, 5);
    hits.forEach(product => {
        const stockBadge = product.stock <= 10 ? `<span class="hit-badge">HOT</span>` : "";
        const catalogText = currentLanguage === "en" ? "View catalog" : "В каталог";
        const card = `
            <div class="cards__item product-card">
                <div class="relative">
                    <img src="${product.imageUrl || product.image}" alt="${product.name}" loading="lazy" decoding="async" class="w-full aspect-square object-cover">
                    ${stockBadge}
                </div>
                <div class="p-3 sm:p-5">
                    <h3 class="font-semibold text-sm sm:text-lg text-white">${product.name}</h3>
                    <p class="text-[#666] text-xs sm:text-sm mt-2 line-clamp-2 font-mono">${product.description}</p>
                    <div class="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center mt-4 sm:mt-6">
                        <span class="price text-base sm:text-xl">${formatPrice(product.price)}</span>
                        <a href="catalog.html#shop" class="catalog-link btn-cyber-outline btn-lift inline-flex items-center justify-center w-full sm:w-auto px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm">${catalogText}</a>
                    </div>
                </div>
            </div>
        `;
        hitsContainer.insertAdjacentHTML("beforeend", card);
    });
}

function renderShopGrid(items) {
    if (!shopGrid) {
        return;
    }

    if (items.length === 0) {
        shopGrid.innerHTML = `
            <div class="col-span-full text-center py-16 text-[#666] font-mono">
                ${currentLanguage === "en" ? "> No products found. Choose another category." : "> Товары не найдены. Выберите другую категорию."}
            </div>
        `;
        return;
    }

    shopGrid.innerHTML = "";

    items.forEach(product => {
        const stockBadge = product.stock <= 10
            ? `<span class="stock-low">LOW ${product.stock}</span>`
            : "";
        const buyText = currentLanguage === "en" ? "+ Add to cart" : "+ В корзину";

        const card = `
            <div class="cards__item product-card">
                <div class="relative">
                    <img src="${product.imageUrl || product.image}" alt="${product.name}" loading="lazy" decoding="async" class="w-full aspect-square object-cover">
                    ${stockBadge}
                </div>
                <div class="p-3 sm:p-5">
                    <h3 class="font-semibold text-sm sm:text-lg text-white">${product.name}</h3>
                    <p class="text-[#666] text-xs sm:text-sm mt-2 line-clamp-2 font-mono">${product.description}</p>
                    <div class="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center mt-4 sm:mt-6">
                        <span class="price text-base sm:text-xl">${formatPrice(product.price)}</span>
                        <button class="buy-button btn-cyber btn-lift px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm" data-id="${product.id}">
                            ${buyText}
                        </button>
                    </div>
                </div>
            </div>
        `;

        shopGrid.insertAdjacentHTML("beforeend", card);
    });

    attachCartButtons(shopGrid);
}

function renderCategoryFilters() {
    if (!categoryFilters) {
        return;
    }

    const categories = ["all", ...new Set(products.map(product => product.category))];
    categoryFilters.innerHTML = categories.map(category => {
        const labels = categoryLabels[currentLanguage] || categoryLabels.ru;
        const label = labels[category] || category.charAt(0).toUpperCase() + category.slice(1);
        const isActive = category === "all";
        return `
            <button type="button" class="category-filter border border-[rgba(201,162,39,0.3)] bg-[#0a0a0f] px-5 py-3 text-sm font-medium text-[#888] transition hover:border-[#c9a227] hover:text-[#c9a227] ${isActive ? "active" : ""}" data-category="${category}">
                ${label}
            </button>
        `;
    }).join("");

    categoryFilters.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-category]");
        if (!button) {
            return;
        }

        const category = button.dataset.category;
        Array.from(categoryFilters.querySelectorAll("button")).forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        applyCategoryFilter(category);
    });
}

function applyCategoryFilter(category) {
    if (!shopGrid) {
        return;
    }

    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    renderShopGrid(filteredProducts);
}

function attachCartButtons(root) {
    const buyButtons = root.querySelectorAll(".buy-button");
    buyButtons.forEach(button => {
        button.addEventListener("click", () => {
            addProductToCart(button.dataset.id);
            button.textContent = currentLanguage === "en" ? "✓ ADDED" : "✓ ДОБАВЛЕНО";
            showToast(currentLanguage === "en" ? "Product added to cart" : "Товар добавлен в корзину");
        });
    });
}

function addProductToCart(productId) {
    const product = products.find(item => item.id === productId);
    if (!product) {
        return;
    }

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
        });
    }

    saveCart();
    updateCartUI();
}

function updateCartUI() {
    if (!cartCount || !cartItems || !cartTotal || !cartEmptyMessage) {
        return;
    }

    const totalProducts = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

    cartCount.textContent = getCartLabel(totalProducts);
    cartTotal.textContent = formatPrice(totalAmount);

    if (cartCount && cartCount.dataset && cartCount.dataset.label) {
        cartCount.dataset.label = getCartLabel(totalProducts);
    }

    if (cart.length === 0) {
        cartItems.innerHTML = "";
        cartEmptyMessage.classList.remove("hidden");
        return;
    }

    cartEmptyMessage.classList.add("hidden");
    renderCartItems();
}

function renderCartItems() {
    if (!cartItems) {
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const product = products.find(product => product.id === item.id);
        const maxCount = product ? product.stock : item.quantity;

        const card = `
            <div class="cards__item cart-item-card p-5 grid gap-4 sm:grid-cols-[1fr_auto] items-center">
                <div>
                    <h3 class="text-lg font-semibold text-white">${item.name}</h3>
                    <p class="text-[#666] mt-2 font-mono text-sm">${formatPrice(item.price)} × ${item.quantity} = <span class="price text-base">${formatPrice(item.price * item.quantity)}</span></p>
                </div>
                <div class="flex items-center gap-3">
                    <button type="button" class="cart-action-button text-[#888]" data-action="decrease" data-id="${item.id}">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <span class="text-white font-mono">${item.quantity}</span>
                    <button type="button" class="cart-action-button text-[#888]" data-action="increase" data-id="${item.id}" ${item.quantity >= maxCount ? "disabled" : ""}>
                        <i class="fa-solid fa-plus"></i>
                    </button>
                    <button type="button" class="cart-action-button text-[#8a2334]" data-action="remove" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

        cartItems.insertAdjacentHTML("beforeend", card);
    });

    cartItems.querySelectorAll("button[data-action]").forEach(button => {
        button.addEventListener("click", () => {
            const action = button.dataset.action;
            const productId = button.dataset.id;
            modifyCartItem(productId, action);
        });
    });
}

function modifyCartItem(productId, action) {
    const existingItem = cart.find(item => item.id === productId);
    if (!existingItem) {
        return;
    }

    if (action === "increase") {
        const product = products.find(item => item.id === productId);
        if (product && existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
        }
    }

    if (action === "decrease") {
        existingItem.quantity -= 1;
        if (existingItem.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }

    if (action === "remove") {
        cart = cart.filter(item => item.id !== productId);
    }

    saveCart();
    updateCartUI();
}

function toggleCheckoutPanel(show) {
    if (!checkoutPanel) {
        return;
    }

    checkoutPanel.classList.toggle("hidden", !show);
    if (show) {
        checkoutPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function handlePaymentMethodChange() {
    if (!paymentMethodInput || !cardFields) {
        return;
    }

    cardFields.classList.toggle("hidden", paymentMethodInput.value !== "card");
}

async function loadProducts() {
    try {
        products = refreshLocalizedProducts();

        if (categoryFilters) {
            renderCategoryFilters();
            applyCategoryFilter("all");
        } else if (shopGrid) {
            renderShopGrid(products);
        }

        if (document.getElementById("hits-container")) {
            renderHits();
        }

        updateCartUI();
    } catch (error) {
        console.error(error);

        if (shopGrid) {
            shopGrid.innerHTML = `
                <div class="col-span-full text-center py-16 text-[#8a2334] font-mono">
                    &gt; ERROR: Ошибка загрузки каталога.
                </div>
            `;
        }
    }
}

function validateCardFields(formData) {
    const cardNumber = formData.get("cardNumber")?.toString().replace(/\s+/g, "") || "";
    const expiry = formData.get("cardExpiry")?.toString() || "";
    const cvc = formData.get("cardCvc")?.toString() || "";

    if (cardNumber.length < 12 || !/^\d+$/.test(cardNumber)) {
        return "Введите корректный номер карты.";
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        return "Введите дату истечения карты в формате ММ/ГГ.";
    }

    if (!/^\d{3,4}$/.test(cvc)) {
        return "Введите корректный CVC/CVV код.";
    }

    return "";
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    if (!checkoutForm || !checkoutSuccess) {
        return;
    }

    if (cart.length === 0) {
        alert(currentLanguage === "en" ? "Your cart is empty. Add a product before checkout." : "Ваша корзина пуста. Добавьте товар перед оформлением заказа.");
        return;
    }

    const formData = new FormData(checkoutForm);
    const name = formData.get("name")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const address = formData.get("address")?.toString().trim();
    const paymentMethod = formData.get("paymentMethod")?.toString();

    if (!name || !phone || !email || !address || !paymentMethod) {
        alert(currentLanguage === "en" ? "Please fill in all required fields." : "Пожалуйста, заполните все обязательные поля.");
        return;
    }

    if (paymentMethod === "card") {
        const error = validateCardFields(formData);
        if (error) {
            alert(currentLanguage === "en" ? "Enter a valid card number." : currentLanguage === "en" ? "Enter a valid card number." : error);
            return;
        }
    }

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const paymentLabel = paymentMethod === "card"
        ? (currentLanguage === "en" ? "Online card payment" : "Онлайн-оплата картой")
        : paymentMethod === "cash"
            ? (currentLanguage === "en" ? "Cash on delivery" : "Наличные при доставке")
            : (currentLanguage === "en" ? "Bank transfer" : "Банковский перевод");

    checkoutSuccess.innerHTML = currentLanguage === "en"
        ? `
            <p class="font-semibold mb-2">&gt; TRANSACTION COMPLETE</p>
            <p>Thank you, ${name}. Your order for <strong class="price text-base">${formatPrice(totalAmount)}</strong> has been accepted.</p>
            <p>Payment: <strong>${paymentLabel}</strong>.</p>
            <p>We will contact you at <strong>${phone}</strong>.</p>
        `
        : `
            <p class="font-semibold mb-2">&gt; TRANSACTION COMPLETE</p>
            <p>Спасибо, ${name}. Заказ на <strong class="price text-base">${formatPrice(totalAmount)}</strong> принят.</p>
            <p>Оплата: <strong>${paymentLabel}</strong>.</p>
            <p>Свяжемся по телефону <strong>${phone}</strong>.</p>
        `;

    checkoutSuccess.classList.remove("hidden");
    clearCart();
    checkoutForm.reset();
    handlePaymentMethodChange();
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
}

function initialize() {
    applyTheme();

    document.querySelectorAll(".lang-btn").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    document.querySelectorAll(".theme-btn").forEach(button => {
        button.addEventListener("click", () => {
            setTheme(button.dataset.themeBtn);
        });
    });

    const moreButton = document.querySelector("#moreButton");
    if (moreButton) {
        moreButton.addEventListener("click", function () {
            showToast(currentLanguage === "en" ? "Thanks for your interest in our products!" : "Спасибо за интерес к нашим товарам!");
        });
    }

    document.addEventListener("click", (event) => {
        const catalogLink = event.target.closest(".catalog-link");
        if (catalogLink) {
            event.preventDefault();
            showCatalogConfirm(catalogLink.getAttribute("href"));
        }
    });

    if (checkoutOpen) {
        checkoutOpen.addEventListener("click", () => toggleCheckoutPanel(true));
    }

    if (checkoutClose) {
        checkoutClose.addEventListener("click", () => toggleCheckoutPanel(false));
    }

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", handleCheckoutSubmit);
    }

    if (paymentMethodInput) {
        paymentMethodInput.addEventListener("change", handlePaymentMethodChange);
    }

    if (promoWheel) {
        buildPromoWheel();
    }

    if (promoSpinBtn) {
        promoSpinBtn.addEventListener("click", spinPromoWheel);
    }

    if (promoAgainBtn) {
        promoAgainBtn.addEventListener("click", () => {
            if (promoResultState) {
                promoResultState.classList.add("hidden");
            }
            if (promoIdleState) {
                promoIdleState.classList.remove("hidden");
            }
        });
    }

    if (promoCopyBtn) {
        promoCopyBtn.addEventListener("click", copyPromoCode);
    }

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = !mobileMenu.classList.contains("hidden");
            mobileMenu.classList.toggle("hidden", isOpen);
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-bars text-lg"></i>'
                : '<i class="fa-solid fa-xmark text-lg"></i>';
        });

        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = '<i class="fa-solid fa-bars text-lg"></i>';
            });
        });
    }

    applyLanguage();
    loadProducts();
}

document.addEventListener("DOMContentLoaded", initialize);
