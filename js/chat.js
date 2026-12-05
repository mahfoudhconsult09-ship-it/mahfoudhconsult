/* Site chat: a free answer bot. No AI service, no server. Answers come from data/faq.json.
   All text is written with textContent. */
(function () {
  "use strict";
  var MAX_SENDS = 30;
  var FALLBACK = "I'm not sure about that one. Please use the Contact page so Mahfoudh can answer you directly.";
  var data = [], sends = 0;
  var btn = document.getElementById("chat-open");
  var panel = document.getElementById("chat-panel");
  if (!btn || !panel) return;
  var log = document.getElementById("chat-log"), form = document.getElementById("chat-form"), input = document.getElementById("chat-input"), send = document.getElementById("chat-send"), close = document.getElementById("chat-close");

  function add(role, text) {
    var p = document.createElement("p");
    p.className = "chat-msg " + role;
    p.textContent = text;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }
  function open(v) { panel.hidden = !v; btn.setAttribute("aria-expanded", String(v)); if (v) input.focus(); }

  btn.addEventListener("click", function () { open(panel.hidden); });
  close.addEventListener("click", function () { open(false); btn.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); } });

  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(); }
  function lev(a, b) {
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  // A key word counts if it appears, or a close misspelling of it (long words only).
  function wordHit(w, words) {
    for (var i = 0; i < words.length; i++) {
      var t = words[i];
      if (t === w) return true;
      if (w.length >= 5 && Math.abs(t.length - w.length) <= 1 && lev(t, w) <= 1) return true;
    }
    return false;
  }
  function score(entry, text, words) {
    var s = 0;
    entry.keys.forEach(function (k) {
      var kn = norm(k);
      if (kn.indexOf(" ") >= 0) { if ((" " + text + " ").indexOf(" " + kn + " ") >= 0) s += 2; }
      else if (wordHit(kn, words)) s += 1;
    });
    return s;
  }
  function answer(q) {
    var text = norm(q);
    if (!text || !data.length) return FALLBACK;
    var words = text.split(" "), best = null, bs = 0;
    data.forEach(function (e) { var s = score(e, text, words); if (s > bs) { bs = s; best = e; } });
    return best ? best.a : FALLBACK;
  }

  var ready = false;
  fetch("/data/faq.json").then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.json(); })
    .then(function (j) { data = j; ready = true; })
    .catch(function () { ready = false; })
    .then(function () {
      if (!log.children.length) add("bot", ready ? "Hi! I can answer questions about Mahfoudh's services, past work and how to get in touch. What would you like to know?" : "The chat is unavailable right now. Please use the Contact page.");
    });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    if (sends >= MAX_SENDS) { add("bot", "You've reached the message limit for this visit. Please use the Contact page to reach Mahfoudh directly."); return; }
    sends++;
    input.value = "";
    add("user", text);
    add("bot", ready ? answer(text) : "The chat is unavailable right now. Please use the Contact page.");
    input.focus();
  });
})();
