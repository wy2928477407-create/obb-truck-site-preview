// 整站公共交互：双栏工作台模板、主图切换、灯箱、复制料号、FAQ 折叠
window.initProductWorkbench = function (config) {
  const parts = config.parts || [];
  let activeCat = "all";
  let searchTerm = "";
  let visibleList = [...parts];
  let activeCode = parts[0] ? parts[0].code : "";

  function copyText(text, btn, defaultLabel) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (!btn) return;
    btn.classList.add("is-copied");
    btn.textContent = "已复制";
    setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.textContent = defaultLabel;
    }, 1500);
  }

  function openLightbox(src, title) {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    document.getElementById("lbImg").src = src;
    document.getElementById("lbTitle").textContent = title || "实物高清大图";
    lb.hidden = false;
  }

  function selectPart(code) {
    const p = parts.find(x => x.code === code);
    if (!p) return;
    activeCode = p.code;
    document.getElementById("iImg").src = p.img;
    document.getElementById("iImg").alt = p.name;
    document.getElementById("iTag").textContent = p.tag;
    document.getElementById("iSeqTop").textContent = `ITEM ${p.seq} / ${String(parts.length).padStart(2, "0")}`;
    document.getElementById("iSeq").textContent = `ITEM ${p.seq} · ${config.listCode || "OEM"}`;
    document.getElementById("iName").textContent = p.name;
    document.getElementById("iNote").textContent = p.note;
    document.getElementById("iCode").textContent = p.code;
    document.getElementById("iQty").textContent = p.qty;
    document.getElementById("iPos").textContent = p.pos;
    document.getElementById("iSpecBadge").textContent = p.specType || "总成组件";
    const urlBtn = document.getElementById("iUrl");
    if (urlBtn) {
      if (p.url) {
        urlBtn.href = p.url;
        urlBtn.style.display = "inline-flex";
      } else {
        urlBtn.style.display = "none";
      }
    }

    const chipsEl = document.getElementById("relChips");
    if (chipsEl) {
      const chipsHtml = (p.related || []).map(rc => {
        const rp = parts.find(x => x.code === rc);
        if (!rp) return "";
        return `<button class="rel-chip" type="button" data-jump="${rp.code}"><strong>${rp.seq}. ${rp.name}</strong><span class="mono">${rp.code} · ${rp.qty}</span></button>`;
      }).join("");
      chipsEl.innerHTML = chipsHtml;
      chipsEl.querySelectorAll(".rel-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          const targetCode = chip.dataset.jump;
          if (!visibleList.some(x => x.code === targetCode)) {
            activeCat = "all";
            searchTerm = "";
            const sInput = document.getElementById("wbSearch");
            if (sInput) sInput.value = "";
            document.querySelectorAll(".sys-pill").forEach(x => x.classList.toggle("is-active", x.dataset.cat === "all"));
            renderWorkbench("all", targetCode);
          } else {
            selectPart(targetCode);
          }
        });
      });
    }

    const qcEl = document.getElementById("iQcList");
    if (qcEl) {
      qcEl.innerHTML = (p.qc || []).map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("");
    }

    document.querySelectorAll(".wb-item").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.code === activeCode);
    });
  }

  function renderWorkbench(cat = activeCat, preferredCode = null) {
    activeCat = cat;
    const q = searchTerm.trim().toLowerCase();
    visibleList = parts.filter(p => {
      const matchCat = cat === "all" || p.cat === cat;
      const matchQ = !q || p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.pos.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    const countEl = document.getElementById("wbCount");
    if (countEl) countEl.textContent = `当前显示 ${visibleList.length} 项`;
    const listEl = document.getElementById("wbList");
    if (!listEl) return;

    if (visibleList.length === 0) {
      listEl.innerHTML = `<div class="wb-empty">未匹配到对应组件，请清空搜索词或切换分类。</div>`;
      return;
    }
    if (preferredCode && visibleList.some(p => p.code === preferredCode)) {
      activeCode = preferredCode;
    } else if (!visibleList.some(p => p.code === activeCode)) {
      activeCode = visibleList[0].code;
    }

    listEl.innerHTML = visibleList.map(p => `
      <button class="wb-item ${p.code === activeCode ? "is-active" : ""}" type="button" data-code="${p.code}">
        <div class="wb-item-thumb"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
        <div>
          <div class="wb-item-title">${p.seq}. ${p.name}</div>
          <span class="wb-item-code mono">${p.code}</span>
        </div>
        <span class="wb-item-qty mono">${p.qty}</span>
      </button>
    `).join("");

    listEl.querySelectorAll(".wb-item").forEach(btn => {
      btn.addEventListener("click", () => selectPart(btn.dataset.code));
    });
    selectPart(activeCode);
  }

  function stepPart(delta) {
    if (visibleList.length === 0) return;
    const idx = visibleList.findIndex(p => p.code === activeCode);
    const nextIdx = (idx + delta + visibleList.length) % visibleList.length;
    selectPart(visibleList[nextIdx].code);
  }

  document.querySelectorAll(".sys-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sys-pill").forEach(x => x.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderWorkbench(btn.dataset.cat);
    });
  });

  const searchInput = document.getElementById("wbSearch");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchTerm = e.target.value;
      renderWorkbench(activeCat);
    });
  }

  const prevBtn = document.getElementById("prevPartBtn");
  const nextBtn = document.getElementById("nextPartBtn");
  if (prevBtn) prevBtn.addEventListener("click", () => stepPart(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepPart(1));

  const copyActiveBtn = document.getElementById("copyActiveBtn");
  if (copyActiveBtn) {
    copyActiveBtn.addEventListener("click", e => copyText(activeCode, e.currentTarget, "复制 OEM 料号"));
  }

  document.querySelectorAll(".mini-copy").forEach(btn => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn, "复制"));
  });

  const fillLeadBtn = document.getElementById("fillLeadBtn");
  if (fillLeadBtn) {
    fillLeadBtn.addEventListener("click", () => {
      const p = parts.find(x => x.code === activeCode);
      if (p) {
        const codeInput = document.getElementById("leadCodeInput");
        const noteInput = document.getElementById("leadNoteInput");
        if (codeInput) codeInput.value = `${p.code} (${p.name})`;
        if (noteInput) noteInput.value = `需要核对总成 ${config.assemblyCode} 下的组件 ${p.name}（${p.code}，每套 ${p.qty}），请确认供货周期与包装方式。`;
      }
      const cf = document.getElementById("contact-form");
      if (cf) cf.scrollIntoView({ behavior: "smooth" });
    });
  }

  const heroZoom = document.getElementById("heroZoomBtn");
  if (heroZoom) {
    heroZoom.addEventListener("click", () => openLightbox(document.getElementById("mainImg").src, config.assemblyTitle || "总成实拍"));
  }
  const inspZoom = document.getElementById("inspZoomBtn");
  if (inspZoom) {
    inspZoom.addEventListener("click", () => {
      const p = parts.find(x => x.code === activeCode);
      openLightbox(document.getElementById("iImg").src, p ? `${p.seq}. ${p.name}（${p.code}）` : "组件实物图");
    });
  }

  const lbClose = document.getElementById("lbClose");
  const lb = document.getElementById("lightbox");
  if (lbClose && lb) {
    lbClose.addEventListener("click", () => { lb.hidden = true; });
    lb.addEventListener("click", e => { if (e.target.id === "lightbox") lb.hidden = true; });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && lb) lb.hidden = true;
    if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    if (e.key === "ArrowDown") { e.preventDefault(); stepPart(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); stepPart(-1); }
  });

  document.querySelectorAll(".thumb-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".thumb-btn").forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active");
      document.getElementById("mainImg").src = b.dataset.src;
    });
  });

  renderWorkbench("all");
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const ans = btn.nextElementSibling;
      const open = ans.hidden;
      ans.hidden = !open;
      if (item) item.classList.toggle("is-open", open);
      btn.lastElementChild.textContent = open ? "−" : "+";
    });
  });
});

