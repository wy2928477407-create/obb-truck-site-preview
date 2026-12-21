// 统一交互：导航悬浮分类面板、SDEE 规整组件明细表、图库切换、放大灯箱、复制料号与 FAQ
window.initSdeeProductPage = function (cfg) {
  const parts = cfg.parts || [];
  let curCat = "all";
  let query = "";

  function openLightbox(src, title) {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    document.getElementById("lbImg").src = src;
    document.getElementById("lbTitle").textContent = title || "实物实拍图";
    lb.hidden = false;
  }

  function renderTable() {
    const tbody = document.getElementById("bomBody");
    if (!tbody) return;
    const q = query.trim().toLowerCase();
    const list = parts.filter(p => {
      const mCat = curCat === "all" || p.cat === curCat;
      const mQ = !q || p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.pos.toLowerCase().includes(q);
      return mCat && mQ;
    });
    const countEl = document.getElementById("bomCount");
    if (countEl) countEl.textContent = `共 ${list.length} 项`;
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--muted)">未找到匹配组件，请清空搜索关键词。</td></tr>`;
      return;
    }
    tbody.innerHTML = list.map(p => `
      <tr>
        <td class="mono">${p.seq}</td>
        <td><div class="part-thumb-cell" data-zoom-src="${p.img}" data-zoom-title="${p.seq}. ${p.name}（${p.code}）"><img src="${p.img}" alt="${p.name}" /></div></td>
        <td><strong>${p.name}</strong></td>
        <td><span class="code-tag mono">${p.code}</span></td>
        <td class="mono" style="font-weight:700">${p.qty}</td>
        <td>${p.pos}</td>
        <td style="text-align:right;white-space:nowrap">
          <button class="t-btn" type="button" data-focus-code="${p.code}">单品页</button>
          <button class="t-btn" type="button" data-zoom-src="${p.img}" data-zoom-title="${p.seq}. ${p.name}（${p.code}）">大图</button>
          <button class="t-btn" type="button" data-lead-code="${p.code}" data-lead-name="${p.name}">留言</button>
        </td>
      </tr>
    `).join("");
  }

  function focusPart(code, scrollTop) {
    const p = parts.find(x => x.code.toLowerCase() === String(code || "").trim().toLowerCase());
    if (!p) return;
    const h1 = document.querySelector(".pdp-info h1");
    const sum = document.querySelector(".pdp-summary");
    const mainImg = document.getElementById("mainImg");
    const lead = document.getElementById("leadCodeInput");
    const firstVal = document.querySelector(".kv-table .kv-row:first-child strong .mono");
    const firstCopy = document.querySelector(".kv-table .kv-row:first-child .copy-pill");
    if (h1) h1.textContent = p.name;
    if (sum) sum.textContent = `所属总成：${cfg.assemblyTitle} · 安装位置：${p.pos} · 配套用量：${p.qty}`;
    if (mainImg && p.img) { mainImg.src = p.img; mainImg.alt = p.name; }
    if (firstVal) firstVal.textContent = p.code;
    if (firstCopy) firstCopy.dataset.copy = p.code;
    if (lead) lead.value = p.code;
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const urlPart = new URLSearchParams(location.search).get("part");
  if (urlPart) focusPart(urlPart, false);

  document.querySelectorAll(".f-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".f-pill").forEach(x => x.classList.remove("is-active"));
      btn.classList.add("is-active");
      curCat = btn.dataset.cat;
      renderTable();
    });
  });

  const searchEl = document.getElementById("bomSearch");
  if (searchEl) {
    searchEl.addEventListener("input", e => { query = e.target.value; renderTable(); });
  }

  document.addEventListener("click", e => {
    const f = e.target.closest("[data-focus-code]");
    if (f) { focusPart(f.dataset.focusCode, true); return; }
    const z = e.target.closest("[data-zoom-src]");
    if (z) { openLightbox(z.dataset.zoomSrc, z.dataset.zoomTitle); return; }
    const l = e.target.closest("[data-lead-code]");
    if (l) {
      const codeInput = document.getElementById("leadCodeInput");
      const noteInput = document.getElementById("leadNoteInput");
      if (codeInput) codeInput.value = `${l.dataset.leadCode} (${l.dataset.leadName})`;
      if (noteInput) noteInput.value = `需要核对 ${cfg.assemblyCode} 下的组件 ${l.dataset.leadName}（${l.dataset.leadCode}），请确认供货周期与包装。`;
      const cf = document.getElementById("contact-form");
      if (cf) cf.scrollIntoView({ behavior: "smooth" });
    }
  });

  document.querySelectorAll(".pdp-thumb").forEach(b => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".pdp-thumb").forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active");
      document.getElementById("mainImg").src = b.dataset.src;
    });
  });

  const stage = document.getElementById("pdpStage");
  if (stage) {
    stage.addEventListener("click", () => openLightbox(document.getElementById("mainImg").src, cfg.assemblyTitle));
  }

  renderTable();
};

