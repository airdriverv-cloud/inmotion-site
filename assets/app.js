/* InMotion — общий скрипт сайта: расписание, цены, калькулятор, модалка записи */
(function () {
  "use strict";

  /* ---------------- данные ---------------- */

  var SCHEDULE = [
    { d: "Понедельник", s: [
      { t: "17:00", dir: "Ролики", note: "от 4 лет · для уверенных · Артем Турчаков", left: 3 },
      { t: "19:00", dir: "Ролики", note: "от 4 лет · начинающие · Артем Турчаков", left: 2 }
    ]},
    { d: "Вторник", s: [] },
    { d: "Среда", s: [
      { t: "17:00", dir: "Ролики", note: "от 4 лет · для уверенных · Артем Турчаков", left: 4 },
      { t: "19:00", dir: "Ролики", note: "от 4 лет · начинающие · Артем Турчаков", left: 1 }
    ]},
    { d: "Четверг", s: [] },
    { d: "Пятница", s: [
      { t: "19:00", dir: "BMX", note: "5–14 лет · Артемий Терентьев", left: 4 }
    ]},
    { d: "Суббота", s: [
      { t: "12:00", dir: "Беговел", note: "2–6 лет · Кирилл Баев", left: 3 },
      { t: "13:00", dir: "Ролики", note: "от 4 лет · Маргарита Масляникова", left: 2 },
      { t: "14:00", dir: "Скейтборд", note: "от 5 лет · Андрей Перевалов", left: 1 },
      { t: "14:00", dir: "Самокат", note: "от 3 лет · Денис Ющенков", left: 5 }
    ]},
    { d: "Воскресенье", s: [
      { t: "11:00", dir: "Беговел", note: "2–6 лет · Артемий Терентьев", left: 4 },
      { t: "12:00", dir: "BMX", note: "5–14 лет · Артемий Терентьев", left: 2 },
      { t: "13:00", dir: "Ролики", note: "от 4 лет · Маргарита Масляникова", left: 3 },
      { t: "14:00", dir: "Самокат", note: "от 3 лет · начинающие · Константин Ганжа", left: 2 },
      { t: "15:00", dir: "Ролики", note: "от 4 лет · начинающие · Маргарита Масляникова", left: 1 },
      { t: "15:00", dir: "Самокат", note: "от 3 лет · Константин Ганжа", left: 4 },
      { t: "19:00", dir: "BMX", note: "5–14 лет · Артемий Терентьев", left: 3 }
    ]}
  ];

  var PRICES = {
    group: [
      { lbl: "1 занятие", sum: "2 200 ₽", per: "55 минут · разовое посещение", list: ["Группа 3–6 человек", "Инвентарь включён", "Без абонемента"] },
      { lbl: "4 занятия", sum: "7 000 ₽", per: "1 750 ₽ за занятие · 30 дней", list: ["55 минут", "Действует 30 дней"] },
      { lbl: "8 занятий", sum: "10 000 ₽", per: "1 250 ₽ за занятие · 30 дней", hit: true, tag: "выбирают чаще", list: ["55 минут", "Действует 30 дней", "Заморозка по правилам"] },
      { lbl: "12 занятий", sum: "12 900 ₽", per: "1 075 ₽ за занятие · 30 дней", list: ["55 минут", "Самая низкая цена", "Для регулярных"] }
    ],
    private: [
      { lbl: "1 занятие", sum: "3 300 ₽", per: "55 минут · инструктор", list: ["Один на один", "Гибкий график"] },
      { lbl: "1 занятие", sum: "3 600 ₽", per: "55 минут · старший инструктор", list: ["Один на один", "Больше опыта"] },
      { lbl: "4 занятия", sum: "10 900 ₽", per: "2 725 ₽ за занятие · 30 дней", hit: true, tag: "выгодно", list: ["Инструктор", "30 дней"] },
      { lbl: "8 занятий", sum: "19 800 ₽", per: "2 475 ₽ за занятие · 60 дней", list: ["Инструктор", "60 дней"] }
    ],
    pair: [
      { lbl: "1 занятие", sum: "4 500 ₽", per: "55 минут · вдвоём", list: ["Двое детей", "Инструктор"] },
      { lbl: "1 занятие", sum: "4 900 ₽", per: "55 минут · старший инструктор", list: ["Двое детей", "Старший инструктор"] },
      { lbl: "5 занятий", sum: "18 750 ₽", per: "3 750 ₽ за занятие", hit: true, tag: "выгодно", list: ["Двое детей", "30 дней"] },
      { lbl: "5 занятий", sum: "20 750 ₽", per: "4 150 ₽ за занятие", list: ["Старший инструктор", "30 дней"] }
    ],
    begovel: [
      { lbl: "1 занятие", sum: "1 800 ₽", per: "45 минут · группа", list: ["2–6 лет", "Инвентарь включён"] },
      { lbl: "4 занятия", sum: "5 200 ₽", per: "1 300 ₽ за занятие", list: ["45 минут", "30 дней"] },
      { lbl: "8 занятий", sum: "9 200 ₽", per: "1 150 ₽ за занятие", hit: true, tag: "выгодно", list: ["45 минут", "30 дней"] },
      { lbl: "5 занятий", sum: "9 900 ₽", per: "1 980 ₽ за занятие · индивидуально", list: ["Один на один", "45 минут"] }
    ],
    rent: [
      { lbl: "Свободное катание", sum: "500 ₽", per: "будни · вход в парк", list: ["Выходные — 750 ₽", "Дети до 14 лет — своё расписание"] },
      { lbl: "Прокат инвентаря", sum: "300 ₽", per: "ролики, скейт · 60 минут", list: ["Самокат — 350 ₽", "BMX — 600 ₽", "Шлем — 150 ₽"] },
      { lbl: "Защита", sum: "250 ₽", per: "полный комплект · 60 минут", list: ["Отдельный элемент — 150 ₽", "На занятии — бесплатно"] },
      { lbl: "Ячейка и хранение", sum: "60 ₽", per: "ячейка · 60 минут", list: ["Хранение инвентаря — 600 ₽/мес", "Ученикам школы — бесплатно"] }
    ]
  };

  var PLANS = {
    group55: { label: "группа 55 минут", byN: { 1: { sum: 7000, per: 1750, n: 4 }, 2: { sum: 10000, per: 1250, n: 8 }, 3: { sum: 12900, per: 1075, n: 12 } } },
    group85: { label: "группа 85 минут", byN: { 1: { sum: 9000, per: 2250, n: 4 }, 2: { sum: 13000, per: 1625, n: 8 }, 3: { sum: 16500, per: 1375, n: 12 } } },
    begovel: { label: "беговел 45 минут", byN: { 1: { sum: 5200, per: 1300, n: 4 }, 2: { sum: 9200, per: 1150, n: 8 }, 3: { sum: 9200, per: 1150, n: 8 } } }
  };

  function money(n) { return n.toLocaleString("ru-RU"); }

  /* ---------------- расписание ---------------- */

  function renderSched() {
    var grid = document.getElementById("schedGrid");
    if (!grid) return;
    var filter = grid.dataset.filter || "all";
    grid.innerHTML = SCHEDULE.map(function (day) {
      var slots = day.s.filter(function (x) { return filter === "all" || x.dir === filter; });
      if (!slots.length) return "";
      return '<div class="day"><h3>' + day.d + '</h3>' + slots.map(function (x) {
        var full = x.left <= 1;
        return '<div class="slot" data-open data-dir="' + x.dir + '">' +
          '<div class="time">' + x.t + '</div>' +
          '<div class="what"><b>' + x.dir + '</b><span>' + x.note + '</span></div>' +
          '<div class="left' + (full ? ' full' : '') + '">' + (full ? 'последнее место' : x.left + ' мест') + '</div>' +
        '</div>';
      }).join("") + '</div>';
    }).join("");
    bindOpeners();
  }

  var filterBox = document.getElementById("dirFilter");
  if (filterBox) {
    filterBox.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      [].forEach.call(this.querySelectorAll(".chip"), function (c) { c.classList.toggle("on", c === b); });
      var grid = document.getElementById("schedGrid");
      grid.dataset.filter = b.dataset.f;
      renderSched();

    });
  }

  /* ---------------- цены ---------------- */

  function renderPrices(key) {
    var box = document.getElementById("priceGrid");
    if (!box) return;
    box.innerHTML = (PRICES[key] || []).map(function (p) {
      return '<div class="pcard' + (p.hit ? ' hit' : '') + '">' +
        (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
        '<div class="lbl">' + p.lbl + '</div>' +
        '<div class="sum">' + p.sum + '</div>' +
        '<div class="per">' + p.per + '</div>' +
        '<ul>' + p.list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<button class="btn sm" data-open>' + (key === 'rent' ? 'Забронировать' : 'Записаться') + '</button>' +
        '</div>';
    }).join("");
    bindOpeners();
  }

  var tabsBox = document.getElementById("priceTabs");
  if (tabsBox) {
    tabsBox.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      [].forEach.call(this.querySelectorAll(".tab"), function (t) { t.classList.toggle("on", t === b); });
      renderPrices(b.dataset.t);
    });
  }

  /* ---------------- калькулятор ---------------- */

  function calc() {
    var out = document.getElementById("calcOut");
    if (!out) return;
    var key = document.getElementById("calcDir").value;
    var n = +document.getElementById("calcN").value;
    var plan = PLANS[key].byN[n] || PLANS[key].byN[2];
    document.getElementById("calcHint").textContent = n + " занятия в неделю ≈ " + plan.n + " занятий в месяц";
    out.textContent = money(plan.sum) + " ₽";
    document.getElementById("calcPer").textContent = money(plan.per) + " ₽ за занятие · " + PLANS[key].label;
  }
  var cd = document.getElementById("calcDir");
  if (cd) { cd.addEventListener("change", calc); }
  var cn = document.getElementById("calcN");
  if (cn) { cn.addEventListener("input", calc); }

  /* ---------------- модалка записи ---------------- */

  var modal = document.getElementById("modal");
  var lastFocus = null;

  function openModal(dir) {
    if (!modal) return;
    lastFocus = document.activeElement;
    if (dir) {
      var sel = document.getElementById("fDir");
      if (sel) {
        var opt = [].find.call(sel.options, function (o) { return o.text === dir || dir.indexOf(o.text) === 0; });
        if (opt) sel.value = opt.text;
      }
    }
    var ok = document.getElementById("mOk");
    if (ok) ok.classList.remove("on");
    modal.classList.add("on");
    document.body.style.overflow = "hidden";
    setTimeout(function () { var f = document.getElementById("fName"); if (f) f.focus(); }, 60);
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("on");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function bindOpeners() {
    [].forEach.call(document.querySelectorAll("[data-open]"), function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", function () { openModal(b.dataset.dir || ""); });
    });
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-close]")) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("on")) closeModal();
    });
  }

  var form = document.getElementById("bookForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("fName");
      var phone = document.getElementById("fPhone");
      var agree = document.getElementById("fAgree");
      var ok = document.getElementById("mOk");
      if (!name.value.trim() || phone.value.replace(/\D/g, "").length < 10) { name.focus(); return; }
      if (!agree.checked) { agree.focus(); return; }
      if (ok) ok.classList.add("on");
      this.reset();
    });
  }

  /* ---------------- прочее ---------------- */

  // подсветка активного пункта меню
  var path = location.pathname.split("/").pop() || "index.html";
  [].forEach.call(document.querySelectorAll(".nav a"), function (a) {
    var href = a.getAttribute("href");
    if (!href) return;
    if (href === path || (path === "index.html" && href === "index.html")) a.classList.add("active");
  });


  // инлайновая форма записи (первый экран, страница пробного)
  [].forEach.call(document.querySelectorAll("form.bookcard"), function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = f.querySelector('[name="name"]');
      var phone = f.querySelector('[name="phone"]');
      var agree = f.querySelector('[name="agree"]');
      if (!name.value.trim()) { name.focus(); return; }
      if (phone.value.replace(/\D/g, "").length < 10) { phone.focus(); return; }
      if (!agree.checked) { agree.focus(); return; }
      var ok = f.querySelector(".bc-ok");
      if (ok) { ok.hidden = false; }
      f.reset();
    });
  });

  renderSched();
  if (document.getElementById("priceGrid")) renderPrices("group");
  calc();
  bindOpeners();

  // фильтр тренеров по направлению
  var cf = document.getElementById("coachFilter");
  if (cf) {
    var coachCards = document.querySelectorAll(".coach[data-dirs]");
    cf.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-f]") : null;
      if (!btn || !cf.contains(btn)) return;
      [].forEach.call(cf.querySelectorAll("[data-f]"), function (b) {
        b.classList.toggle("on", b === btn);
      });
      var f = btn.getAttribute("data-f");
      [].forEach.call(coachCards, function (c) {
        var dirs = " " + c.getAttribute("data-dirs") + " ";
        c.classList.toggle("hide", f !== "all" && dirs.indexOf(" " + f + " ") === -1);
      });
    });
  }

  // мобильное меню
  var burger = document.getElementById("burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("open");
      burger.classList.toggle("on");
    });
  }
  // подтягиваем расписание из админки (site/assets/schedule.json), если оно там есть
  (function loadLiveSchedule() {
    if (!window.fetch) return;
    fetch("assets/schedule.json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.days || !d.days.length) return;
        SCHEDULE = d.days.map(function (day) {
          return {
            d: day.day,
            s: (day.slots || []).map(function (x) {
              var note = [x.age, x.level, x.coach].filter(Boolean).join(" \u00b7 ");
              return { t: x.time, dir: x.dir, note: note, left: x.left };
            })
          };
        });
        renderSched();
      })
      .catch(function () {});
  })();
})();
