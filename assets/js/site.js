(function(){
"use strict";
var A = window.AURORA || {};
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function store(k, v){ try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch(e){ return null; } }
function toast(msg){ var t = $(".toast"); if(!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t);} t.textContent = msg; t.classList.add("on"); setTimeout(function(){ t.classList.remove("on"); }, 1400); }
function logBlock(name, ev){
  return '<div class="log"><span class="ln">' + esc(name) + '</span>' + ev.map(function(r){
    return '<span class="k">' + esc(r[0]) + '</span> ' + (r[2] ? '<span class="w">' + esc(r[1]) + '</span>' : esc(r[1]));
  }).join("<br>") + '</div>';
}
var TYPE = {identidad:"Identidad", saas:"SaaS", cloud:"Cloud"};

// copy buttons
function wireCopy(root){
  $$("pre.q", root).forEach(function(pre){
    if ($(".copy", pre)) return;
    var b = document.createElement("button"); b.className = "btn copy"; b.type = "button"; b.textContent = "Copiar";
    b.setAttribute("aria-label", "Copiar query al portapapeles");
    b.addEventListener("click", function(){
      var txt = $("code", pre).textContent;
      var done = function(){ toast("Query copiada"); };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done, fallback); } else { fallback(); }
      function fallback(){ var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch(e){} ta.remove(); }
    });
    pre.appendChild(b);
  });
}

// attack chain
function chain(){
  var host = $("#chain"); if (!host || !A.chain) return;
  var panel = $("#stagepanel");
  host.setAttribute("role", "tablist");
  host.innerHTML = A.chain.map(function(s, i){
    return '<button role="tab" id="tab-' + s.id + '" aria-controls="stagepanel" aria-selected="' + (i===0) + '" tabindex="' + (i===0?0:-1) + '" data-i="' + i + '"><span class="n">0' + (i+1) + '</span><br>' + esc(s.name) + '<small>' + esc(s.attack.join(" · ")) + '</small></button>';
  }).join("");
  function show(i){
    var s = A.chain[i];
    $$("button", host).forEach(function(b){ var on = +b.dataset.i === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    panel.setAttribute("aria-labelledby", "tab-" + s.id);
    panel.innerHTML = '<h3>' + esc(s.name) + ' <span class="pill cy">' + esc(s.det) + '</span></h3><p>' + esc(s.what) + '</p>' +
      '<div class="analog"><span class="k">ANALOGÍA</span>' + esc(s.analogy) + '<br><span class="mu">Límite: ' + esc(s.limit) + '</span></div>' +
      '<p>' + s.attack.map(function(t){ return '<span class="pill vi">' + esc(t) + '</span>'; }).join("") + s.logs.map(function(t){ return '<span class="pill">' + esc(t) + '</span>'; }).join("") + '</p>';
  }
  host.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) show(+b.dataset.i); });
  host.addEventListener("keydown", function(e){
    var btns = $$("button", host), i = btns.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var n = (i + (e.key === "ArrowRight" ? 1 : -1) + btns.length) % btns.length; btns[n].focus(); show(n); }
  });
  show(0);
}

// timeline
function timeline(){
  var host = $("#timeline"); if (!host || !A.events) return;
  host.innerHTML = A.events.map(function(e, i){
    var cls = "t-" + e.type + (e.alert ? " hasalert" : "") + (e.alert === "CASO" ? " case" : "");
    var al = e.alert ? '<span class="pill ' + (e.alert === "CASO" || e.alert.indexOf("Crítica") > -1 ? "cr" : "al") + '">' + esc(e.alert) + '</span>' : '<span class="pill">—</span>';
    return '<li class="' + cls + '" data-type="' + e.type + '"><button class="ev" aria-expanded="false" aria-controls="ev' + i + '"><span class="time">' + esc(e.t) + '</span><span><span class="ttl">' + esc(e.title) + '</span><br><span class="note">' + esc(TYPE[e.type]) + ' · ' + esc(e.log) + '</span></span>' + al + '</button>' +
      '<div class="det" id="ev' + i + '" hidden><p>' + esc(e.desc) + '</p><div class="evidence">' + logBlock(e.log, e.ev) + '</div></div></li>';
  }).join("");
  host.addEventListener("click", function(ev){
    var b = ev.target.closest("button.ev"); if (!b) return;
    var d = document.getElementById(b.getAttribute("aria-controls")); var open = d.hidden; d.hidden = !open; b.setAttribute("aria-expanded", open);
  });
  var all = $("#expandAll"); if (all) all.addEventListener("click", function(){
    var open = all.getAttribute("aria-pressed") !== "true"; all.setAttribute("aria-pressed", open); all.textContent = open ? "Contraer todo" : "Expandir todo";
    $$("button.ev", host).forEach(function(b){ document.getElementById(b.getAttribute("aria-controls")).hidden = !open; b.setAttribute("aria-expanded", open); });
  });
}