// 全站内页统一的顶部「驾驶室 / 转向系统」悬浮下拉分类面板
(function initGlobalNavFlyout() {
  const CAB_MODELS = ["NX", "TX", "MAX"];
  const CAB_CATS = [
    { key: "body", name: "驾驶室本体", part: "驾驶室本体带车门", number: "AZ1771100004", parts: "涂漆驾驶室本体、带车门驾驶室本体", img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/cab-front-left.webp" },
    { key: "door", name: "车门与附件", part: "车门总成与四处铰链", number: "AZ1771210011 / 0012", parts: "左右车门、门铰链、门锁与玻璃升降器", img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/right-door.webp" },
    { key: "glass", name: "风窗与雨刮", part: "前挡风玻璃与雨刮", number: "风窗与雨刮系统", parts: "前挡风玻璃、雨刮臂总成、喷水电机", img: "https://truck-atlas-review-7c4m.vercel.app/images/mirror-photo.webp" },
    { key: "mirror", name: "后视镜", part: "外后视镜与下视镜", number: "后视镜总成", parts: "左右主镜、广角镜、补盲镜与支架", img: "./assets/real-mirror.jpg" },
    { key: "exterior", name: "车身外饰", part: "前面罩与保险杠套件", number: "车身外饰件组", parts: "前面罩、保险杠、轮眉挡泥板与踏板", img: "./assets/real-exterior.jpg" },
    { key: "dash", name: "仪表台与空调", part: "仪表台与暖风空调", number: "仪表台总成", parts: "仪表台骨架、组合开关、暖风箱与冷凝器", img: "https://truck-atlas-review-7c4m.vercel.app/images/dash-photo.webp" },
    { key: "seat", name: "座椅与内饰", part: "气囊座椅与卧铺内饰", number: "座椅与内饰组", parts: "气囊座椅、卧铺总成、顶棚内饰与地板垫", img: "https://truck-atlas-review-7c4m.vercel.app/images/cab-interior-photo.webp" },
    { key: "susp", name: "悬置与举升", part: "前后悬置与液压举升", number: "悬置举升总成", parts: "前后悬置气囊、驾驶室液压举升泵与油缸", img: "https://truck-atlas-review-7c4m.vercel.app/images/cab-tilt-photo.webp" }
  ];
  const STEER_CATS = [
    { key: "ctrl", name: "转向操纵", part: "转向操纵装置总成", number: "AC95254701012", parts: "转向盘、转向管柱总成", img: "https://truck-atlas-review-7c4m.vercel.app/images/dash-photo.webp" },
    { key: "assist", name: "转向助力", part: "转向助力油泵与转向机", number: "WG9725471016", parts: "转向机、转向助力油泵、高压油管与油罐", img: "https://truck-atlas-review-7c4m.vercel.app/banner-assets/pump.webp" },
    { key: "rod", name: "转向杆系", part: "转向直拉杆与球头", number: "转向杆系总成", parts: "转向垂臂、直拉杆、横拉杆与球头组件", img: "./assets/parts-hinge-bolts.jpg" }
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header.header");
    if (!header || document.getElementById("flyout")) return;
    const cabLink = header.querySelector('.nav a[href="./cab.html"]');
    const steerLink = header.querySelector('.nav a[href="./steering.html"]');
    if (!cabLink || !steerLink) return;

    const fly = document.createElement("section");
    fly.className = "obb-flyout";
    fly.id = "obbFlyout";
    fly.setAttribute("aria-label", "产品目录");
    header.appendChild(fly);

    let activeType = "";
    let activeModel = "NX";
    let activeIdx = 0;
    let closeTimer = 0;

    function itemUrl(idx) {
      if (activeType === "steer") return "./product-steering.html";
      if (activeModel === "NX" && idx === 0) return "./product-nx-cab.html";
      return `./cab.html?series=${activeModel.toLowerCase()}&cat=${CAB_CATS[idx].key}`;
    }

    function renderDetail() {
      const list = activeType === "cab" ? CAB_CATS : STEER_CATS;
      const item = list[activeIdx] || list[0];
      const d = fly.querySelector(".obb-fly-detail");
      const h = fly.querySelector(".obb-fly-hint");
      if (d) {
        d.innerHTML = `<img src="${item.img}" alt="${item.part}" /><div><small>${activeType === "steer" ? "NX / WD615" : activeModel + " 驾驶室"}</small><h4>${item.part}</h4><span class="mono">${item.number}</span></div>`;
      }
      if (h) h.textContent = item.parts;
    }

    function renderMenu() {
      const isCab = activeType === "cab";
      const list = isCab ? CAB_CATS : STEER_CATS;
      fly.innerHTML = `
        <div class="container">
          <div class="obb-fly-top">
            <span>${isCab ? "驾驶室目录" : "转向系统目录"}</span>
            <button type="button" class="obb-fly-close">收起 ×</button>
          </div>
          <div class="obb-fly-grid">
            <div class="obb-fly-left">
              <div class="obb-fly-over">${isCab ? "CAB SERIES" : "STEERING"}</div>
              <h3>${isCab ? "选择车系" : "转向系统"}</h3>
              ${isCab
                ? `<div class="obb-model-tabs">${CAB_MODELS.map(m => `<a href="./cab.html?series=${m.toLowerCase()}" data-m="${m}" aria-pressed="${m === activeModel}">${m} <span>→</span></a>`).join("")}</div>`
                : `<p style="font-size:13px;color:var(--muted);line-height:1.8">NX / WD615<br>底盘转向装置</p>`}
            </div>
            <div>
              <div class="obb-group-head"><b>${isCab ? activeModel + " 驾驶室" : "转向总成"}</b><small>${isCab ? "八大分类" : "三个分组"}</small></div>
              <div class="obb-cat-list">${list.map((g, i) => `<a href="${itemUrl(i)}" data-i="${i}" aria-pressed="${i === activeIdx}">${g.name}<span>›</span></a>`).join("")}</div>
              <p class="obb-fly-hint"></p>
            </div>
            <div class="obb-fly-detail"></div>
          </div>
        </div>`;
      renderDetail();
      fly.querySelector(".obb-fly-close").onclick = () => closeMenu();
    }

    function openMenu(t) {
      clearTimeout(closeTimer);
      if (activeType !== t) {
        activeType = t;
        activeIdx = 0;
        renderMenu();
      }
      header.classList.add("menu-open");
    }

    function closeMenu() {
      clearTimeout(closeTimer);
      header.classList.remove("menu-open");
    }

    cabLink.addEventListener("pointerenter", () => openMenu("cab"));
    steerLink.addEventListener("pointerenter", () => openMenu("steer"));
    header.addEventListener("pointerleave", () => {
      closeTimer = setTimeout(closeMenu, 160);
    });
    header.addEventListener("pointerenter", () => clearTimeout(closeTimer));

    fly.addEventListener("pointerover", e => {
      const mBtn = e.target.closest("[data-m]");
      if (mBtn && mBtn.dataset.m !== activeModel) {
        activeModel = mBtn.dataset.m;
        activeIdx = 0;
        renderMenu();
        return;
      }
      const cBtn = e.target.closest("[data-i]");
      if (cBtn && Number(cBtn.dataset.i) !== activeIdx) {
        activeIdx = Number(cBtn.dataset.i);
        fly.querySelectorAll("[data-i]").forEach((el, k) => el.setAttribute("aria-pressed", String(k === activeIdx)));
        renderDetail();
      }
    });
  });
})();
