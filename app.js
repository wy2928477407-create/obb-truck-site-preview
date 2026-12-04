const PARTS = [
  {
    seq: "01",
    code: "AZ1771210012",
    name: "右车门总成（右置）",
    qty: 1,
    category: "door-body",
    photoType: "单件实物",
    note: "右置驾驶室右车门单件实物",
    img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/right-door.webp",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/az1771210012.html"
  },
  {
    seq: "02",
    code: "AZ1771210011",
    name: "左车门总成（右置）",
    qty: 1,
    category: "door-body",
    photoType: "单件实物",
    note: "右置驾驶室左车门单件实物",
    img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/left-door.webp",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/az1771210011.html"
  },
  {
    seq: "03",
    code: "WG1671210057",
    name: "左门上部铰链前总成",
    qty: 1,
    category: "hinge",
    photoType: "铰链组照",
    note: "售后常用件 · 组照共用，按料号区分侧别",
    img: "./assets/parts-hinge-bolts.jpg",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/wg1671210057.html"
  },
  {
    seq: "04",
    code: "WG1671210058",
    name: "右门上部铰链前总成",
    qty: 1,
    category: "hinge",
    photoType: "铰链组照",
    note: "售后常用件 · 组照共用，按料号区分侧别",
    img: "./assets/parts-hinge-bolts.jpg",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/wg1671210058.html"
  },
  {
    seq: "05",
    code: "WG1671210059",
    name: "左门下部铰链前总成",
    qty: 1,
    category: "hinge",
    photoType: "铰链组照",
    note: "售后常用件 · 组照共用，按料号区分侧别",
    img: "./assets/parts-hinge-bolts.jpg",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/wg1671210059.html"
  },
  {
    seq: "06",
    code: "WG1671210060",
    name: "右门下部铰链前总成",
    qty: 1,
    category: "hinge",
    photoType: "铰链组照",
    note: "售后常用件 · 组照共用，按料号区分侧别",
    img: "./assets/parts-hinge-bolts.jpg",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/wg1671210060.html"
  },
  {
    seq: "07",
    code: "ZQ1840820",
    name: "六角法兰面螺栓M8",
    qty: 14,
    category: "fastener",
    photoType: "单件实物",
    note: "含单件实物图 · 与 ZQ1840825 按完整料号区分",
    img: "./assets/parts-hinge-bolts.jpg",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/zq1840820.html"
  },
  {
    seq: "08",
    code: "ZQ1840825",
    name: "六角法兰面螺栓M8",
    qty: 16,
    category: "fastener",
    photoType: "总成实拍",
    note: "暂缺单件特写，展示所属总成车门内侧实拍",
    img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/door-interior.webp",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/zq1840825.html"
  },
  {
    seq: "09",
    code: "WG1671210139",
    name: "车门补强胶片",
    qty: 2,
    category: "fastener",
    photoType: "总成实拍",
    note: "暂缺单件特写，展示所属总成车门内侧实拍",
    img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/door-interior.webp",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/wg1671210139.html"
  },
  {
    seq: "10",
    code: "AZ1771180004",
    name: "白车身零件总成（右置）",
    qty: 1,
    category: "door-body",
    photoType: "总成实拍",
    note: "白色 NX 驾驶室白车身后侧装车实拍",
    img: "https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/cab-rear.webp",
    url: "https://truck-atlas-review-7c4m.vercel.app/single-parts/az1771180004.html"
  }
];

const stageImg = document.getElementById("stageImg");
const thumbBoxes = Array.from(document.querySelectorAll(".thumb-box"));
const wbTabs = Array.from(document.querySelectorAll(".wb-tab"));
const tabPanes = Array.from(document.querySelectorAll(".tab-pane"));
const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
const partSearch = document.getElementById("partSearch");
const partCountText = document.getElementById("partCountText");
const bomBody = document.getElementById("bomBody");
const emptyBox = document.getElementById("emptyBox");
const galleryGrid = document.getElementById("galleryGrid");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxSub = document.getElementById("lightboxSub");

