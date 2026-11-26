// Rozimi Games : langue (FR / EN / AR), versions et téléchargements lus dans versions.json,
// galeries de captures. Aucun service extérieur, aucune donnée envoyée.
{
  const T = window.I18N || {};
  const original = new Map();          // textes français d'origine
  let lang = "fr";
  let data = null;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const word = k => (T[lang] && T[lang][k]) || T.fr[k] || k;

  function fmtDate(iso) {
    try {
      const loc = lang === "ar" ? "ar" : (lang === "en" ? "en-GB" : "fr-FR");
      return new Date(iso + "T12:00:00").toLocaleDateString(loc, {day: "numeric", month: "long", year: "numeric"});
    } catch (e) { return iso; }
  }

  function applyLang(l) {
    lang = T[l] || l === "fr" ? l : "fr";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    for (const el of document.querySelectorAll("[data-t]")) {
      if (!original.has(el)) original.set(el, el.innerHTML);
      const k = el.dataset.t;
      el.innerHTML = lang !== "fr" && T[lang] && T[lang][k] ? T[lang][k] : original.get(el);
    }
    for (const b of document.querySelectorAll(".langs button")) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    }
    for (const el of document.querySelectorAll("[data-only]")) {
      el.hidden = el.dataset.only !== lang;
    }
    try { localStorage.setItem("rozimi-lang", lang); } catch (e) {}
    renderGames();
  }

  function renderGames() {
    if (!data) return;
    for (const g of data.games) {
      const v = g.versions[0];
      if (!v) continue;
      const parts = [
        `${esc(word("m_version"))} <b>${esc(v.version)}</b> ${esc(word("m_of"))} <b>${esc(fmtDate(v.date))}</b>`,
        `${esc(word("m_android"))} <b>${esc(g.android)}</b> ${esc(word("m_plus"))}`
      ];
      if (v.size) parts.push(`${esc(word("m_size"))} <b>${esc(v.size)}</b>`);
      const meta = document.getElementById("meta-" + g.id);
      if (meta) meta.innerHTML = parts.join(" · ");
      const dlm = document.getElementById("dlmeta-" + g.id);
      if (dlm) dlm.innerHTML = `<b>${esc(g.name)}</b> (${esc(g.dim)}) · ` + parts.join(" · ") +
        ` · ${esc(word("m_pkg"))} <b>${esc(g.package)}</b>`;
      for (const a of document.querySelectorAll(`.dl-btn[data-game="${g.id}"]`)) {
        a.href = v.apk;
        a.rel = "noopener";
      }
      const ch = document.getElementById("changes-" + g.id);
      if (ch) {
        ch.innerHTML = g.versions.map(x => {
          const notes = (x.notes && (x.notes[lang] || x.notes.fr)) || [];
          return `<li><span class="v">${esc(x.version)}</span> · ${esc(fmtDate(x.date))}<ul>${notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></li>`;
        }).join("");
      }
    }
    const soc = document.getElementById("social");
    if (soc && Array.isArray(data.social)) {
      soc.innerHTML = data.social.filter(s => /^https:\/\//.test(s.url || ""))
        .map(s => `<a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a>`).join("");
    }
  }

  // galeries : boutons précédent / suivant et flèches du clavier
  function slide(gal, dir) {
    const fig = gal.querySelector("figure");
    if (!fig) return;
    const step = (fig.getBoundingClientRect().width + 14) * dir * (document.documentElement.dir === "rtl" ? -1 : 1);
    gal.scrollBy({left: step, behavior: "smooth"});
  }
  for (const b of document.querySelectorAll(".galnav button")) {
    b.addEventListener("click", () => slide(document.getElementById(b.dataset.gal), Number(b.dataset.dir)));
  }
  for (const gal of document.querySelectorAll(".gallery")) {
    gal.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); slide(gal, 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); slide(gal, -1); }
    });
  }
  for (const b of document.querySelectorAll(".langs button")) {
    b.addEventListener("click", () => applyLang(b.dataset.lang));
  }

  // langue de départ : celle choisie avant, sinon celle du téléphone
  let start = "fr";
  try { start = localStorage.getItem("rozimi-lang") || ""; } catch (e) { start = ""; }
  if (!start) {
    const nav = (navigator.language || "fr").slice(0, 2);
    start = ["fr", "en", "ar"].includes(nav) ? nav : "fr";
  }
  applyLang(start);

  fetch("versions.json", {cache: "no-cache"})
    .then(r => r.json())
    .then(j => { data = j; renderGames(); })
    .catch(() => {});
}
