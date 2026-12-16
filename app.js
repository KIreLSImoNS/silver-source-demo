/* Общий скрипт сайта «Серебряный источник»: шапка, подвал, корзина, каталог. */
(function () {
  /* ===== данные (меняются здесь) ===== */
  var SHOP = {
    phone: "+7 (3496) 39-62-39",
    phoneHref: "+73496396239",
    phones2: "45-43-45, +7 (922) 285-22-99",
    address: "г. Ноябрьск, ул. Магистральная, 113 Г",
    vk: "https://vk.com/club85059569"
  };
  // Каталог компании: https://serebryanyistochnik.veel.shop/
  var PRODUCTS = [
    {"id": "w19", "group": "water", "name": "Вода «Ноябрьская. Серебряный Источник»", "vol": "18,9 л", "price": 435, "short": "18,9 л", "photo": "voda-19l.png", "minimum": 2, "kind": "l19"},
    {"id": "w10", "group": "water", "name": "Вода «Ноябрьская. Серебряный Источник»", "vol": "10 л", "price": 265, "short": "10 л", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/62/images/main/27_smallWebp_1.webp", "minimum": 2, "kind": "l19"},
    {"id": "w19-disposable", "group": "water", "name": "Вода «Ноябрьская. Серебряный Источник»", "vol": "18,9 л, одноразовая тара", "price": 680, "short": "18,9 л однораз.", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/63/images/main/25_smallWebp_1.webp", "minimum": 2, "kind": "l19"},
    {"id": "w5", "group": "water", "name": "Вода «Ноябрьская. Серебряный Источник»", "vol": "5 л", "price": 135, "short": "5 л", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/64/images/main/26_smallWebp_1.webp", "minimum": 2, "kind": "l5"},
    {"id": "ncw12", "group": "water", "name": "Вода NCW", "vol": "0,5 л × 12 шт.", "price": 780, "short": "12 × 0,5 л", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/66/images/main/39_smallWebp_1.webp", "minimum": 2, "kind": "set"},
    {"id": "empty", "group": "water", "name": "Пустая тара", "vol": "", "price": 840, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/72/images/main/13_smallWebp_1.webp", "minimum": 2, "kind": ""},
    {"id": "lapochka", "group": "water", "name": "Напиток «Лапочка Ягель»", "vol": "Чёрная смородина и базилик, банка", "price": 290, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/180/images/main/127_smallWebp_1.webp", "minimum": 1, "kind": ""}
  ];
  var PUMPS = [
    {"id": "lesoto-universal", "group": "pump", "name": "Помпа механическая LESOTO Universal", "vol": "", "price": 945, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/87/images/main/35_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "mini", "group": "pump", "name": "Помпа мини", "vol": "", "price": 525, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/89/images/main/68_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "hotfrost-a6", "group": "pump", "name": "Помпа механическая HotFrost А6", "vol": "", "price": 525, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/158/images/main/114_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "hotfrost-a25", "group": "pump", "name": "Помпа механическая HotFrost А25", "vol": "", "price": 945, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/159/images/main/116_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "parma", "group": "pump", "name": "Помпа механическая Парма", "vol": "", "price": 945, "short": "", "photo": "https://kubanwater.ru/upload/iblock/5e2/a1w0urzmxihkaw1jk1v5k42g3vbhobj0/parma_blue_grey_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "aquandlike", "group": "pump", "name": "Помпа электрическая AquANDLike", "vol": "Для 19 л, двойной насос, синяя", "price": 1450, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/173/images/main/120_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "folding-pump", "group": "pump", "name": "Помпа электрическая со складным носиком", "vol": "Для 19 л, белая", "price": 1100, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/174/images/main/121_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "hotfrost-a22", "group": "pump", "name": "Помпа электрическая HotFrost A22", "vol": "", "price": 1900, "short": "", "photo": "https://www.hotfrost.ru/admin/images/products/71518/thumb1000_2475_1582096912.png", "minimum": 1, "kind": "pump"},
    {"id": "hotfrost-a19", "group": "pump", "name": "Помпа электрическая HotFrost A19", "vol": "", "price": 2300, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/177/images/main/124_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "hotfrost-a18", "group": "pump", "name": "Помпа электрическая HotFrost A18", "vol": "", "price": 2300, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/178/images/main/122_smallWebp_1.webp", "minimum": 1, "kind": "pump"},
    {"id": "hotfrost-a34", "group": "pump", "name": "Помпа электрическая HotFrost А34", "vol": "", "price": 800, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/179/images/main/125_smallWebp_1.webp", "minimum": 1, "kind": "pump"}
  ];
  var EQUIP = [
    {"id": "vatten-v45", "group": "equip", "name": "Кулер VATTEN V45", "vol": "В ассортименте", "price": 24990, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/156/images/main/112_smallWebp_1.webp", "minimum": 1, "kind": "cooler"},
    {"id": "cups", "group": "equip", "name": "Стаканы одноразовые", "vol": "200 мл, 100 шт.", "price": 275, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/86/images/main/37_smallWebp_1.webp", "minimum": 1, "kind": "cooler"},
    {"id": "vatten-v08", "group": "equip", "name": "Кулер VATTEN V08", "vol": "", "price": 23730, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/151/images/main/107_smallWebp_1.webp", "minimum": 1, "kind": "cooler"},
    {"id": "vatten-v42ne", "group": "equip", "name": "Кулер напольный VATTEN V42NE", "vol": "", "price": 19320, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/154/images/main/110_smallWebp_1.webp", "minimum": 1, "kind": "cooler"},
    {"id": "bottle-cover", "group": "equip", "name": "Чехол на бутыль", "vol": "", "price": 1470, "short": "", "photo": "https://content1.rozetka.com.ua/goods/images/big/612715848.jpg", "examplePhoto": true, "minimum": 1, "kind": "cooler"},
    {"id": "vatten-v46we", "group": "equip", "name": "Кулер VATTEN V46WE", "vol": "", "price": 19530, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/157/images/main/113_smallWebp_1.webp", "minimum": 1, "kind": "cooler"},
    {"id": "vatten-l50", "group": "equip", "name": "Кулер с чайным столиком VATTEN L50", "vol": "", "price": 25410, "short": "", "photo": "https://all-coolers.ru/wa-data/public/shop/products/54/19/1954/images/8012/8012.970.jpg", "examplePhoto": true, "minimum": 1, "kind": "cooler"},
    {"id": "cup-holder", "group": "equip", "name": "Стаканодержатель на магните", "vol": "", "price": 1575, "short": "", "photo": "https://aqua-work.ru/dl_images/large/1c-good-02847-photo.jpg", "examplePhoto": true, "minimum": 1, "kind": "cooler"},
    {"id": "jxd-1", "group": "equip", "name": "Кулер напольный 1.5-JXD-1 ПЭ YLR", "vol": "Серебряный", "price": 13125, "short": "", "photo": "https://www.truewater.ru/upload/iblock/758/75843c7f55863187e911e700d0721826.png", "examplePhoto": true, "minimum": 1, "kind": "cooler"},
    {"id": "c36", "group": "equip", "name": "Кулер настольный Aqua Well BH-YLR-36TD", "vol": "", "price": 7665, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/170/images/main/118_smallWebp_1.webp", "minimum": 1, "kind": "cooler"},
    {"id": "jx-13", "group": "equip", "name": "Кулер напольный Aqua Well 1.5-JX-13", "vol": "", "price": 13125, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/171/images/main/119_smallWebp_1.webp", "minimum": 1, "kind": "cooler"}
  ];
  var SERVICES = [
    {"id": "sanitation", "group": "service", "name": "Санобработка кулера", "vol": "", "price": 4200, "short": "", "photo": "https://cdn.appsol.ru/serebryanyistochnik.aqua-delivery.ru/product/71/images/main/12_smallWebp_1.webp", "minimum": 2, "kind": ""}
  ];
  var CATALOG = [
    {id: "water", name: "Вода, напитки и тара", items: PRODUCTS},
    {id: "pump", name: "Помпы", items: PUMPS},
    {id: "equip", name: "Кулеры и комплектующие", items: EQUIP},
    {id: "service", name: "Услуги", items: SERVICES}
  ];
  var QUICK_WATER = PRODUCTS.filter(function (p) { return p.short; });
  var ALL_PRODUCTS = PRODUCTS.concat(PUMPS, EQUIP, SERVICES);
  var INFO = {
    c36: {
      images: ["kuler-aqua-well-36td.jpg", "kuler-aqua-well-36td-2.jpg", "kuler-aqua-well-36td-3.jpg"],
      lead: "Настольный кулер с двумя кранами: горячая вода для чая и холодная для питья. Бутыль 19 л ставится сверху. Компактный, помещается на столе или тумбе.",
      points: ["Горячая и холодная вода", "Два крана: красный горячая, синий холодная", "Индикаторы нагрева и охлаждения", "Поддон для капель"],
      specs: [
        ["Тип", "Настольный, бутыль 19 л сверху"],
        ["Охлаждение", "Электронное"],
        ["Мощность нагрева", "550 Вт"],
        ["Мощность охлаждения", "75 Вт"],
        ["Производительность нагрева", "5 л/час"],
        ["Производительность охлаждения", "0,7 л/час"],
        ["Температура горячей воды", "+90 °C"],
        ["Температура холодной воды", "+15 °C"],
        ["Размеры (Ш × Г × В)", "320 × 320 × 430 мм"],
        ["Вес", "3,5 кг"],
        ["Цвет", "Белый"]
      ],
      note: "Характеристики приведены по данным поставщика. Точные значения смотрите в паспорте кулера или уточняйте у менеджера."
    }
  };
  // Часы доставки: будни до 20:00, выходные до 17:00

  /* Адрес сервиса, который принимает заказы (см. папку order-endpoint). Пока пусто: заказ только показывается как демо. */
  var ORDER_ENDPOINT = "";
  // Ключ Яндекс Карт (JavaScript API и HTTP Геокодер). Пусто = используется карта OpenStreetMap.
  var YANDEX_KEY = "";
  // Ключ "Геосаджест" (подсказки адреса). Пусто = подсказки берутся из OpenStreetMap, их меньше.
  var YANDEX_SUGGEST_KEY = "";
  /* true: показывать примеры акций, отзывов и документов с пометкой «Пример». Перед запуском поставьте false. */
  var SHOW_EXAMPLES = true;
  var PROMOS = [
    {title:"Скидка на повторный заказ", text:"Здесь будет текст акции. Условия назовёт менеджер.", example:true},
    {title:"Подарок к кулеру", text:"Здесь будет текст акции для тех, кто берёт кулер или помпу.", example:true}
  ];
  var DOCS = [
    {title:"Протокол анализа воды", text:"Сюда добавим файл или скан от лаборатории.", example:true},
    {title:"Сертификат соответствия", text:"Сюда добавим документ, подтверждающий качество воды.", example:true}
  ];
  var REVIEWS = [
    {name:"Имя клиента", place:"Ноябрьск", text:"Здесь будет отзыв клиента о воде и доставке.", example:true},
    {name:"Имя клиента", place:"Ноябрьск, офис", text:"Здесь будет отзыв от организации, которая заказывает воду регулярно.", example:true}
  ];
  var NAV = [
    ["index.html", "Главная", "home"], ["catalog.html", "Каталог", "catalog"],
    ["delivery.html", "Доставка", "delivery"], ["office.html", "Для офиса", "office"],
    ["about.html", "О компании", "about"], ["contacts.html", "Контакты", "contacts"]
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return n.toLocaleString("ru-RU") + " ₽"; }
  function find(id) { return ALL_PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var gid = 0;
  var page = document.body.getAttribute("data-page") || "home";

  /* ===== рисунки (запасной вариант, если фото нет) ===== */
  function bottle(w, h) {
    var g = "bg" + (++gid);
    var p = "M" + .4*w + " " + .15*h + "C" + .4*w + " " + .22*h + "," + .08*w + " " + .2*h + "," + .08*w + " " + .32*h + "L" + .08*w + " " + .93*h + "Q" + .08*w + " " + h + " " + .2*w + " " + h + "L" + .8*w + " " + h + "Q" + .92*w + " " + h + " " + .92*w + " " + .93*h + "L" + .92*w + " " + .32*h + "C" + .92*w + " " + .2*h + "," + .6*w + " " + .22*h + "," + .6*w + " " + .15*h + "Z";
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" style="flex:none"><defs><linearGradient id="' + g + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--silver-c)"/><stop offset=".3" style="stop-color:var(--silver-a)"/><stop offset=".7" style="stop-color:var(--silver-b)"/><stop offset="1" style="stop-color:var(--silver-c)"/></linearGradient></defs>'
      + '<rect x="' + .37*w + '" y="0" width="' + .26*w + '" height="' + .08*h + '" rx="2" style="fill:var(--ink)"/>'
      + '<rect x="' + .4*w + '" y="' + .08*h + '" width="' + .2*w + '" height="' + .08*h + '" style="fill:var(--silver-b)"/>'
      + '<path d="' + p + '" fill="url(#' + g + ')" style="stroke:var(--ink);stroke-width:1.5"/>'
      + '<rect x="' + .08*w + '" y="' + .5*h + '" width="' + .84*w + '" height="' + .22*h + '" style="fill:var(--ink)"/>'
      + (w > 50 ? '<text x="' + .5*w + '" y="' + .64*h + '" text-anchor="middle" font-family="Unbounded,Arial,sans-serif" font-weight="500" font-size="' + Math.max(9, .1*w) + '" style="fill:var(--on-ink)">СИ</text>' : '')
      + '<rect x="' + .2*w + '" y="' + .34*h + '" width="' + .06*w + '" height="' + .12*h + '" rx="2" fill="#fff" opacity=".6"/></svg>';
  }
  function cooler() {
    var g = "cg" + (++gid);
    return '<svg width="104" height="176" viewBox="0 0 104 176" aria-hidden="true" style="flex:none"><defs><linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" style="stop-color:var(--silver-c)"/><stop offset=".35" style="stop-color:var(--silver-a)"/><stop offset="1" style="stop-color:var(--silver-b)"/></linearGradient></defs>'
      + '<rect x="30" y="2" width="44" height="46" rx="16" style="fill:var(--azure);fill-opacity:.35;stroke:var(--ink);stroke-width:1.5"/>'
      + '<rect x="12" y="46" width="80" height="126" rx="10" fill="url(#' + g + ')" style="stroke:var(--ink);stroke-width:1.5"/>'
      + '<rect x="26" y="62" width="52" height="14" rx="4" style="fill:var(--ink)"/>'
      + '<rect x="32" y="90" width="14" height="12" rx="3" style="fill:var(--azure)"/><rect x="58" y="90" width="14" height="12" rx="3" fill="#d6453d"/>'
      + '<rect x="24" y="130" width="56" height="8" rx="3" style="fill:var(--ink)"/></svg>';
  }
  function pump() {
    return '<svg width="80" height="150" viewBox="0 0 80 150" aria-hidden="true" style="flex:none"><rect x="14" y="4" width="46" height="40" rx="10" style="fill:var(--ink)"/><rect x="52" y="22" width="26" height="9" rx="4" style="fill:var(--ink)"/><circle cx="26" cy="18" r="4" style="fill:var(--green)"/><rect x="33" y="44" width="8" height="102" rx="3" style="fill:var(--silver-b);stroke:var(--ink);stroke-width:1.5"/></svg>';
  }
  function pic(kind) {
    if (kind === "cooler") return cooler();
    if (kind === "pump") return pump();
    if (kind === "l19") return bottle(104, 176);
    if (kind === "l5") return bottle(72, 120);
    if (kind === "l15") return bottle(42, 92);
    return bottle(42, 92) + bottle(42, 92) + bottle(42, 92);
  }

  /* ===== шапка, подвал, корзина ===== */
  var logoMark = '<svg width="46" height="46" viewBox="0 0 64 64" aria-hidden="true" style="flex:none"><defs><linearGradient id="lmS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F8FB"/><stop offset=".45" stop-color="#C5D3E0"/><stop offset="1" stop-color="#8FA5BA"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="#0B3A5E"/><path d="M32 12C32 12 18 28 18 37a14 14 0 0 0 28 0C46 28 32 12 32 12Z" fill="url(#lmS)"/><path d="M22 40q5-4 10 0t10 0" fill="none" stroke="#1B8EDB" stroke-width="2.6" stroke-linecap="round"/><path d="M24 46q4-3 8 0t8 0" fill="none" stroke="#1B8EDB" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><circle cx="32" cy="32" r="29" fill="none" stroke="url(#lmS)" stroke-width="2"/></svg>';

  var header = '<div class="demo-bar" id="demoBar" hidden><div class="wrap"><span>Макет для согласования. Цены и ассортимент из интернет-магазина компании.</span><button type="button" id="demoClose">Скрыть</button></div></div>'
    + '<header class="site-header"><div class="wrap">'
    + '<a class="brand" id="brand" href="index.html" aria-label="Серебряный источник, на главную">' + logoMark + '<span><b>Серебряный<br>источник</b></span></a>'
    + '<nav class="nav" id="nav" aria-label="Разделы">'
    + NAV.map(function (n) { return '<a href="' + n[0] + '"' + ((n[2] === page || (page === "product" && n[2] === "catalog")) ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join("")
    + '</nav>'
    + '<div class="head-actions"><a class="phone-link" href="tel:' + SHOP.phoneHref + '">' + SHOP.phone + '</a>'
    + '<button class="theme-btn" id="themeBtn" type="button" aria-label="Тёмная тема" title="Тёмная тема"></button>'
    + '<button class="btn btn-main cart-btn" id="cartOpen" type="button">Заказ <span class="count" id="cartCount">0</span></button></div>'
    + '<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="nav">Меню</button>'
    + '</div></header>';

  var footer = '<footer><div class="wrap"><span>© 2026 ООО «Серебряный Источник», Ноябрьск</span>'
    + '<span style="display:flex;gap:18px"><a href="help.html">Полезное</a><a href="' + SHOP.vk + '">ВКонтакте</a><a href="#top">Наверх</a></span></div></footer>'
    + '<div class="scrim" id="scrim"></div>'
    + '<aside class="drawer" id="drawer" aria-hidden="true" aria-label="Ваш заказ">'
    + '<div class="drawer-head"><h2>Ваш заказ</h2><button class="x" id="cartClose" type="button" aria-label="Закрыть">×</button></div>'
    + '<div class="lines" id="lines"></div>'
    + '<div id="repeatBox"></div>'
    + '<div class="total"><span>Итого</span><b id="cartTotal">0 ₽</b></div>'
    + '<form class="checkout" id="checkout">'
    + '<label class="f" for="cName">Имя<input id="cName" required autocomplete="name"></label>'
    + '<label class="f" for="cPhone">Телефон<input id="cPhone" type="tel" required autocomplete="tel"></label>'
    + '<label class="f" for="cAddr">Адрес доставки<input id="cAddr" required autocomplete="street-address"></label>'
    + '<button class="btn btn-ghost btn-wide" id="cPick" type="button">Выбрать на карте</button><input type="hidden" id="cMap">'
    + '<label class="f" for="cRepeat">Как часто привозить<select id="cRepeat"><option>Один раз</option><option>Каждую неделю</option><option>Раз в 2 недели</option><option>Раз в месяц</option></select></label>'
    + '<input class="hp" id="cHp" tabindex="-1" autocomplete="off" aria-hidden="true">'
    + '<button class="btn btn-green btn-wide" id="cSubmit" type="submit">Оформить заказ</button>'
    + '<p class="msg" id="cMsg" role="status"></p>'
    + '<p class="hint" id="cHint">Это макет: заказ никуда не отправляется.</p></form></aside>'
    + '<div class="toast" id="toast" role="status"></div>'
    + '<div class="mbar" id="mbar"><a class="btn btn-ghost" href="tel:' + SHOP.phoneHref + '">Позвонить</a><button class="btn btn-green" type="button" id="mbarOrder">Заказ <span id="mbarCount">0</span></button></div>';

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  if (ORDER_ENDPOINT) $("#cHint").hidden = true;
  if (lsGet("si_demo_hidden") !== "1") $("#demoBar").hidden = false;
  $("#demoClose").addEventListener("click", function () { $("#demoBar").hidden = true; lsSet("si_demo_hidden", "1"); });

  /* настоящий логотип, если положили logo.png */
  (function () {
    var im = new Image();
    im.onload = function () { $("#brand").innerHTML = '<img class="logo-img" src="logo.png" alt="Серебряный источник">'; };
    im.src = "logo.png";
  })();

  var nav = $("#nav"), mb = $("#menuBtn");
  mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });

  /* ===== корзина ===== */
  var cart = {};
  try { cart = JSON.parse(lsGet("si_cart") || "{}") || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { var p = find(k); if (!p || !Number.isInteger(cart[k]) || cart[k] <= 0) delete cart[k]; else cart[k] = Math.max(cart[k], p.minimum); });

  var tt;
  function toast(t) {
    var el = $("#toast"); el.textContent = t; el.classList.add("show");
    clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function add(id, n) { cart[id] = (cart[id] || 0) + Math.max(n || 1, cart[id] ? 1 : find(id).minimum); renderCart(); toast("Добавлено в заказ"); }
  function renderCart() {
    var ids = Object.keys(cart).filter(function (k) { return cart[k] > 0; });
    var count = 0, total = 0;
    ids.forEach(function (k) { count += cart[k]; total += cart[k] * find(k).price; });
    $("#cartCount").textContent = count;
    $("#mbarCount").textContent = count;
    $("#cartTotal").textContent = money(total);
    $("#lines").innerHTML = ids.length ? ids.map(function (k) {
      var p = find(k);
      return '<div class="line"><div><b>' + p.name + '</b><small>' + (p.vol ? p.vol + ' · ' : '') + money(p.price) + '</small></div><div class="lsum">' + money(p.price * cart[k]) + '</div>'
        + '<div class="stepper"><button type="button" data-m="' + k + '" aria-label="Меньше">−</button><input value="' + cart[k] + '" readonly aria-label="Количество"><button type="button" data-p="' + k + '" aria-label="Больше">+</button></div></div>';
    }).join("") : '<p class="empty">Пока пусто. Добавьте воду из каталога.</p>';
    lsSet("si_cart", JSON.stringify(cart));
    renderRepeat();
  }
  $("#lines").addEventListener("click", function (e) {
    var m = e.target.closest("[data-m]"), p = e.target.closest("[data-p]");
    if (m) { var k = m.getAttribute("data-m"); cart[k] = cart[k] > find(k).minimum ? cart[k] - 1 : 0; }
    if (p) { cart[p.getAttribute("data-p")]++; }
    renderCart();
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]");
    if (a) add(a.getAttribute("data-add"), 1);
  });
  var drawer = $("#drawer"), scrim = $("#scrim");
  function prefill() {
    var c = null;
    try { c = JSON.parse(lsGet("si_contact") || "null"); } catch (e) {}
    if (!c) return;
    if (!$("#cName").value) $("#cName").value = c.name || "";
    if (!$("#cPhone").value) $("#cPhone").value = c.phone || "";
    if (!$("#cAddr").value) $("#cAddr").value = c.address || "";
  }
  function openCart() { drawer.classList.add("open"); scrim.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); $("#cMsg").textContent = ""; prefill(); }
  function closeCart() { drawer.classList.remove("open"); scrim.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });
  function send(payload) {
    if (!ORDER_ENDPOINT) return Promise.resolve({demo: true});
    return fetch(ORDER_ENDPOINT, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(payload)})
      .then(function (r) { if (!r.ok) throw new Error("bad"); return {ok: true}; });
  }
  function cmsg(t, ok) { $("#cMsg").textContent = t; $("#cMsg").style.color = ok === false ? "var(--ink-2)" : ""; }
  $("#checkout").addEventListener("submit", function (e) {
    e.preventDefault();
    var ids = Object.keys(cart).filter(function (k) { return cart[k] > 0; });
    if (!ids.length) { cmsg("Сначала добавьте воду в заказ.", false); return; }
    if ($("#cHp").value) return;
    var total = 0;
    var items = ids.map(function (k) { var p = find(k); total += p.price * cart[k]; return {name: p.name, vol: p.vol, qty: cart[k], price: p.price}; });
    var contact = {name: $("#cName").value.trim(), phone: $("#cPhone").value.trim(), address: $("#cAddr").value.trim()};
    var btn = $("#cSubmit"); btn.disabled = true;
    send({type: "order", name: contact.name, phone: contact.phone, address: contact.address, map: $("#cMap").value, repeat: $("#cRepeat").value, items: items, total: total})
      .then(function (res) {
        var saved = {}; ids.forEach(function (k) { saved[k] = cart[k]; });
        lsSet("si_last", JSON.stringify({items: saved}));
        lsSet("si_contact", JSON.stringify(contact));
        if (res.demo) { cmsg("Заказ собран. В рабочей версии он уйдёт менеджеру."); }
        else { cart = {}; renderCart(); cmsg("Заказ отправлен. Менеджер перезвонит и подтвердит время доставки."); }
      })
      .catch(function () { cmsg("Не удалось отправить заказ. Позвоните нам: " + SHOP.phone, false); })
      .then(function () { btn.disabled = false; });
  });
  /* повтор прошлого заказа */
  function renderRepeat() {
    var box = $("#repeatBox"); if (!box) return;
    var any = Object.keys(cart).some(function (k) { return cart[k] > 0; });
    var last = null;
    try { last = JSON.parse(lsGet("si_last") || "null"); } catch (e) {}
    if (any || !last || !last.items) { box.innerHTML = ""; return; }
    var keys = Object.keys(last.items).filter(function (k) { return find(k) && Number.isInteger(last.items[k]) && last.items[k] > 0; });
    if (!keys.length) { box.innerHTML = ""; return; }
    box.innerHTML = '<button class="btn btn-ghost btn-wide" type="button" id="repeatBtn">Повторить прошлый заказ</button><p class="hint" style="margin-top:8px">'
      + keys.map(function (k) { var p = find(k); return Math.max(last.items[k], p.minimum) + " × " + p.name + (p.vol ? ", " + p.vol : ""); }).join("; ") + '</p>';
    $("#repeatBtn").addEventListener("click", function () {
      cart = {}; keys.forEach(function (k) { cart[k] = Math.max(last.items[k], find(k).minimum); });
      renderCart(); toast("Прошлый заказ добавлен");
    });
  }
  $("#mbarOrder").addEventListener("click", openCart);
  renderCart();

  /* ===== карточки товаров ===== */
  function card(p) {
    var title = p.name + (p.vol ? ', ' + p.vol : '');
    if (page === "catalog" && p.short) {
      title = p.vol + " · " + p.name;
      if (p.id === "w19-disposable") title = "18,9 л в одноразовой таре · " + p.name;
    }
    var details = INFO[p.id] ? '<a class="stretch" href="product.html?id=' + p.id + '">' + title + '</a>' : title;
    var photoNote = p.examplePhoto ? '<small class="photo-note">Фото для примера</small>' : '';
    var photo = p.photo ? '<div class="pic"><img class="photo" src="' + p.photo + '" alt="' + title + '" loading="lazy"></div>' : '';
    var minimum = p.minimum > 1 ? '<p class="product-minimum">От ' + p.minimum + ' шт.</p>' : '';
    return '<article class="product">' + photo + photoNote + '<h3>' + details + '</h3>' + minimum
      + '<div class="buy"><span class="price">' + money(p.price) + '</span><button class="add" type="button" data-add="' + p.id + '">В заказ</button></div></article>';
  }
  // если файла .png нет, пробуем .jpg; если и его нет, остаётся рисунок
  function photoFallback(im) {
    function ok() { if (/\.png/.test(im.src)) im.classList.add("cut"); if (im.parentNode) im.parentNode.classList.add("has-photo"); } // фото загрузилось: рисунок под ним прячем
    im.addEventListener("load", ok);
    if (im.complete && im.naturalWidth) ok();
    im.addEventListener("error", function () {
      if (!im.dataset.tried && /\.png$/.test(im.src)) { im.dataset.tried = "1"; im.src = im.src.replace(/\.png$/, ".jpg"); }
      else im.remove();
    });
  }
  function fillCards(el, list) {
    el.innerHTML = list.map(card).join("");
    $$("img.photo", el).forEach(function (im) {
      photoFallback(im);
    });
  }

  var popular = $("#popular");
  if (popular) fillCards(popular, ["w19", "w10", "w5"].map(find));

  var catalog = $("#catalog-root");
  if (catalog) {
    var filter = "all";
    var renderCatalog = function () {
      var groups = CATALOG.filter(function (group) { return filter === "all" || filter === group.id; });
      catalog.innerHTML = groups.map(function (group, index) {
        return '<h3 class="group-title' + (index ? ' second' : '') + '">' + group.name
          + '</h3><div class="products" id="group-' + group.id + '"></div>';
      }).join("");
      groups.forEach(function (group) { fillCards($("#group-" + group.id), group.items); });
    };
    $$(".tab").forEach(function (t) {
      t.addEventListener("click", function () {
        filter = t.getAttribute("data-f");
        $$(".tab").forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
        renderCatalog();
      });
    });
    renderCatalog();
  }

  /* ===== быстрый заказ на главной ===== */
  var quick = $("#quick");
  if (quick) {
    $("#qVolume").innerHTML = QUICK_WATER.map(function (p, i) {
      return '<label><input type="radio" name="qv" value="' + p.id + '"' + (i === 0 ? ' checked' : '') + '><span>' + p.short + '</span></label>';
    }).join("");
    var qSel = function () { return find(document.querySelector('input[name="qv"]:checked').value); };
    var qQty = function () { var n = parseInt($("#qQty").value, 10); return Number.isNaN(n) ? qSel().minimum : Math.max(qSel().minimum, Math.min(n, 99)); };
    var qRender = function () {
      var p = qSel(), n = qQty();
      $("#qQty").min = p.minimum;
      $("#qTotal").textContent = money(p.price * n);
      $("#qPerUnit").textContent = money(p.price) + (p.id === "ncw12" ? " за упаковку" : " за бутыль") + " · от " + p.minimum + " шт.";
    };
    quick.addEventListener("input", qRender);
    $("#qMinus").addEventListener("click", function () { $("#qQty").value = Math.max(qSel().minimum, qQty() - 1); qRender(); });
    $("#qPlus").addEventListener("click", function () { $("#qQty").value = Math.min(99, qQty() + 1); qRender(); });
    quick.addEventListener("submit", function (e) {
      e.preventDefault();
      add(qSel().id, qQty());
    });
    qRender();
  }

  /* ===== калькулятор для офиса ===== */
  var calc = $("#calc");
  if (calc) {
    var KG = 1.5; /* литров воды на человека в день, ориентир */
    var cRender = function () {
      var people = parseInt($("#oPeople").value, 10), days = parseInt($("#oDays").value, 10);
      var litres = people * KG * days;
      var water = find("w19");
      var bottleLitres = 18.9;
      var bottles = Math.max(water.minimum, Math.ceil(litres / bottleLitres));
      var dayLabel = days === 1 ? "рабочий день" : (days <= 4 ? "рабочих дня" : "рабочих дней");
      $("#oPeriod").textContent = "Заказ на " + days + " " + dayLabel;
      $("#oPeopleOut").textContent = people;
      $("#oDaysOut").textContent = days;
      $("#oLitres").textContent = litres.toLocaleString("ru-RU") + " л";
      $("#oBottles").textContent = bottles;
      $("#oCost").textContent = money(bottles * water.price);
      calc.setAttribute("data-bottles", bottles);
    };
    calc.addEventListener("input", cRender);
    $("#oAdd").addEventListener("click", function () {
      var n = parseInt(calc.getAttribute("data-bottles"), 10) || 1;
      add("w19", n);
      toast("В заказ добавлено: " + n + " бут. по 18,9 л");
    });
    cRender();
  }

  /* ===== контакты ===== */
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.querySelector(b.getAttribute("data-copy")), txt = el.textContent;
      function fallback() {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
        toast("Номер выделен, скопируйте его");
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { toast("Номер скопирован"); }, fallback);
      } else fallback();
    });
  });
  var req = $("#reqForm");
  if (req) req.addEventListener("submit", function (e) {
    e.preventDefault();
    if ($("#rHp") && $("#rHp").value) return;
    var m = $("#reqMsg");
    send({type: "request", name: $("#rName").value.trim(), phone: $("#rPhone").value.trim(), text: $("#rText").value.trim()})
      .then(function (res) {
        m.textContent = res.demo ? "Заявка заполнена. В рабочей версии она уйдёт менеджеру." : "Заявка отправлена. Менеджер перезвонит вам.";
        req.reset();
      })
      .catch(function () { m.textContent = "Не удалось отправить заявку. Позвоните нам: " + SHOP.phone; });
  });


  /* ===== страница товара ===== */
  var pdRoot = $("#pdRoot");
  if (pdRoot) {
    var pid = (new URLSearchParams(location.search)).get("id") || "c36";
    var p = find(pid);
    if (!p) {
      pdRoot.innerHTML = '<div class="panel"><h1 style="font-size:1.6rem">Товар не найден</h1><p style="margin:12px 0 18px;color:var(--ink-2)">Возможно, ссылка устарела. Посмотрите весь каталог.</p><a class="btn btn-green" href="catalog.html">В каталог</a></div>';
      $("#pdCrumbs").innerHTML = '<a href="index.html">Главная</a> / <a href="catalog.html">Каталог</a>';
    } else {
      var d = INFO[pid] || {};
      var imgs = d.images && d.images.length ? d.images : [p.photo];
      document.title = p.name + ". Серебряный источник";
      $("#pdCrumbs").innerHTML = '<a href="index.html">Главная</a> / <a href="catalog.html">Каталог</a> / ' + p.name;
      var qty = 1;
      pdRoot.innerHTML = '<div class="pd">'
        + '<div class="pd-gal"><div class="pd-main" id="pdMain">' + pic(p.kind) + '<img class="photo" id="pdImg" src="' + imgs[0] + '" alt="' + p.name + '"></div>'
        + (imgs.length > 1 ? '<div class="pd-thumbs" id="pdThumbs">' + imgs.map(function (u, i) {
            return '<button type="button" class="pd-th" data-i="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Фото ' + (i + 1) + '"><img src="' + u + '" alt=""></button>';
          }).join("") + '</div>' : '') + '</div>'
        + '<div class="pd-info">'
        + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '')
        + '<h1>' + p.name + '</h1>'
        + (d.lead ? '<p class="lead-d">' + d.lead + '</p>' : '<p class="lead-d">' + p.note + '</p>')
        + '<div class="pd-buy"><span class="pd-price">' + money(p.price) + '</span>'
        + '<div class="stepper"><button type="button" id="pdMinus" aria-label="Меньше">−</button><input id="pdQty" type="number" min="1" max="99" value="1" inputmode="numeric" aria-label="Количество"><button type="button" id="pdPlus" aria-label="Больше">+</button></div>'
        + '<button class="btn btn-green" id="pdAdd" type="button">В заказ</button></div>'
        + '<p class="hint" id="pdSum"></p>'
        + (d.points ? '<ul class="pd-points">' + d.points.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>' : '')
        + '<p class="hint">Вопросы по выбору: <a href="tel:' + SHOP.phoneHref + '" style="color:var(--azure)">' + SHOP.phone + '</a></p>'
        + '</div></div>'
        + (d.specs ? '<div class="pd-specs"><h2>Характеристики</h2><dl>' + d.specs.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join("") + '</dl>'
            + (d.note ? '<p class="hint">' + d.note + '</p>' : '') + '</div>' : '');

      var img = $("#pdImg");
      photoFallback(img);
      $$(".pd-th img").forEach(function (im) { im.addEventListener("error", function () { im.parentNode.hidden = true; }); });
      var thumbs = $("#pdThumbs");
      if (thumbs) thumbs.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".pd-th") : null; if (!b) return;
        var i = parseInt(b.getAttribute("data-i"), 10), cur = $("#pdImg");
        if (!cur) return;
        cur.style.opacity = 0;
        setTimeout(function () { cur.src = imgs[i]; cur.style.opacity = 1; }, 130);
        $$(".pd-th").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      });
      var qIn = $("#pdQty");
      function pdQ() { var n = parseInt(qIn.value, 10); return Number.isNaN(n) ? qSel().minimum : Math.max(qSel().minimum, Math.min(n, 99)); }
      function pdRender() { var n = pdQ(); $("#pdSum").textContent = n > 1 ? "Итого: " + money(p.price * n) : ""; }
      $("#pdMinus").addEventListener("click", function () { qIn.value = Math.max(1, pdQ() - 1); pdRender(); });
      $("#pdPlus").addEventListener("click", function () { qIn.value = Math.min(99, pdQ() + 1); pdRender(); });
      qIn.addEventListener("input", pdRender);
      $("#pdAdd").addEventListener("click", function () { add(p.id, pdQ()); });
    }
  }

  /* ===== акции, документы, отзывы ===== */
  function shown(list) { return SHOW_EXAMPLES ? list : list.filter(function (x) { return !x.example; }); }
  function ex(x) { return x.example ? '<span class="ex">Пример</span>' : ""; }
  function fillBlock(listId, sectionId, list, html) {
    var box = $(listId); if (!box) return;
    var L = shown(list);
    if (!L.length) return;
    box.innerHTML = L.map(html).join("");
    $(sectionId).hidden = false;
  }
  fillBlock("#promos", "#promoSection", PROMOS, function (x) { return '<article class="promo"><span class="tag">Акция</span>' + ex(x) + '<h3>' + x.title + '</h3><p>' + x.text + '</p></article>'; });
  fillBlock("#docs", "#docSection", DOCS, function (x) { return '<article class="promo"><span class="tag">Документ</span>' + ex(x) + '<h3>' + x.title + '</h3><p>' + x.text + '</p></article>'; });
  fillBlock("#reviews", "#reviewSection", REVIEWS, function (x) { return '<article class="promo"><span class="tag">Отзыв</span>' + ex(x) + '<p style="color:var(--ink)">' + x.text + '</p><p><b>' + x.name + '</b>, ' + x.place + '</p></article>'; });


  /* загрузка Яндекс Карт один раз (нужна и для карты, и для подсказок) */
  var ymQueue = [], ymState = 0; // 0 не грузили, 1 грузим, 2 готово, 3 ошибка
  function ymLoad(ok, fail) {
    if (ymState === 2) { ok(); return; }
    if (ymState === 3) { fail(); return; }
    ymQueue.push([ok, fail]);
    if (ymState === 1) return;
    ymState = 1;
    var sc = document.createElement("script");
    sc.src = "https://api-maps.yandex.ru/2.1/?apikey=" + encodeURIComponent(YANDEX_KEY)
      + (YANDEX_SUGGEST_KEY ? "&suggest_apikey=" + encodeURIComponent(YANDEX_SUGGEST_KEY) : "") + "&lang=ru_RU";
    sc.onload = function () { ymaps.ready(function () { ymState = 2; ymQueue.forEach(function (q) { q[0](); }); ymQueue = []; }); };
    sc.onerror = function () { ymState = 3; ymQueue.forEach(function (q) { q[1](); }); ymQueue = []; };
    document.head.appendChild(sc);
  }

  /* ===== выбор адреса на карте (Leaflet + OpenStreetMap) ===== */
  var CENTER = [63.2010, 75.4500]; // Ноябрьск
  var mapBox, map, marker, mapPos = null, mapReady = false;

  function loadLeaflet(cb, fail) {
    if (window.L) { cb(); return; }
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(css);
    var js = document.createElement("script");
    js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    js.onload = cb; js.onerror = fail;
    document.head.appendChild(js);
  }

  function buildMapBox() {
    mapBox = document.createElement("div");
    mapBox.className = "mapbox";
    mapBox.hidden = true;
    mapBox.innerHTML = '<div class="mapbox-in" role="dialog" aria-modal="true" aria-label="Адрес на карте">'
      + '<div class="mapbox-head"><b>Выберите адрес на карте</b><button class="x" id="mapClose" type="button" aria-label="Закрыть">×</button></div>'
      + '<form class="mapbox-search" id="mapSearch"><input id="mapQ" placeholder="Найти улицу или дом" aria-label="Поиск адреса"><button class="btn btn-ghost" type="submit">Найти</button></form>'
      + '<div id="mapEl" class="mapbox-map"></div>'
      + '<p class="hint" id="mapAddr">Нажмите на карту, где нужно оставить воду.</p>'
      + '<div class="mapbox-foot"><button class="btn btn-green" id="mapOk" type="button" disabled>Использовать этот адрес</button></div>'
      + '</div>';
    document.body.appendChild(mapBox);
    $("#mapClose").addEventListener("click", closeMap);
    mapBox.addEventListener("click", function (e) { if (e.target === mapBox) closeMap(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !mapBox.hidden) closeMap(); });
    $("#mapOk").addEventListener("click", function () {
      if (!mapPos) return;
      $("#cAddr").value = mapPos.text;
      $("#cMap").value = "https://yandex.ru/maps/?pt=" + mapPos.lng.toFixed(6) + "," + mapPos.lat.toFixed(6) + "&z=18&l=map";
      closeMap();
      toast("Адрес подставлен. Добавьте квартиру и подъезд");
      $("#cAddr").focus();
    });
    $("#mapSearch").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = $("#mapQ").value.trim(); if (!q) return;
      if (YANDEX_KEY) {
        ymaps.geocode(/ноябрьск/i.test(q) ? q : "Ноябрьск, " + q, {results: 1}).then(function (r) {
          var g = r.geoObjects.get(0);
          if (!g) { $("#mapAddr").textContent = "Ничего не нашли. Попробуйте иначе или нажмите на карту."; return; }
          var c = g.geometry.getCoordinates();
          setPoint(c[0], c[1], true);
        }, function () { $("#mapAddr").textContent = "Поиск сейчас недоступен. Нажмите на карту."; });
        return;
      }
      var url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=ru&countrycodes=ru&q="
        + encodeURIComponent(/ноябрьск/i.test(q) ? q : "Ноябрьск, " + q);
      fetch(url).then(function (r) { return r.json(); }).then(function (a) {
        if (!a.length) { $("#mapAddr").textContent = "Ничего не нашли. Попробуйте иначе или нажмите на карту."; return; }
        setPoint(parseFloat(a[0].lat), parseFloat(a[0].lon), true);
      }).catch(function () { $("#mapAddr").textContent = "Поиск сейчас недоступен. Нажмите на карту."; });
    });
  }

  function shortAddr(d) {
    var a = d.address || {};
    var street = a.road || a.pedestrian || a.residential || a.suburb || "";
    var city = a.city || a.town || a.village || "Ноябрьск";
    var line = [city];
    if (street) line.push(street + (a.house_number ? ", " + a.house_number : ""));
    else if (d.display_name) return d.display_name.split(", ").slice(0, 3).join(", ");
    return line.join(", ");
  }

  var geoTimer = 0;
  function setPoint(lat, lng, pan) {
    if (YANDEX_KEY) {
      if (!marker) { marker = new ymaps.Placemark([lat, lng]); map.geoObjects.add(marker); } else marker.geometry.setCoordinates([lat, lng]);
      if (pan) map.setCenter([lat, lng], 17);
    } else {
      if (!marker) marker = L.marker([lat, lng]).addTo(map); else marker.setLatLng([lat, lng]);
      if (pan) map.setView([lat, lng], 17);
    }
    mapPos = {lat: lat, lng: lng, text: lat.toFixed(5) + ", " + lng.toFixed(5)};
    $("#mapOk").disabled = false;
    $("#mapAddr").textContent = "Определяем адрес...";
    var my = ++geoTimer;
    function fail() {
      if (my !== geoTimer) return;
      $("#mapAddr").textContent = "Адрес не определился, подставим точку на карте. Допишите адрес вручную.";
    }
    if (YANDEX_KEY) {
      ymaps.geocode([lat, lng], {results: 1}).then(function (r) {
        if (my !== geoTimer) return;
        var g = r.geoObjects.get(0);
        if (!g) { fail(); return; }
        mapPos.text = String(g.getAddressLine()).replace(/^Россия,\s*(Ямало-Ненецкий автономный округ,\s*)?/, "");
        $("#mapAddr").textContent = "Адрес: " + mapPos.text;
      }, fail);
      return;
    }
    fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&accept-language=ru&lat=" + lat + "&lon=" + lng)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (my !== geoTimer) return;
        mapPos.text = shortAddr(d);
        $("#mapAddr").textContent = "Адрес: " + mapPos.text;
      })
      .catch(fail);
  }

  function openMap() {
    if (!mapBox) buildMapBox();
    mapBox.hidden = false;
    document.body.classList.add("map-open");
    if (mapReady) { setTimeout(function () { if (YANDEX_KEY) map.container.fitToViewport(); else map.invalidateSize(); }, 50); return; }
    $("#mapAddr").textContent = "Загружаем карту...";
    if (YANDEX_KEY) {
      ymLoad(function () {
        map = new ymaps.Map("mapEl", {center: CENTER, zoom: 13, controls: ["zoomControl"]});
        map.events.add("click", function (e) { var c = e.get("coords"); setPoint(c[0], c[1], false); });
        mapReady = true;
        $("#mapAddr").textContent = "Нажмите на карту, где нужно оставить воду.";
      }, function () { $("#mapAddr").textContent = "Карта не загрузилась. Введите адрес вручную."; });
      return;
    }
    loadLeaflet(function () {
      map = L.map("mapEl", {center: CENTER, zoom: 13});
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      map.on("click", function (e) { setPoint(e.latlng.lat, e.latlng.lng, false); });
      mapReady = true;
      $("#mapAddr").textContent = "Нажмите на карту, где нужно оставить воду.";
      setTimeout(function () { map.invalidateSize(); }, 50);
    }, function () {
      $("#mapAddr").textContent = "Карта не загрузилась. Введите адрес вручную.";
    });
  }
  function closeMap() { mapBox.hidden = true; document.body.classList.remove("map-open"); }
  var pickBtn = $("#cPick");
  if (pickBtn) pickBtn.addEventListener("click", openMap);

  /* ===== подсказки адреса при вводе (Photon, данные OpenStreetMap) ===== */
  (function () {
    var inp = $("#cAddr"); if (!inp) return;
    var wrap = inp.parentNode; // label.f
    var list = document.createElement("ul");
    list.className = "suggest"; list.id = "cSuggest"; list.setAttribute("role", "listbox"); list.hidden = true;
    wrap.style.position = "relative";
    wrap.appendChild(list);
    inp.setAttribute("role", "combobox");
    inp.setAttribute("aria-autocomplete", "list");
    inp.setAttribute("aria-controls", "cSuggest");
    inp.setAttribute("aria-expanded", "false");
    var items = [], cur = -1, timer = 0, ctl = null;

    function hide() { list.hidden = true; inp.setAttribute("aria-expanded", "false"); cur = -1; }
    function mark() {
      Array.prototype.forEach.call(list.children, function (li, i) { li.setAttribute("aria-selected", i === cur ? "true" : "false"); });
    }
    function pick(i) {
      var it = items[i]; if (!it) return;
      inp.value = it.text;
      $("#cMap").value = it.lat ? "https://yandex.ru/maps/?pt=" + it.lon.toFixed(6) + "," + it.lat.toFixed(6) + "&z=18&l=map" : "";
      if (it.geo && window.ymaps && ymaps.geocode) {
        ymaps.geocode(it.geo, {results: 1}).then(function (r) {
          var g = r.geoObjects.get(0); if (!g) return;
          var c = g.geometry.getCoordinates();
          $("#cMap").value = "https://yandex.ru/maps/?pt=" + c[1].toFixed(6) + "," + c[0].toFixed(6) + "&z=18&l=map";
        });
      }
      hide();
      inp.focus();
    }
    var CUT = /^Россия,\s*(Ямало-Ненецкий автономный округ,\s*)?/;
    function askYandex(q) {
      ymLoad(function () {
        ymaps.suggest("Ноябрьск, " + q, {boundedBy: [[63.1, 75.2], [63.3, 75.7]], strictBounds: true, results: 7}).then(function (arr) {
          if (inp.value.trim() !== q) return; // уже печатают дальше
          show(arr.map(function (x) { return {text: String(x.value).replace(CUT, ""), lat: 0, lon: 0, geo: x.value}; }));
        }, function () {});
      }, function () {});
    }
    function toText(pr) {
      var line = "";
      if (pr.street) line = pr.street + (pr.housenumber ? ", " + pr.housenumber : "");
      else if (pr.name) line = pr.name;
      if (/^[\x00-\x7f\s]+$/.test(line)) return ""; // пропускаем варианты только на латинице
      return line ? "Ноябрьск, " + line : "";
    }
    function show(arr) {
      items = arr;
      if (!arr.length) { hide(); return; }
      list.innerHTML = arr.map(function (it, i) { return '<li role="option" id="cSg' + i + '" aria-selected="false">' + it.text.replace(/</g, "&lt;") + '</li>'; }).join("");
      list.hidden = false; inp.setAttribute("aria-expanded", "true"); cur = -1;
    }
    function ask(q) {
      if (ctl && ctl.abort) ctl.abort();
      ctl = window.AbortController ? new AbortController() : null;
      var url = "https://photon.komoot.io/api/?limit=10&lat=63.201&lon=75.45&bbox=75.2,63.1,75.7,63.3&q=" + encodeURIComponent(q);
      fetch(url, ctl ? {signal: ctl.signal} : {}).then(function (r) { return r.json(); }).then(function (d) {
        var seen = {}, out = [];
        (d.features || []).forEach(function (f) {
          var pr = f.properties || {}, c = (f.geometry || {}).coordinates || [];
          var t = toText(pr);
          if (!t || seen[t]) return;
          seen[t] = 1;
          out.push({text: t, lon: c[0], lat: c[1]});
        });
        show(out);
      }).catch(function () { /* нет сети или отмена: просто без подсказок */ });
    }
    inp.addEventListener("input", function () {
      $("#cMap").value = "";
      clearTimeout(timer);
      var q = inp.value.trim();
      if (q.length < 3) { hide(); return; }
      timer = setTimeout(function () { if (YANDEX_KEY && YANDEX_SUGGEST_KEY) askYandex(q); else ask(q); }, 350);
    });
    inp.addEventListener("keydown", function (e) {
      if (list.hidden) return;
      if (e.key === "ArrowDown") { e.preventDefault(); cur = (cur + 1) % items.length; mark(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cur = (cur - 1 + items.length) % items.length; mark(); }
      else if (e.key === "Enter" && cur >= 0) { e.preventDefault(); pick(cur); }
      else if (e.key === "Escape") { hide(); }
    });
    list.addEventListener("mousedown", function (e) { // mousedown, чтобы поле не успело потерять фокус
      var li = e.target.closest ? e.target.closest("li") : null;
      if (!li) return;
      e.preventDefault();
      pick(Array.prototype.indexOf.call(list.children, li));
    });
    inp.addEventListener("blur", function () { setTimeout(hide, 120); });
  })();


  /* ===== переключатель светлой и тёмной темы ===== */
  (function () {
    var btn = $("#themeBtn"); if (!btn) return;
    var root = document.documentElement;
    var SUN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>';
    var MOON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>';
    var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    function isDark() {
      var t = root.getAttribute("data-theme");
      if (t === "dark") return true;
      if (t === "light") return false;
      return !!(mq && mq.matches);
    }
    function paint() {
      var dark = isDark();
      btn.innerHTML = dark ? SUN : MOON;          // показываем то, на что переключим
      var label = dark ? "Светлая тема" : "Тёмная тема";
      btn.setAttribute("aria-label", label); btn.setAttribute("title", label);
    }
    var fadeTimer;
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      clearTimeout(fadeTimer);
      if (!reducedMotion || !reducedMotion.matches) {
        root.classList.add("theme-fade");
        fadeTimer = setTimeout(function () { root.classList.remove("theme-fade"); }, 240);
      } else {
        root.classList.remove("theme-fade");
      }
      root.setAttribute("data-theme", next);
      lsSet("si_theme", next);
      paint();
    });
    if (mq && mq.addEventListener) mq.addEventListener("change", paint);
    paint();
  })();

  /* ===== анимации ===== */
  (function () {
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return; // человек отключил анимации в системе: ничего не двигаем

    // тень у шапки при прокрутке
    var head = $(".site-header");
    function onScroll() { if (head) head.classList.toggle("scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", onScroll, {passive: true}); onScroll();

    // пузырьки в шапке главной
    var hero = $(".hero");
    if (hero) {
      for (var i = 0; i < 9; i++) {
        var b = document.createElement("span");
        b.className = "bub";
        var size = 8 + Math.round(Math.random() * 22);
        b.style.cssText = "left:" + Math.round(Math.random() * 96) + "%;width:" + size + "px;height:" + size + "px;"
          + "animation-duration:" + (9 + Math.random() * 9).toFixed(1) + "s;animation-delay:-" + (Math.random() * 12).toFixed(1) + "s";
        hero.appendChild(b);
      }
    }

    // подпрыгивание счётчика при добавлении в заказ
    ["#cartCount", "#mbarCount"].forEach(function (sel) {
      var el = $(sel); if (!el || !window.MutationObserver) return;
      new MutationObserver(function () {
        el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
      }).observe(el, {childList: true, characterData: true, subtree: true});
    });

    // появление блоков при прокрутке
    if (!("IntersectionObserver" in window)) return;
    var targets = document.querySelectorAll("main section:not(.hero):not(.page-hero) .sec-head, .link-card, .products:not(#catalog-root *) .product, .promo, .steps li, .cta, .panel, .faq-list details, .contact-list");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) {
          var t = e.target; t.classList.add("in"); io.unobserve(t);
          setTimeout(function () { t.classList.remove("rv", "in"); t.style.transitionDelay = ""; }, 1000); // дальше работают обычные эффекты наведения
        } });
    }, {threshold: .12, rootMargin: "0px 0px -40px 0px"});
    Array.prototype.forEach.call(targets, function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) return; // то, что видно сразу, не прячем
      var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.transitionDelay = Math.min(sibs, 5) * 70 + "ms";
      el.classList.add("rv");
      io.observe(el);
    });
  })();
})();