let activeCategory = "all";

thumbBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    thumbBoxes.forEach((b) => b.classList.remove("is-active"));
    box.classList.add("is-active");
    stageImg.src = box.dataset.src;
    stageImg.alt = box.dataset.alt;
  });
});

function switchTab(tabId) {
  wbTabs.forEach((t) => {
    const active = t.dataset.tab === tabId;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });
  tabPanes.forEach((p) => {
    const active = p.id === tabId;
    p.classList.toggle("is-active", active);
    p.hidden = !active;
  });
}

wbTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchTab(tab.dataset.tab));
});

document.querySelectorAll("[data-jump-tab]").forEach((el) => {
  el.addEventListener("click", () => {
    switchTab(el.dataset.jumpTab);
  });
});

function openLightbox(src, title, sub = "") {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  lightboxSub.textContent = sub;
  lightbox.hidden = false;
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

document.getElementById("openStageZoom").addEventListener("click", () => {
  openLightbox(stageImg.src, stageImg.alt, "AZ1771100004 · 驾驶室本体带车门");
});

document.querySelectorAll("[data-zoom-src]").forEach((el) => {
  el.addEventListener("click", () => {
    openLightbox(el.dataset.zoomSrc, el.dataset.zoomTitle, "仓储与发运场景样图");
  });
});

document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

function renderBom() {
  const q = partSearch.value.trim().toLowerCase();
  const list = PARTS.filter((item) => {
    const matchCat = activeCategory === "all" || item.category === activeCategory;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  partCountText.textContent = `显示 ${list.length} / ${PARTS.length} 项`;
  emptyBox.hidden = list.length > 0;

  bomBody.innerHTML = list
    .map(
      (item) => `
      <tr>
        <td class="col-seq mono">${item.seq}</td>
        <td><a class="row-name" href="${item.url}">${item.name}</a></td>
        <td><button class="row-copy mono" type="button" data-copy="${item.code}" title="点击复制料号">${item.code}</button></td>
        <td class="col-qty mono">${item.qty}</td>
        <td>${item.photoType}</td>
        <td>${item.note}</td>
        <td class="col-op">
          <div class="row-ops">
            <button type="button" data-zoom-code="${item.code}">看图</button>
            <a href="${item.url}">单品页</a>
          </div>
        </td>
      </tr>`
    )
    .join("");

  bomBody.querySelectorAll("[data-zoom-code]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = PARTS.find((p) => p.code === btn.dataset.zoomCode);
      if (found) openLightbox(found.img, found.name, `${found.code} · 每套 ${found.qty} 件`);
    });
  });
}

function renderGallery() {
  const items = [PARTS[0], PARTS[1], PARTS[2], PARTS[6], PARTS[9], PARTS[7]];
  galleryGrid.innerHTML = items
    .map(
      (item) => `
      <article class="g-card">
        <div class="g-img" data-g-zoom="${item.code}">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="g-body">
          <div>
            <strong>${item.name}</strong>
            <span><em class="mono" style="font-style:normal">${item.code}</em> · ${item.photoType}</span>
          </div>
          <a href="${item.url}">单品页</a>
        </div>
      </article>`
    )
    .join("");

  galleryGrid.querySelectorAll("[data-g-zoom]").forEach((el) => {
    el.addEventListener("click", () => {
      const found = PARTS.find((p) => p.code === el.dataset.gZoom);
      if (found) openLightbox(found.img, found.name, `${found.code} · ${found.photoType}`);
    });
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeCategory = btn.dataset.cat;
    renderBom();
  });
});

partSearch.addEventListener("input", renderBom);

document.addEventListener("click", (e) => {
  const copyBtn = e.target.closest("[data-copy]");
  if (!copyBtn) return;
  const text = copyBtn.dataset.copy;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const prev = copyBtn.textContent;
  copyBtn.textContent = "已复制";
  setTimeout(() => {
    copyBtn.textContent = prev;
  }, 1000);
});

renderBom();
renderGallery();
