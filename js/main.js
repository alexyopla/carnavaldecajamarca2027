(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const money = n => "S/ " + n.toFixed(2);
  let lang = "es";
  try { lang = localStorage.getItem("lang") === "en" ? "en" : "es"; } catch (e) {}
  const T = () => I18N[lang], W = () => I18N.es.wa;
  const ALL = MODELOS.concat(YOPLA);
  const pick = {}; ALL.forEach(m => pick[m.id] = { talla: "M", qty: 1 });
  let dQty = 1;
  const wa = (num, text) => `https://wa.me/${num}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  const note = () => lang === "en" ? "\n" + W().en : "";
  const nameOf = m => lang === "en" ? m.n_en : m.n;

  function applyLang() {
    const t = T();
    document.documentElement.lang = lang; document.title = t.title;
    $$("[data-t]").forEach(e => e.innerHTML = t[e.dataset.t]);
    $$("[data-taria]").forEach(e => e.setAttribute("aria-label", t[e.dataset.taria]));
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("#brand").textContent = NEGOCIO.nombre;
    $("#tPick").textContent = lang === "en" ? NEGOCIO.recojo_en : NEGOCIO.recojo;
    $("#poster").alt = t.posterAlt;
    $("#hWa").href = wa(CONSULTAS.wa); $("#fInq").href = wa(CONSULTAS.wa);
    $("#fOrders").href = wa(PEDIDOS.wa); $("#fab").href = wa(PEDIDOS.wa);
    $("#comBtn").href = GRUPO_WA;
    buildGrid(); renderDelivery();
  }

  function buildGrid() {
    $("#grid").innerHTML = cards(ALL);
    ALL.forEach(m => cardUpdate(m.id));
  }
  function cards(list) {
    const t = T();
    return list.map(m => {
      const p = pick[m.id], n = nameOf(m);
      return `<article class="card" data-id="${m.id}">
        <div class="ph" data-label="${n}"><img src="${m.img}" alt="${n}" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"><span class="badge">${t.badge}</span></div>
        <div class="cb"><h3>${n}</h3>
          <div class="price">${money(PRECIO)} <small>· ${t.badge}</small></div>
          <p class="pm">${t.presale}</p>
          <div><span class="lab">${t.size}</span><div class="sizes">${TALLAS.map(s => `<button type="button" data-act="size" data-v="${s}" aria-pressed="${p.talla === s}">${s}</button>`).join("")}</div></div>
          <div class="qrow"><div><span class="lab">${t.qty}</span><div class="qty"><button type="button" data-act="minus" aria-label="${t.minus}">−</button><output>${p.qty}</output><button type="button" data-act="plus" aria-label="${t.plus}">+</button></div></div><div class="tot"></div></div>
          <a class="btn wab" data-act="buy" target="_blank" rel="noopener"><svg class="waic"><use href="#wa"/></svg>${t.buy}</a>
        </div></article>`;
    }).join("");
  }
  function cardUpdate(id) {
    const c = $(`.card[data-id=${id}]`), p = pick[id], m = ALL.find(x => x.id === id), t = T();
    c.querySelector("output").textContent = p.qty;
    c.querySelector(".tot").innerHTML = `<b>${t.total(p.qty)}</b>` + (p.qty >= KIT_MIN ? `<span class="kitok">${t.cardKit}</span>` : "");
    c.querySelector("[data-act=buy]").href = wa(PEDIDOS.wa, W().buy(m.n, p.talla, p.qty) + (p.qty >= KIT_MIN ? " (KIT: entrega gratis en Cajamarca)" : "") + note());
  }
  const onCard = e => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const card = b.closest(".card"), id = card.dataset.id, p = pick[id];
    if (b.dataset.act === "size") { p.talla = b.dataset.v; card.querySelectorAll("[data-act=size]").forEach(x => x.setAttribute("aria-pressed", x === b)); }
    if (b.dataset.act === "minus") p.qty = Math.max(1, p.qty - 1);
    if (b.dataset.act === "plus") p.qty = Math.min(99, p.qty + 1);
    cardUpdate(id);
  };
  $("#grid").addEventListener("click", onCard);

  function renderDelivery() {
    const t = T(), w = W(), kit = dQty >= KIT_MIN;
    $("#dQty").textContent = dQty;
    $("#wRecojo").href = wa(PEDIDOS.wa, w.confirm(w.opt.recojo, w.free, dQty) + note());
    $("#pHotel").textContent = kit ? t.freeKit : money(COSTO.hotel); $("#pHotel").classList.toggle("free", kit);
    $("#wHotel").href = wa(PEDIDOS.wa, w.confirm(w.opt.hotel, kit ? w.free + " por KIT" : money(COSTO.hotel), dQty) + note());
    $("#pBanos").textContent = money(COSTO.banos);
    $("#wBanos").href = wa(PEDIDOS.wa, w.confirm(w.opt.banos, money(COSTO.banos), dQty) + note());
    $("#wOther").href = wa(PEDIDOS.wa, w.otherQ + note());
  }
  $("#dMinus").onclick = () => { dQty = Math.max(1, dQty - 1); renderDelivery(); };
  $("#dPlus").onclick = () => { dQty = Math.min(999, dQty + 1); renderDelivery(); };

  $$("[data-lang]").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {} applyLang();
  }));
  applyLang();
})();
