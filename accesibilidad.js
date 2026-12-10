/* Botón de accesibilidad · Poblado Navideño de Manilva
   Se añade solo a la página; las preferencias se recuerdan en el navegador. */
(function () {
  if (document.getElementById("a11y-root")) return;

  var KEY = "poblado-a11y-v1";
  var SIZES = [100, 115, 130, 150, 175];
  var DEF = { size: 0, contrast: "normal", font: false, lh: false, ls: false, links: false, cursor: false, motion: false };
  var st = load();
  var root = document.documentElement;

  function load() {
    var o = {}, k;
    for (k in DEF) o[k] = DEF[k];
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved) for (k in DEF) if (k in saved && typeof saved[k] === typeof DEF[k]) o[k] = saved[k];
    } catch (e) {}
    if (o.size < 0 || o.size > SIZES.length - 1) o.size = 0;
    if (["normal", "light", "dark", "gray"].indexOf(o.contrast) < 0) o.contrast = "normal";
    return o;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  /* ---- Aplicar preferencias a la página ---- */
  function apply() {
    root.style.fontSize = SIZES[st.size] === 100 ? "" : SIZES[st.size] + "%";
    ["light", "dark", "gray"].forEach(function (c) { root.classList.toggle("a11y-c-" + c, st.contrast === c); });
    root.classList.toggle("a11y-font", st.font);
    root.classList.toggle("a11y-lh", st.lh);
    root.classList.toggle("a11y-ls", st.ls);
    root.classList.toggle("a11y-links", st.links);
    root.classList.toggle("a11y-cursor", st.cursor);
    root.classList.toggle("a11y-motion", st.motion);
  }
  apply();

  /* ---- Construir el botón y el panel ---- */
  var SWITCHES = [
    ["font", "Letra más legible"],
    ["lh", "Más espacio entre líneas"],
    ["ls", "Más espacio entre letras"],
    ["links", "Resaltar los enlaces"],
    ["cursor", "Cursor grande"],
    ["motion", "Detener animaciones (nieve y luces)"]
  ];
  var CONTRASTS = [
    ["normal", "Colores normales", "a11y-c0"],
    ["light", "Negro sobre blanco", "a11y-c1"],
    ["dark", "Amarillo sobre negro", "a11y-c2"],
    ["gray", "Blanco y negro (grises)", "a11y-c3"]
  ];

  var html =
    '<button type="button" id="a11y-btn" aria-label="Abrir opciones de accesibilidad" aria-haspopup="dialog" aria-expanded="false" aria-controls="a11y-panel" title="Accesibilidad">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<circle cx="12" cy="12" r="10.2" fill="none" stroke="#fff" stroke-width="1.7"/>' +
        '<circle cx="12" cy="6.3" r="1.75" fill="#fff"/>' +
        '<path d="M6.2 9.3h11.6M12 9.3v4.4M12 13.7l-2.5 4.6M12 13.7l2.5 4.6" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
    '</button>' +
    '<div id="a11y-panel" role="dialog" aria-label="Opciones de accesibilidad" hidden>' +
      '<div class="a11y-top"><h2>Accesibilidad</h2><button type="button" class="a11y-close" id="a11y-close">✕ Cerrar</button></div>' +
      '<p class="a11y-sec">Tamaño de la letra</p>' +
      '<div class="a11y-size">' +
        '<button type="button" id="a11y-minus" aria-label="Hacer la letra más pequeña">A−</button>' +
        '<div id="a11y-sizeval" aria-live="polite"></div>' +
        '<button type="button" id="a11y-plus" aria-label="Hacer la letra más grande">A+</button>' +
      '</div>' +
      '<p class="a11y-sec">Colores y contraste</p>' +
      '<div class="a11y-contrast" role="group" aria-label="Colores y contraste">' +
        CONTRASTS.map(function (c) { return '<button type="button" class="' + c[2] + '" data-c="' + c[0] + '" aria-pressed="false">' + c[1] + '</button>'; }).join("") +
      '</div>' +
      '<p class="a11y-sec">Lectura y ayudas</p>' +
      '<div class="a11y-list">' +
        SWITCHES.map(function (s) { return '<button type="button" class="a11y-sw" role="switch" aria-checked="false" data-k="' + s[0] + '"><span>' + s[1] + '</span><span class="st"></span></button>'; }).join("") +
      '</div>' +
      '<button type="button" class="a11y-reset" id="a11y-reset">↺ Restablecer todo</button>' +
    '</div>';

  var box = document.createElement("div");
  box.id = "a11y-root";
  box.innerHTML = html;
  document.body.appendChild(box);

  var btn = document.getElementById("a11y-btn"),
      panel = document.getElementById("a11y-panel"),
      minus = document.getElementById("a11y-minus"),
      plus = document.getElementById("a11y-plus"),
      val = document.getElementById("a11y-sizeval");

  function refresh() {
    val.textContent = SIZES[st.size] + "%";
    minus.disabled = st.size === 0;
    plus.disabled = st.size === SIZES.length - 1;
    Array.prototype.forEach.call(panel.querySelectorAll("[data-c]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-c") === st.contrast));
    });
    Array.prototype.forEach.call(panel.querySelectorAll("[data-k]"), function (b) {
      var on = !!st[b.getAttribute("data-k")];
      b.setAttribute("aria-checked", String(on));
      b.lastChild.textContent = on ? "Activado" : "Desactivado";
    });
  }
  function change() { apply(); refresh(); save(); }

  /* ---- Abrir / cerrar ---- */
  function open() { panel.hidden = false; btn.setAttribute("aria-expanded", "true"); btn.setAttribute("aria-label", "Cerrar opciones de accesibilidad"); }
  function close(focusBtn) {
    panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Abrir opciones de accesibilidad");
    if (focusBtn) btn.focus();
  }
  btn.addEventListener("click", function () { panel.hidden ? open() : close(false); });
  document.getElementById("a11y-close").addEventListener("click", function () { close(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(true); });
  document.addEventListener("click", function (e) { if (!panel.hidden && !box.contains(e.target)) close(false); });

  /* ---- Controles ---- */
  minus.addEventListener("click", function () { if (st.size > 0) { st.size--; change(); } });
  plus.addEventListener("click", function () { if (st.size < SIZES.length - 1) { st.size++; change(); } });
  Array.prototype.forEach.call(panel.querySelectorAll("[data-c]"), function (b) {
    b.addEventListener("click", function () { st.contrast = b.getAttribute("data-c"); change(); });
  });
  Array.prototype.forEach.call(panel.querySelectorAll("[data-k]"), function (b) {
    b.addEventListener("click", function () { var k = b.getAttribute("data-k"); st[k] = !st[k]; change(); });
  });
  document.getElementById("a11y-reset").addEventListener("click", function () {
    for (var k in DEF) st[k] = DEF[k];
    change();
  });

  refresh();
})();