document.addEventListener("DOMContentLoaded", () => {
  // 拷贝料号
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).catch(() => {});
      const old = btn.textContent;
      btn.classList.add("is-copied");
      btn.textContent = "已复制";
      setTimeout(() => { btn.classList.remove("is-copied"); btn.textContent = old; }, 1500);
    });
  });

  // 灯箱关闭
  const lb = document.getElementById("lightbox");
  const lbClose = document.getElementById("lbClose");
  if (lb && lbClose) {
    lbClose.onclick = () => lb.hidden = true;
    lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
    document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });
  }

  // FAQ 折叠
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const ans = btn.nextElementSibling;
      const open = ans.hidden;
      ans.hidden = !open;
      btn.lastElementChild.textContent = open ? "−" : "+";
    });
  });

  // 顶部「驾驶室 / 转向系统」悬浮下拉分类面板
  const header = document.querySelector("header.sdee-header");
  if (!header) return;
  const cabLink = header.querySelector('.nav a[href="./cab.html"]');
  const steerLink = header.querySelector('.nav a[href="./steering.html"]');
  if (!cabLink || !steerLink) return;

  const CAB_MODELS = ["NX", "TX", "MAX"];
  const CAB_CATS = [
    { key: "body", name: "驾驶室本体", part: "驾驶室本体带车门", number: "AZ1771100004", parts: "涂漆驾驶室本体、带车门驾驶室本体", img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/cab-front-left.webp" },
    { key: "door", name: "车门与附件", part: "车门总成与四处铰链", number: "AZ1771210011 / 0012", parts: "左右车门、门铰链、门锁与玻璃升降器", img: "./assets/parts/door-hinge.webp" },
    { key: "glass", name: "风窗与雨刮", part: "前挡风玻璃与雨刮", number: "WG1671740012", parts: "前挡风玻璃、雨刮臂总成、雨刮电机", img: "./assets/parts/windshield-glass.webp" },
    { key: "mirror", name: "后视镜", part: "外后视镜与下视镜", number: "WG1642770001", parts: "左右主镜、广角镜、补盲镜与支架", img: "./assets/parts/mirror-assembly.webp" },
    { key: "exterior", name: "车身外饰", part: "前面罩与保险杠套件", number: "WG1664112061", parts: "前面罩、保险杠、轮眉挡泥板与踏板", img: "./assets/parts/front-grille.webp" },
    { key: "dash", name: "仪表台与空调", part: "仪表台与暖风空调", number: "WG1671820032", parts: "仪表台骨架、组合开关、暖风鼓风机与冷凝器", img: "./assets/parts/ac-blower.jpg" },
    { key: "seat", name: "座椅与内饰", part: "气囊座椅与卧铺内饰", number: "712-62307-6220", parts: "气囊座椅、卧铺总成、顶棚内饰与地板垫", img: "./assets/parts/air-seat-clean.webp" },
    { key: "susp", name: "悬置与举升", part: "前后悬置与液压举升", number: "WG9719820001", parts: "前后悬置气囊、驾驶室液压举升泵与油缸", img: "./assets/parts/cab-tilt-pump.jpg" }
  ];
  const STEER_CATS = [
    { key: "ctrl", name: "转向操纵", part: "转向机总成", number: "WG9725478228", parts: "转向机总成、转向盘、转向管柱总成", img: "./assets/parts/steering-gear.webp" },
    { key: "assist", name: "转向助力", part: "转向助力油泵", number: "WG9725471016", parts: "转向助力油泵、高压油管与油罐", img: "./assets/parts/steering-pump.webp" },
    { key: "rod", name: "转向杆系", part: "转向直拉杆与球头", number: "AZ9719430010", parts: "转向垂臂、直拉杆、横拉杆与球头组件", img: "./assets/parts/steering-drag-link.webp" }
  ];

  const fly = document.createElement("section");
  fly.className = "obb-flyout";
  fly.id = "obbFlyout";
  header.appendChild(fly);

  let activeType = "", activeModel = "NX", activeIdx = 0, closeTimer = 0;

  function itemUrl(idx) {
    if (activeType === "steer") {
      const steerPages = ["./product-steering-gear.html", "./product-steering-pump.html", "./product-steering-rod.html"];
      return steerPages[idx] || "./product-steering.html";
    }
    if (activeModel === "NX") {
      const nxPages = [
        "./product-nx-cab.html", "./product-nx-door.html", "./product-nx-glass.html", "./product-nx-mirror.html",
        "./product-nx-exterior.html", "./product-nx-dash.html", "./product-nx-seat.html", "./product-nx-susp.html"
      ];
      return nxPages[idx] || "./product-nx-cab.html";
    }
    return `./cab.html?series=${activeModel.toLowerCase()}&cat=${CAB_CATS[idx].key}`;
  }
  function renderDetail() {
    const list = activeType === "cab" ? CAB_CATS : STEER_CATS;
    const item = list[activeIdx] || list[0];
    const d = fly.querySelector(".obb-fly-detail");
    const h = fly.querySelector(".obb-fly-hint");
    if (d) d.innerHTML = `<img src="${item.img}" alt="${item.part}" /><div><small>${activeType === "steer" ? "NX / WD615" : activeModel + " 驾驶室"}</small><h4>${item.part}</h4><span class="mono" style="font-size:12px;color:var(--muted)">${item.number}</span></div>`;
    if (h) h.textContent = item.parts;
  }
  function renderMenu() {
    const isCab = activeType === "cab";
    const list = isCab ? CAB_CATS : STEER_CATS;
    fly.innerHTML = `<div class="container"><div class="obb-fly-top"><span>${isCab ? "驾驶室目录" : "转向系统目录"}</span><button type="button" class="obb-fly-close">收起 ×</button></div><div class="obb-fly-grid"><div class="obb-fly-left"><h3>${isCab ? "选择车系" : "转向系统"}</h3>${isCab ? `<div class="obb-model-tabs">${CAB_MODELS.map(m => `<a href="./cab.html?series=${m.toLowerCase()}" data-m="${m}" aria-pressed="${m === activeModel}">${m} <span>→</span></a>`).join("")}</div>` : `<p style="font-size:13px;color:var(--muted)">NX / WD615 底盘转向装置</p>`}</div><div><div style="font-size:16px;font-weight:800;margin-bottom:10px">${isCab ? activeModel + " 驾驶室 · 八大分类" : "转向总成 · 三个分组"}</div><div class="obb-cat-list">${list.map((g, i) => `<a href="${itemUrl(i)}" data-i="${i}" aria-pressed="${i === activeIdx}">${g.name}<span>›</span></a>`).join("")}</div><p class="obb-fly-hint"></p></div><div class="obb-fly-detail"></div></div></div>`;
    renderDetail();
    fly.querySelector(".obb-fly-close").onclick = () => header.classList.remove("menu-open");
  }
  function openMenu(t) {
    clearTimeout(closeTimer);
    if (activeType !== t) { activeType = t; activeIdx = 0; renderMenu(); }
    header.classList.add("menu-open");
  }
  cabLink.addEventListener("pointerenter", () => openMenu("cab"));
  steerLink.addEventListener("pointerenter", () => openMenu("steer"));
  header.addEventListener("pointerleave", () => { closeTimer = setTimeout(() => header.classList.remove("menu-open"), 160); });
  header.addEventListener("pointerenter", () => clearTimeout(closeTimer));
  fly.addEventListener("pointerover", e => {
    const mBtn = e.target.closest("[data-m]");
    if (mBtn && mBtn.dataset.m !== activeModel) { activeModel = mBtn.dataset.m; activeIdx = 0; renderMenu(); return; }
    const cBtn = e.target.closest("[data-i]");
    if (cBtn && Number(cBtn.dataset.i) !== activeIdx) {
      activeIdx = Number(cBtn.dataset.i);
      fly.querySelectorAll("[data-i]").forEach((el, k) => el.setAttribute("aria-pressed", String(k === activeIdx)));
      renderDetail();
    }
  });
});