// filters (timeline + logs)
function filters(){
  var bar = $("#filters"); if (!bar) return;
  bar.addEventListener("click", function(e){
    var b = e.target.closest("button[data-f]"); if (!b) return;
    $$("button[data-f]", bar).forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
    var f = b.dataset.f;
    $$("[data-type]").forEach(function(el){ el.hidden = !(f === "all" || el.dataset.type === f); });
    var c = $("#count"); if (c) c.textContent = $$("[data-type]").filter(function(el){ return !el.hidden; }).length + " eventos";
  });
  var ev = $("#toggleEv"); if (ev) ev.addEventListener("click", function(){
    var hide = ev.getAttribute("aria-pressed") !== "true"; ev.setAttribute("aria-pressed", hide);
    ev.textContent = hide ? "Mostrar evidencia" : "Ocultar evidencia"; document.body.classList.toggle("hide-ev", hide);
  });
}

// logs page
function logs(){
  var host = $("#logs"); if (!host || !A.events) return;
  host.innerHTML = A.events.map(function(e){
    return '<article class="card" data-type="' + e.type + '"><p class="eyebrow">' + esc(e.t) + ' · ' + esc(TYPE[e.type]) + '</p><h3>' + esc(e.title) + '</h3><p class="mu">' + esc(e.desc) + '</p><div class="evidence">' + logBlock(e.log, e.ev) + '</div></article>';
  }).join("");
  var c = $("#count"); if (c) c.textContent = A.events.length + " eventos";
}

// detections
function dets(){
  var host = $("#dets"); if (!host || !A.dets) return;
  var rows = [["Severidad","sev"],["Técnica ATT&CK","tech"],["MITRE DET","det"],["Activo afectado","asset"],["Log source","src"],["Campos clave","fields"],["Señal","signal"],["Correlación","corr"],["Falsos positivos","fp"],["Respuesta","resp"]];
  host.innerHTML = A.dets.map(function(d, i){
    return '<details class="card b-' + (d.sevc === "crit" ? "cr" : "al") + '"' + (i===0?" open":"") + ' id="' + d.id.toLowerCase() + '"><summary><span class="did">' + d.id + '</span><span class="dname">' + esc(d.name) + '</span><span class="pill ' + (d.sevc==="crit"?"cr":"al") + '">' + esc(d.sev) + '</span><span class="pill vi">' + esc(d.det) + '</span></summary><div class="body">' +
      '<div class="analog"><span class="k">ANALOGÍA</span>' + esc(d.analogy) + '</div>' +
      '<table class="f">' + rows.map(function(r){ return '<tr><th scope="row">' + r[0] + '</th><td>' + esc(d[r[1]]) + '</td></tr>'; }).join("") + '</table>' +
      '<p class="eyebrow">Query conceptual · KQL</p><pre class="q"><code>' + esc(d.q) + '</code></pre><p class="note">Conceptual: valida nombres de campos y umbrales contra tu tenant y tu baseline antes de usarla.</p></div></details>';
  }).join("");
  var qc = $("#qc"); if (qc) qc.innerHTML = '<pre class="q"><code>' + esc(A.qc) + '</code></pre>';
  wireCopy(document);
  $$("[data-toggle-all]").forEach(function(b){ b.addEventListener("click", function(){ var open = b.dataset.toggleAll === "open"; $$("details", host).forEach(function(d){ d.open = open; }); }); });
}

// playbook + checklist
function playbook(){
  var host = $("#playbook"); if (host && A.playbook) host.innerHTML = A.playbook.map(function(p, i){
    var c = {cyan:"cy", violet:"vi", alert:"al", ok:"ok"}[p.color];
    return '<article class="card phase b-' + c + '"><h3><span>' + (i+1) + '. ' + esc(p.phase) + '</span><span class="pill">' + esc(p.time) + '</span></h3><ol>' + p.actions.map(function(a){ return '<li>' + esc(a) + '</li>'; }).join("") + '</ol></article>';
  }).join("");
  var ck = $("#checklist"); if (!ck || !A.checklist) return;
  var KEY = "iamworried.checklist.v1", st = store(KEY) || {}, n = 0;
  ck.innerHTML = A.checklist.map(function(g){
    return '<div class="card"><h3>' + esc(g.g) + '</h3><ul class="chk">' + g.items.map(function(it){ var id = "c" + (n++); return '<li><label><input type="checkbox" data-id="' + id + '"' + (st[id] ? " checked" : "") + '><span>' + esc(it) + '</span></label></li>'; }).join("") + '</ul></div>';
  }).join("");
  function upd(){ var b = $$("input", ck), on = b.filter(function(x){ return x.checked; }).length; $("#pbar").style.width = (100*on/b.length) + "%"; $("#ptxt").textContent = on + " de " + b.length; }
  ck.addEventListener("change", function(e){ if (e.target.dataset.id){ st[e.target.dataset.id] = e.target.checked; store(KEY, st); upd(); } });
  var r = $("#resetChk"); if (r) r.addEventListener("click", function(){ st = {}; store(KEY, st); $$("input", ck).forEach(function(x){ x.checked = false; }); upd(); });
  upd();
}

document.addEventListener("DOMContentLoaded", function(){ chain(); timeline(); logs(); filters(); dets(); playbook(); wireCopy(document); });
})();
