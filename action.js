(function () {
  "use strict";

  /* ---------- зоны территории: переключают фото и подпись ---------- */
  var zoneBox = document.querySelector("[data-zones]");
  if (zoneBox) {
    var zonePhoto = zoneBox.querySelector("[data-zone-photo]");
    var zoneName = zoneBox.querySelector("[data-zone-name]");
    var zoneText = zoneBox.querySelector("[data-zone-text]");
    var zoneBtns = Array.prototype.slice.call(zoneBox.querySelectorAll("[data-zone]"));
    var zonesData = [
      { name: "Фасад", text: "Новорядская: въезд, ворота и бокс с подъёмником", src: "assets/hero-facade.webp", alt: "Здание автосервиса GarAuto на Новорядской" },
      { name: "Ворота", text: "Ворота с телефонами и табличкой: 7:00–20:00, без выходных", src: "assets/zone-gate.webp", alt: "Ворота автосервиса с номерами телефонов" },
      { name: "Вход", text: "Вход зимой: вывеска «Авторемонт, шиномонтаж» и часы работы", src: "assets/zone-entrance.webp", alt: "Вход в автосервис зимой, вывеска и табличка с часами" },
      { name: "Бокс", text: "Бокс с двухстоечным подъёмником, инструмент и шины на стеллажах", src: "assets/zone-workshop.webp", alt: "Мастер работает под машиной в боксе" },
      { name: "Подъёмник", text: "Машина на подъёмнике: ходовая, тормоза, диагностика", src: "assets/zone-lift.webp", alt: "Машина на двухстоечном подъёмнике в боксе" },
      { name: "Колесо", text: "Колесо и стойка на подъёмнике – шиномонтаж и ходовая", src: "assets/zone-wheel.webp", alt: "Колесо и стойка подвески на подъёмнике" },
      { name: "Двор", text: "Двор и въезд: забор, ворота и место, где поставить машину", src: "assets/zone-yard.webp", alt: "Панорама двора автосервиса" },
      { name: "С улицы", text: "Вид с улицы: так сервис выглядит со стороны Новорядской", src: "assets/zone-street.webp", alt: "Вид на автосервис с улицы" }
    ];
    var zoneCurrent = 0;
    var zoneTimer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function paintZone(i) {
      var z = zonesData[i];
      if (!z || i === zoneCurrent) return;
      zoneCurrent = i;
      if (zoneName) zoneName.textContent = z.name;
      if (zoneText) zoneText.textContent = z.text;
      zoneBtns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });

      if (!zonePhoto) return;
      zonePhoto.classList.add("is-swap");
      window.setTimeout(function () {
        zonePhoto.src = z.src;
        zonePhoto.alt = z.alt;
        var done = function () { zonePhoto.classList.remove("is-swap"); };
        if (zonePhoto.decode) { zonePhoto.decode().then(done).catch(done); } else { done(); }
      }, reduce ? 0 : 160);
    }

    function stopZones() { if (zoneTimer) { clearInterval(zoneTimer); zoneTimer = null; } }
    function startZones() {
      if (reduce) return;
      stopZones();
      zoneTimer = setInterval(function () { paintZone((zoneCurrent + 1) % zonesData.length); }, 5200);
    }

    var userStopped = false;
    zoneBtns.forEach(function (b, i) {
      b.addEventListener("click", function () { userStopped = true; stopZones(); paintZone(i); });
      b.addEventListener("pointerenter", function () { stopZones(); paintZone(i); });
    });
    zoneBox.addEventListener("focusin", stopZones);
    if ("IntersectionObserver" in window) {
      var zoneObserver = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { if (!userStopped) startZones(); }
        else stopZones();
      }, { threshold: 0.15 });
      zoneObserver.observe(zoneBox);
    } else {
      startZones();
    }
  }

  /* ---------- отзывы: мягкое появление ---------- */
  var ts = document.querySelector("[data-ts]");
  if (ts) {
    var tsCards = Array.prototype.slice.call(ts.querySelectorAll("[data-ts-card]"));

    if ("IntersectionObserver" in window) {
      var tsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            tsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      tsCards.forEach(function (card) { tsObserver.observe(card); });
    } else {
      tsCards.forEach(function (card) { card.classList.add("is-in"); });
    }
  }

  /* ---------- нижняя панель появляется после первого экрана ---------- */
  var dock = document.querySelector(".dock");
  if (dock) {
    var dockTick = false;
    var dockUpdate = function () {
      dockTick = false;
      dock.classList.toggle("is-on", window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", function () {
      if (!dockTick) { dockTick = true; window.requestAnimationFrame(dockUpdate); }
    }, { passive: true });
    window.addEventListener("resize", dockUpdate);
    dockUpdate();
  }

})();
