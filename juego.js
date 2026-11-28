/* Juego «El Expediente» de Carvajal & Rivera.
   Cinco casos de la vida diaria en Colombia. En la página va una franja (<section id="juego">); el juego se abre en una ventana emergente. */
(function () {
  var raiz = document.getElementById("juego");
  if (!raiz) return;
  var QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var espera = function (ms) { return new Promise(function (r) { setTimeout(r, QUIETO ? 0 : ms); }); };
  var ev = function (t, n) { return '<span class="jg-ev" data-k="' + (n ? 1 : 0) + '"' + (n ? ' data-n="' + n + '"' : "") + ">" + t + "</span>"; };
  var CANDADO = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  var HUELLA = '<svg class="jg-huella" viewBox="0 0 24 24"><path d="M12 11c0 3.5-1 6.5-2.5 9M8 6.5a6 6 0 0 1 10 4.5c0 1.5-.1 3-.4 4.4M5.5 9.5A7 7 0 0 0 5 12c0 2-.4 3.8-1 5.2M15 13c0 2.6-.5 5-1.4 7M9 12a3 3 0 0 1 6 0"/></svg>';
  var tabla = function (filas) { return '<div class="jg-doc"><table>' + filas.map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>"; };
  var wa = function (t, h) { return '<div class="jg-wa jg-doc">' + t + "<small>" + h + "</small></div>"; };
  var doc = function (t, sello) { return '<div class="jg-doc"><p>' + t + "</p>" + (sello ? '<span class="jg-sello">' + sello + "</span>" : "") + "</div>"; };

  /* ---------- los cinco casos ---------- */
  /* ---------- los casos: vienen de Administración o de juego_casos.js ----------
     Marcas en los textos: *negrita*, {texto en rojo}, [evidencia], [evidencia|Nombre de la evidencia clave]. */
  function fm(s) {
    return String(s == null ? "" : s)
      .replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g, function (_, t, n) { return ev(t, n); })
      .replace(/\[([^\[\]]+)\]/g, function (_, t) { return ev(t); })
      .replace(/\*([^*]+)\*/g, "<b>$1</b>")
      .replace(/\{([^{}]+)\}/g, '<span class="rojo">$1</span>');
  }
  function lineas(s) { return String(s || "").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean); }
  function construir(lista) {
    return (lista || []).filter(function (c) { return c && c.titulo && c.pregunta; }).map(function (c, i) {
      var d = Math.max(1, Math.min(3, +c.dificultad || 2));
      var ops = [c.opcion_a, c.opcion_b, c.opcion_c].filter(function (o) { return o && String(o).trim(); }).map(fm);
      return {
        n: String(i + 1).padStart(2, "0"), t: fm(c.titulo), lugar: fm(c.lugar || "SANTA MARTA"), area: fm(c.area || ""),
        dif: "★★★".slice(0, d) + "☆☆☆".slice(0, 3 - d),
        hist: String(c.historia || "").split(/\n\s*\n/).map(function (x) { return fm(x.trim()); }).filter(Boolean),
        preg: fm(c.pregunta), ops: ops, ok: Math.max(0, Math.min(ops.length - 1, "ABC".indexOf(String(c.correcta || "A").trim().toUpperCase()))),
        pistas: (c.pistas || []).filter(function (p) { return p && p.titulo; }).map(function (p) {
          var html = p.tipo === "tabla" ? tabla(lineas(p.texto).map(function (l) { return l.split(/\s\|\s/).map(function (x) { return fm(x.trim()); }); }))
            : p.tipo === "mensaje" ? wa(fm(p.texto), fm(p.extra || "")) : doc(fm(p.texto), p.extra ? fm(p.extra) : "");
          return [fm(p.titulo), fm(p.descripcion || ""), html];
        }),
        bien: fm(c.acierto || "¡Bien resuelto!"), expl: fm(c.explicacion || ""),
        calc: lineas(c.calculo).map(function (l) { var k = l.indexOf(" | "), a = k < 0 ? l : l.slice(0, k), b = k < 0 ? "" : l.slice(k + 3).trim(); return [fm(a.trim()), /^\d+$/.test(b) ? +b : fm(b)]; }),
        extra: fm(c.nota || ""), ley: fm(c.ley || ""), wa: String(c.whatsapp || "Hola, jugué El Expediente en su página y quisiera una asesoría.").replace(/[*{}\[\]]/g, "")
      };
    });
  }
  function fuente() { var l = window.CR_JUEGO_CASOS; return (l && l.length) ? l : (window.CR_CASOS_BASE || []); }
  var CASOS = construir(fuente());

  /* ---------- rangos: suben con cada caso resuelto seguido ---------- */
  var NIVELES = {
    basico: { nombre: "Básico", n: 5, seg: 120, titulo: "Abogado investigador", txt: "Cinco casos para empezar. 120 segundos por caso." },
    intermedio: { nombre: "Intermedio", n: 10, seg: 100, titulo: "Abogado investigador con especialización", txt: "Diez casos de más áreas del derecho. 100 segundos por caso." },
    experto: { nombre: "Experto", n: 20, seg: 90, titulo: "Abogado investigador con maestría", txt: "Veinte casos de todas las áreas. Solo 90 segundos por caso." }
  };
  var ORDEN = ["basico", "intermedio", "experto"];
  var GRADOS = ["Pasante", "Practicante", "Abogado junior", "Abogado", "Abogado investigador"];
  function grado() { var r = G.resueltos / CASOS.length; return r >= 1 ? NIVELES[G.nivel].titulo : GRADOS[Math.min(4, Math.floor(r * 5))]; }
  var CLAVE = "cr_juego_v3", marcas = {};
  try { marcas = JSON.parse(localStorage.getItem(CLAVE) || "{}") || {}; } catch (_) { marcas = {}; }
  function guardarMarca(n) { if (n > (marcas[G.nivel] || 0)) { marcas[G.nivel] = n; try { localStorage.setItem(CLAVE, JSON.stringify(marcas)); } catch (_) {} } pintarMarca(); }
  function pintarMarca() {
    var m = raiz.querySelector(".jg-marca"); if (!m) return;
    var t = ORDEN.filter(function (k) { return marcas[k]; }).map(function (k) { return NIVELES[k].nombre + " " + marcas[k]; });
    m.hidden = !t.length; m.textContent = "Sus mejores marcas: " + t.join(" · ");
  }

  var LARGO = 169.6, S = {}, G = {}, tic = null, actual = 0, ventana = null, app = null, ultimoFoco = null;
  var $ = function (s) { return ventana.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(ventana.querySelectorAll(s)); };
  function rangoDe(n) { return n >= 100 ? "Detective" : n >= 70 ? "Abogado" : n > 0 ? "Pasante" : "—"; }
  function estado(t) { var e = $(".jg-estado"); if (e) e.textContent = t; }
  function enlaceWa(t) { return typeof window.CR_WALINK === "function" ? window.CR_WALINK(t) : "https://wa.me/573146131086?text=" + encodeURIComponent(t); }
  function subir() { var c = $(".jg-cuerpo"); if (c) c.scrollTo({ top: 0, behavior: QUIETO ? "auto" : "smooth" }); }

  /* ---------- ventana emergente ---------- */
  function abrirVentana() {
    if (ventana) return;
    ultimoFoco = document.activeElement;
    ventana = document.createElement("div");
    ventana.className = "jg-m"; ventana.setAttribute("role", "dialog"); ventana.setAttribute("aria-modal", "true"); ventana.setAttribute("aria-label", "Juego El Expediente");
    ventana.innerHTML = '<div class="jg-caja"><canvas class="jg-red" aria-hidden="true"></canvas>' +
      '<div class="jg-cabm"><span class="jg-logo"><i></i>EL EXPEDIENTE</span><div class="jg-progreso" aria-label="Avance"></div>' +
      '<div class="jg-total">Puntos<b>0</b></div>' +
      '<button class="jg-cerrar" type="button" aria-label="Cerrar el juego"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="jg-cuerpo"></div></div>';
    document.body.appendChild(ventana);
    document.documentElement.classList.add("jg-bloq");
    ventana.querySelector(".jg-cerrar").onclick = cerrarVentana;
    document.addEventListener("keydown", tecla);
    red(ventana.querySelector(".jg-red"), ventana.querySelector(".jg-caja"));
    elegirNivel();
    setTimeout(function () { var b = $("[data-nivel]"); if (b) b.focus(); }, 60);
  }
  function cerrarVentana() {
    if (!ventana) return;
    clearInterval(tic); S = {}; var v = ventana; ventana = null;
    document.removeEventListener("keydown", tecla);
    v.classList.add("cierra");
    setTimeout(function () { v.remove(); document.documentElement.classList.remove("jg-bloq"); }, QUIETO ? 0 : 240);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  function tecla(e) {
    if (e.key === "Escape") { cerrarVentana(); return; }
    if (e.key === "Tab" && ventana) { // el foco se queda dentro de la ventana
      var f = $$("button:not([disabled]),a[href]").filter(function (x) { return x.offsetParent; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }

  function pintarProgreso() {
    $(".jg-progreso").classList.toggle("muchos", CASOS.length > 5);
    $(".jg-progreso").innerHTML = CASOS.map(function (c, i) {
      var cls = i < G.resueltos ? "ya" : i === actual && !G.cayo ? "ahora" : i === actual && G.cayo ? "cayo" : "";
      var ico = i < G.resueltos ? "✓" : i > actual ? '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' : "";
      return '<div class="jg-paso ' + cls + '" title="' + c.t + '">' + ico + String(i + 1).padStart(2, "0") + "<span>· " + c.t + "</span></div>";
    }).join("");
    $(".jg-total b").textContent = G.total;
  }

  /* cada partida baraja el orden de los casos, de las pistas y de las respuestas;
     la respuesta correcta nunca queda en la misma letra dos casos seguidos */
  var BASE = CASOS;
  function baraja(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mezclar() {
    BASE = construir(fuente());
    var antes = -1;
    CASOS = baraja(BASE.slice(0, NIVELES[G.nivel].n)).map(function (c) {
      var buena = c.ops[c.ok], malas = baraja(c.ops.filter(function (_, k) { return k !== c.ok; }));
      var pos; do { pos = Math.random() * c.ops.length | 0; } while (pos === antes);
      antes = pos; malas.splice(pos, 0, buena);
      var n = {}; for (var k in c) n[k] = c[k];
      n.ops = malas; n.ok = pos; n.pistas = baraja(c.pistas);
      return n;
    });
  }
  function nuevaPartida(nivel) { nivel = nivel || G.nivel; G = { total: 0, resueltos: 0, cayo: false, nivel: nivel, seg: NIVELES[nivel].seg }; mezclar(); cargar(0, false); }

  function elegirNivel() {
    clearInterval(tic); S = {}; G = { total: 0, resueltos: 0, cayo: false, nivel: G.nivel || "basico" };
    $(".jg-progreso").innerHTML = ""; $(".jg-total b").textContent = "0";
    $(".jg-cuerpo").innerHTML = '<div class="jg-app"><div class="jg-niveles">' +
      '<span class="jg-num">ELIJA SU NIVEL</span><h3>¿Qué tan buen investigador es usted?</h3>' +
      '<p>Los casos y las respuestas cambian de orden en cada partida. Si falla uno, vuelve a empezar desde el primero.</p>' +
      '<div class="jg-nivs">' + ORDEN.map(function (k, i) {
        var N = NIVELES[k];
        return '<button class="jg-niv" type="button" data-nivel="' + k + '"><span class="jg-barras">' + [0, 1, 2].map(function (j) { return "<i" + (j <= i ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" +
          "<b>" + N.nombre + '</b><span class="jg-cant">' + N.n + ' casos</span><span class="jg-desc">' + N.txt + "</span>" +
          '<span class="jg-tit">Título: ' + N.titulo + "</span>" + (marcas[k] ? '<span class="jg-mm">Su mejor marca: ' + marcas[k] + "</span>" : "") + "</button>";
      }).join("") + "</div></div></div>";
    $$("[data-nivel]").forEach(function (b) { b.onclick = function () { nuevaPartida(b.dataset.nivel); subir(); }; });
  }

  /* ---------- un caso ---------- */
  function cargar(i, directo) {
    clearInterval(tic); actual = i; var c = CASOS[i];
    S = { pts: 100, usadas: 0, evid: 0, fin: false, activo: false, seg: G.seg };
    S.claves = c.pistas.map(function (p) { return p[2]; }).join("").split('data-k="1"').length - 1;
    var cuerpo = $(".jg-cuerpo");
    cuerpo.innerHTML = '<div class="jg-app">' +
      '<div class="jg-consola"><div class="jg-col"><div class="jg-panel">' +
        '<div class="jg-sup"><span class="jg-luces"><i></i><i></i><i></i></span><span class="jg-estado" aria-live="polite">Caso ' + (i + 1) + " de " + CASOS.length + '</span><span>CR · Análisis</span></div>' +
        '<div class="jg-inicio"' + (directo ? " hidden" : "") + '><span class="jg-num">EXPEDIENTE N.º ' + c.n + "-2026 · CLASIFICADO</span><h3>" + c.t + "</h3>" +
          '<div class="jg-chips"><span class="jg-chip">' + c.lugar + '</span><span class="jg-chip">' + c.area + '</span><span class="jg-chip">DIFICULTAD ' + c.dif + "</span></div>" +
          '<div class="jg-reglas"><div class="jg-regla"><b>' + CASOS.length + ' casos</b><span>seguidos. Si falla uno, vuelve a empezar desde el primero.</span></div><div class="jg-regla"><b>' + G.seg + ' s</b><span>por caso. Entre más rápido, más bonificación.</span></div><div class="jg-regla"><b>−15 / +5</b><span>cada pista cuesta 15 puntos; cada evidencia clave suma 5.</span></div></div>' +
          '<button class="jg-grande" type="button" data-abrir><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>Abrir el primer expediente</button></div>' +
        '<div class="jg-term" hidden></div>' +
        '<div class="jg-exp" hidden><div class="jg-cab"><div><h3>' + c.t + '</h3><div class="jg-meta"><span>EXP. ' + c.n + "-2026</span><span>" + c.lugar + "</span><span>" + c.area + "</span><span>DIF. " + c.dif + "</span></div></div>" +
          '<div class="jg-reloj" aria-label="Tiempo restante"><svg viewBox="0 0 64 64"><circle class="f" cx="32" cy="32" r="27"/><circle class="a" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="0"/></svg><span>' + G.seg + "</span></div></div>" +
          '<div class="jg-hist"></div><div class="jg-preg" hidden>' + c.preg + "</div>" +
          '<div class="jg-marc"><div><small>Este caso</small><span class="jg-pts">100</span></div><div><small class="jg-uso">0 de 4 pistas · 0 evidencias</small><div class="jg-barra" aria-hidden="true"><i style="width:100%"></i></div></div><div style="text-align:right"><small>Nivel</small><span class="jg-rv">Detective</span></div></div></div>' +
      "</div>" +
      '<div class="jg-ops" hidden>' + c.ops.map(function (o, k) { return '<button class="jg-op" type="button" data-o="' + k + '"><i>' + "ABC"[k] + "</i><span>" + o + "</span></button>"; }).join("") + "</div></div>" +
      '<div class="jg-col"><p class="jg-ayuda">› ' + (directo ? "Descifrando el expediente…" : "Abra el expediente para activar las pistas.") + "</p>" +
        '<div class="jg-pistas">' + c.pistas.map(function (p, k) { return '<button class="jg-pista" type="button" data-p="' + k + '" disabled><span class="jg-tipo">Pista ' + (k + 1) + " <span>−15</span></span><h4>" + p[0] + '</h4><span class="jg-tapa">' + p[1] + "</span>" + HUELLA + "</button>"; }).join("") + "</div>" +
        '<div class="jg-panel jg-tab"><div class="jg-tt">Tablero de evidencias <span class="jg-evc">0 / ' + S.claves + '</span></div><div class="jg-huecos">' + Array(S.claves + 1).join('<span class="jg-hueco">vacío</span>') + "</div></div>" +
        '<div class="jg-ver" hidden></div></div></div></div>';
    pintarProgreso();
    $$(".jg-pista").forEach(function (b) { b.onclick = function () { escanear(b); }; });
    $$(".jg-op").forEach(function (b) { b.onclick = function () { if (!S.fin && S.activo) veredicto(b); }; });
    if (directo) abrir(); else $("[data-abrir]").onclick = abrir;
  }

  function pintar(delta) {
    var p = $(".jg-pts"); p.textContent = S.pts; p.classList.remove("golpe"); void p.offsetWidth; p.classList.add("golpe");
    $(".jg-barra i").style.width = Math.min(100, S.pts) + "%";
    $(".jg-uso").textContent = S.usadas + " de 4 pistas · " + S.evid + " evidencia" + (S.evid === 1 ? "" : "s");
    $(".jg-rv").textContent = rangoDe(S.pts);
    if (delta) { var f = document.createElement("span"); f.className = "jg-flota"; f.textContent = (delta > 0 ? "+" : "") + delta; f.style.color = delta > 0 ? "var(--jg-olive2)" : "var(--jg-bad)"; $(".jg-marc").appendChild(f); setTimeout(function () { f.remove(); }, 1000); }
  }

  function descifrar(el, ms) {
    if (QUIETO || !el) return;
    var nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (w.currentNode.nodeValue.trim()) nodos.push([w.currentNode, w.currentNode.nodeValue]);
    var CH = "▓▒░#$%&@01X/<>", t0 = performance.now();
    (function paso(t) {
      var k = Math.min(1, (t - t0) / ms);
      nodos.forEach(function (n) { var o = n[1], c = Math.floor(o.length * k); n[0].nodeValue = o.slice(0, c) + o.slice(c).replace(/\S/g, function () { return CH[Math.random() * CH.length | 0]; }); });
      if (k < 1) requestAnimationFrame(paso); else nodos.forEach(function (n) { n[0].nodeValue = n[1]; });
    })(t0);
  }

  async function escribir(el, html, yo) {
    if (QUIETO) { el.innerHTML = html; return; }
    var tmp = document.createElement("div"); tmp.innerHTML = html; var txt = tmp.textContent;
    for (var i = 1; i <= txt.length; i += 2) { if (yo !== S) return; el.textContent = txt.slice(0, i); el.insertAdjacentHTML("beforeend", '<span class="jg-cursor"></span>'); await new Promise(function (r) { setTimeout(r, 9); }); }
    el.innerHTML = html;
  }

  async function abrir() {
    var c = CASOS[actual], yo = S;
    $(".jg-inicio").hidden = true; var T = $(".jg-term"); T.hidden = false; estado("Descifrando…");
    var L = actual === 0
      ? ["> conectando con el archivo CR…", "> verificando credenciales… <b>OK</b>", "> desclasificando expediente " + c.n + "-2026…", "> cargando 4 pistas · " + S.claves + " evidencias clave", "> <b>Acceso concedido.</b>"]
      : ["> siguiente expediente: " + c.n + "-2026 · " + c.area, "> desclasificando… <b>OK</b>", "> <b>Caso " + (actual + 1) + " de " + CASOS.length + ".</b>"];
    for (var i = 0; i < L.length; i++) { if (yo !== S) return; var d = document.createElement("div"); d.innerHTML = L[i]; T.appendChild(d); await espera(300); }
    await espera(300); if (yo !== S) return;
    T.hidden = true; $(".jg-exp").hidden = false; estado("Caso " + (actual + 1) + " de " + CASOS.length + " en curso");
    var h = $(".jg-hist");
    for (var j = 0; j < c.hist.length; j++) { if (yo !== S) return; var p = document.createElement("p"); h.appendChild(p); await escribir(p, c.hist[j], yo); }
    if (yo !== S) return;
    $(".jg-preg").hidden = false; $(".jg-ops").hidden = false;
    $$(".jg-pista").forEach(function (b) { b.disabled = false; });
    $(".jg-ayuda").innerHTML = "› Toque una pista para escanearla. Adentro, toque las frases subrayadas que crea que son clave.";
    S.activo = true;
    tic = setInterval(function () {
      if (yo !== S || !ventana) return clearInterval(tic);
      S.seg--; var r = $(".jg-reloj");
      r.querySelector("span").textContent = S.seg; r.querySelector(".a").style.strokeDashoffset = LARGO * (1 - S.seg / G.seg);
      if (S.seg <= 20) r.classList.add("urge");
      if (S.seg <= 0) { clearInterval(tic); veredicto(null); }
    }, 1000);
  }

  async function escanear(b) {
    if (b.classList.contains("abierta") || b.dataset.esc || S.fin || !S.activo) return;
    var yo = S; b.dataset.esc = 1;
    var s = document.createElement("div"); s.className = "jg-scan"; s.innerHTML = '<span>ESCANEANDO</span><span class="jg-pb"><i></i></span>'; b.appendChild(s);
    await espera(900); if (yo !== S) return;
    s.remove(); b.classList.add("abierta"); var i = +b.dataset.p;
    b.querySelector(".jg-tapa").outerHTML = CASOS[actual].pistas[i][2]; b.querySelector(".jg-tipo span").textContent = "Analizada";
    var hu = b.querySelector(".jg-huella"); if (hu) hu.remove();
    descifrar(b.querySelector(".jg-doc"), 650);
    S.usadas++; S.pts = Math.max(25, S.pts - 15); pintar(-15); estado("Pista " + (i + 1) + " analizada");
    b.querySelectorAll(".jg-ev").forEach(function (e) { e.onclick = function (x) { x.stopPropagation(); marcar(e); }; });
  }

  function marcar(e) {
    if (S.fin || e.classList.contains("marcada") || e.classList.contains("falsa")) return;
    if (e.dataset.k === "1") {
      e.classList.add("marcada");
      var h = ventana.querySelector(".jg-hueco:not(.llena)"); if (h) { h.classList.add("llena"); h.textContent = "✓ " + e.dataset.n; }
      S.evid++; S.pts += 5; pintar(5); $(".jg-evc").textContent = S.evid + " / " + S.claves; estado("Evidencia clave registrada");
    } else { e.classList.add("falsa"); estado("Ese dato no cambia el caso"); }
  }

  function calcHTML(c) {
    return '<div class="jg-calc">' + c.calc.map(function (r, k) { return "<div" + (k === c.calc.length - 1 ? ' class="tot"' : "") + "><span>" + r[0] + "</span><span" + (typeof r[1] === "number" ? ' data-n="' + r[1] + '">$ 0' : ">" + r[1]) + "</span></div>"; }).join("") + "</div>";
  }
  async function animarCalc(caja, yo) {
    var filas = caja.querySelectorAll(".jg-calc div");
    for (var k = 0; k < filas.length; k++) { if (yo !== S) return; filas[k].classList.add("ver"); var sp = filas[k].lastElementChild; if (sp.dataset.n) contar(sp, +sp.dataset.n, 600, "$ "); await espera(380); }
  }

  /* ---------- veredicto: si acierta sigue, si falla vuelve a empezar ---------- */
  async function veredicto(b) {
    var c = CASOS[actual], yo = S;
    S.fin = true; clearInterval(tic);
    var ok = !!b && +b.dataset.o === c.ok, bono = ok ? Math.round(S.seg / 12) : 0, ganados = ok ? S.pts + bono : 0;
    $$(".jg-op").forEach(function (x) { x.disabled = true; if (ok && +x.dataset.o === c.ok) x.classList.add("bien"); else if (x === b) x.classList.add("mal"); else x.classList.add("apagada"); });
    $$(".jg-pista").forEach(function (x) { x.disabled = true; });
    if (!ok) { estado(b ? "Veredicto errado" : "Tiempo agotado"); await espera(900); if (yo === S) fallo(c, !b); return; }
    G.total += ganados; G.resueltos++; guardarMarca(G.total);
    estado("Caso resuelto"); pintarProgreso();
    var ultimo = actual === CASOS.length - 1;
    var v = $(".jg-ver"); v.hidden = false;
    v.innerHTML = '<span class="jg-estampa">RESUELTO</span><h3>' + c.bien + "</h3><p>" + c.expl + "</p>" + calcHTML(c) +
      '<p class="jg-ley">' + c.ley + "</p>" +
      '<div class="jg-rango"><b class="jg-fin">0</b><strong>+' + ganados + " puntos · " + grado() + '</strong><span>Base ' + (S.pts - S.evid * 5) + " · evidencias +" + S.evid * 5 + " · tiempo +" + bono + "</span></div>" +
      '<div class="jg-cta"><button class="jg-btn oro" type="button" data-sig>' + (ultimo ? "Ver mi resultado final →" : "Siguiente expediente: " + CASOS[actual + 1].t + " →") + "</button></div>";
    v.querySelector("[data-sig]").onclick = function () { if (ultimo) final(); else { cargar(actual + 1, true); subir(); } };
    if (innerWidth < 900) v.scrollIntoView({ behavior: QUIETO ? "auto" : "smooth", block: "start" });
    await espera(400); await animarCalc(v, yo); if (yo !== S) return;
    contar(v.querySelector(".jg-fin"), ganados, 700, "");
    v.querySelector("[data-sig]").focus({ preventScroll: true });
  }

  function fallo(c, tiempo) {
    G.cayo = true; pintarProgreso(); var yo = S;
    var letra = "ABC"[c.ok];
    $(".jg-cuerpo").innerHTML = '<div class="jg-app"><div class="jg-final mal">' +
      '<div class="jg-trofeo"><svg viewBox="0 0 24 24"><path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg></div>' +
      '<span class="jg-grado">' + (tiempo ? "Se acabó el tiempo" : "Caso fallido") + " · " + c.n + " " + c.t + "</span>" +
      "<h3>Falló en el caso " + (actual + 1) + " de " + CASOS.length + ".</h3>" +
      "<p>Nivel " + NIVELES[G.nivel].nombre + ". Llegó hasta <b style=\"color:#fff\">" + grado() + "</b>. Para llegar al final tiene que volver a empezar desde el primer expediente.</p>" +
      '<div class="jg-cifras"><div><b>' + G.total + "</b><span>Puntos</span></div><div><b>" + G.resueltos + " / " + CASOS.length + "</b><span>Casos resueltos</span></div><div><b>" + (marcas[G.nivel] || G.total) + "</b><span>Mejor marca</span></div></div>" +
      '<div class="jg-falla"><p><b>La respuesta correcta era la ' + letra + ".</b> " + c.expl + "</p>" + calcHTML(c) + '<p class="jg-ley">' + c.ley + "</p></div>" +
      '<div class="jg-cta"><button class="jg-btn oro" type="button" data-otra>Volver a empezar</button><button class="jg-btn claro" type="button" data-niveles>Cambiar de nivel</button><a class="jg-btn claro" target="_blank" rel="noopener" href="' + enlaceWa(c.wa) + '">¿Le pasó algo parecido? Escríbanos</a></div>' +
      "</div></div>";
    $("[data-otra]").onclick = function () { nuevaPartida(); subir(); };
    $("[data-niveles]").onclick = function () { elegirNivel(); subir(); };
    subir(); $("[data-otra]").focus({ preventScroll: true });
    animarCalc($(".jg-falla"), yo);
  }

  function final() {
    clearInterval(tic); S = {};
    var sigNivel = ORDEN[ORDEN.indexOf(G.nivel) + 1];
    actual = CASOS.length; pintarProgreso();
    $(".jg-cuerpo").innerHTML = '<div class="jg-app"><div class="jg-final">' +
      '<div class="jg-trofeo"><svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg></div>' +
      '<span class="jg-grado">Nivel ' + NIVELES[G.nivel].nombre + " · " + CASOS.length + " de " + CASOS.length + " casos resueltos</span>" +
      "<h3>¡Felicitaciones! Usted es <em>" + NIVELES[G.nivel].titulo + "</em>.</h3>" +
      "<p>Resolvió todos los expedientes sin fallar uno solo. Así trabajamos en Carvajal &amp; Rivera: revisamos cada detalle hasta encontrar lo que la ley dice a su favor.</p>" +
      '<div class="jg-cifras"><div><b class="jg-fin">0</b><span>Puntos</span></div><div><b>' + CASOS.length + " / " + CASOS.length + "</b><span>Casos</span></div><div><b>" + marcas[G.nivel] + "</b><span>Mejor marca</span></div></div>" +
      '<div class="jg-cta"><a class="jg-btn oro" target="_blank" rel="noopener" href="' + enlaceWa("Hola, terminé El Expediente (nivel " + NIVELES[G.nivel].nombre + ") en su página con " + G.total + " puntos. Quisiera hacerles una consulta.") + '">Escríbanos por WhatsApp</a>' +
        (sigNivel ? '<button class="jg-btn claro" type="button" data-subir>Subir al nivel ' + NIVELES[sigNivel].nombre + " →</button>" : "") +
        '<button class="jg-btn claro" type="button" data-niveles>Elegir nivel</button></div>' +
      "</div></div>";
    $("[data-niveles]").onclick = function () { elegirNivel(); subir(); };
    if (sigNivel) $("[data-subir]").onclick = function () { nuevaPartida(sigNivel); subir(); };
    subir();
    contar($(".jg-fin"), G.total, 1200, "");
    confeti(); setTimeout(confeti, 700);
  }

  function contar(el, n, ms, pre) {
    if (!el) return;
    if (QUIETO) { el.textContent = pre + n.toLocaleString("es-CO"); return; }
    var t0 = performance.now();
    (function p(t) { var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = pre + Math.round(n * e).toLocaleString("es-CO"); if (k < 1) requestAnimationFrame(p); })(t0);
  }

  function confeti() {
    if (QUIETO) return;
    var c = document.createElement("canvas"); c.className = "jg-confeti"; document.body.appendChild(c);
    var x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
    var col = ["#e6c67f", "#c9a24d", "#a9bc63", "#f6f3ea", "#7fd3e6"];
    var P = Array.from({ length: 160 }, function () { return { x: innerWidth * (.3 + Math.random() * .4), y: innerHeight * .4, vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 5, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: col[Math.random() * col.length | 0] }; });
    var n = 0;
    (function f() {
      x.clearRect(0, 0, c.width, c.height);
      P.forEach(function (p) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.beginPath(); if (x.roundRect) x.roundRect(-p.s / 2, -p.s / 2, p.s, p.s * .7, 1.5); else x.rect(-p.s / 2, -p.s / 2, p.s, p.s * .7); x.fill(); x.restore(); });
      if (++n < 190) requestAnimationFrame(f); else c.remove();
    })();
  }

  /* fondo: red de datos que solo se mueve mientras se ve */
  function red(c, obs) {
    if (!c) return;
    var x = c.getContext("2d"), W, H, N = [], vis = false, corriendo = false;
    function tam() { var r = c.getBoundingClientRect(); W = c.width = r.width; H = c.height = r.height; N = Array.from({ length: Math.min(70, Math.round(W * H / 18000)) }, function () { return { x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }; }); }
    function f() {
      if (!c.isConnected) { corriendo = false; return; }
      x.clearRect(0, 0, W, H);
      N.forEach(function (a, i) {
        if (!QUIETO) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; }
        x.fillStyle = "rgba(230,198,127,.55)"; x.fillRect(a.x - 1.2, a.y - 1.2, 2.4, 2.4);
        for (var j = i + 1; j < N.length; j++) { var b = N[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { x.strokeStyle = "rgba(201,162,77," + ((1 - d / 130) * .22) + ")"; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } }
      });
      if (vis && !QUIETO) requestAnimationFrame(f); else corriendo = false;
    }
    tam(); addEventListener("resize", tam);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis && !corriendo) { corriendo = true; f(); } }).observe(obs);
    else { vis = true; f(); }
  }

  /* ---------- arranque en la página ---------- */
  red(raiz.querySelector(".jg-red"), raiz);
  pintarMarca();
  raiz.querySelectorAll("[data-jugar]").forEach(function (b) { b.addEventListener("click", abrirVentana); });
  window.CR_JUEGO = abrirVentana;
})();