// SDEE 原版无边框右侧悬浮联系栏自动挂载
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("sdeeFloatBar")) return;
  const dock = document.createElement("aside");
  dock.id = "sdeeFloatBar";
  dock.className = "contact-dock";
  dock.setAttribute("aria-label", "快捷联系");
  dock.innerHTML = `
    <ul class="dock-list">
      <li data-channel="whatsapp">
        <a href="./contact.html" aria-label="WhatsApp 沟通">
          <span class="dock-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          </span>
          <span class="dock-detail"><strong>WhatsApp</strong><span>+86 156 6267 8890</span></span>
        </a>
      </li>
      <li data-channel="mail">
        <a href="mailto:sales@obbparts.com" aria-label="邮箱联系">
          <span class="dock-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
          </span>
          <span class="dock-detail"><strong>Email</strong><span>sales@obbparts.com</span></span>
        </a>
      </li>
      <li data-channel="phone">
        <a href="tel:+8615662678890" aria-label="电话联系">
          <span class="dock-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </span>
          <span class="dock-detail"><strong>Phone</strong><span>+86 156 6267 8890</span></span>
        </a>
      </li>
    </ul>
    <button class="dock-top" id="fbTopBtn" type="button" aria-label="返回顶部" hidden>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m18 15-6-6-6 6"/></svg>
    </button>
  `;
  document.body.appendChild(dock);
  const topBtn = document.getElementById("fbTopBtn");
  window.addEventListener("scroll", () => {
    topBtn.hidden = window.scrollY < 280;
  }, { passive: true });
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
