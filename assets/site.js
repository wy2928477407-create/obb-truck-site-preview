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
