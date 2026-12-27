const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const language = document.querySelector(".language");
const nav = document.getElementById("navigation");
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));

if (chinese) {
  document.documentElement.lang = "zh-CN";
  document.title = "Zhang Li · 华中科技大学";
  for (const node of document.querySelectorAll("[data-zh]")) {
    node.textContent = node.dataset.zh;
  }
  for (const time of document.querySelectorAll(".news-list time")) {
    const [year, month, day] = time.dateTime.split("-").map(Number);
    time.textContent = year + "年" + month + "月" + (day ? day + "日" : "");
  }
  language.textContent = "English";
  language.lang = language.hreflang = "en";
  nav.setAttribute("aria-label", "主导航");
  for (const button of document.querySelectorAll(".dismiss")) button.setAttribute("aria-label", "关闭");
  for (const image of document.querySelectorAll("[data-alt-zh]")) image.alt = image.dataset.altZh;
}
language.hidden = false;

// Keep the language link on the same part of the page, even after manual scrolling.
let current;
function trackSection() {
  const header = document.querySelector("header").offsetHeight;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= header + 50) index = i;
  });
  if (atEnd) {
    // On tall screens, the last few anchors can share a scroll position.
    const target = links.findIndex(link => link.hash === location.hash);
    index = target >= 0 && sections[target].getBoundingClientRect().top >= header - 2
      ? target : sections.length - 1;
  }
  if (current === index) return;
  current = index;
  for (const link of links) link.removeAttribute("aria-current");
  links[index].setAttribute("aria-current", "location");
  language.href = (chinese ? location.pathname : "?lang=zh") + (index ? links[index].hash : "");
}

window.addEventListener("scroll", trackSection, { passive: true });
window.addEventListener("hashchange", trackSection);
window.addEventListener("resize", trackSection);
document.querySelector(".archive").addEventListener("toggle", trackSection);
trackSection();

// Citation links remain direct .bib downloads when scripts or dialogs are unavailable.
const dialog = document.getElementById("citation");
const code = dialog.querySelector("code");
const copy = dialog.querySelector(".copy");
const download = dialog.querySelector("a");
const copyLabel = copy.textContent;
if (dialog.showModal && location.protocol.startsWith("http")) {
  for (const link of document.querySelectorAll(".cite")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", async event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      copy.disabled = true;
      copy.textContent = copyLabel;
      code.textContent = chinese ? "正在读取引用…" : "Loading citation…";
      download.href = link.href;
      dialog.showModal();
      try {
        const response = await fetch(link.href);
        if (!response.ok) throw new Error("Citation unavailable");
        const citation = await response.text();
        if (download.href !== link.href) return;
        code.textContent = citation.trim();
        copy.disabled = false;
      } catch {
        if (download.href === link.href) {
          code.textContent = chinese ? "无法预览，请尝试下载引用文件。" : "Preview unavailable. Try downloading the citation.";
        }
      }
    });
  }
}

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = chinese ? "已复制" : "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = chinese ? "已选中，请手动复制" : "Selected for manual copy";
  }
});

// Leave the full-size image link usable without JavaScript, including on file://.
const viewer = document.getElementById("figure-viewer");
const figureContent = viewer.querySelector(".figure-content");
const zoom = viewer.querySelector(".figure-zoom");
if (viewer.showModal) {
  for (const link of document.querySelectorAll(".paper-figure")) {
    const { paper, figure } = link.dataset;
    const title = paper + (chinese ? " · 图 " : " · Figure ") + figure;
    link.setAttribute("aria-haspopup", "dialog");
    link.title = chinese ? "放大查看" + title : "Enlarge " + title;
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewer.querySelector("h2").textContent = title;
      viewer.querySelector("a").href = link.href;
      // Keep the preview visible until the lossless figure has loaded.
      const preview = link.querySelector("img").cloneNode();
      preview.loading = "eager";
      zoom.setAttribute("aria-pressed", "false");
      zoom.setAttribute("aria-label", (chinese ? "放大图片，" : "Zoom, ") + preview.alt);
      zoom.replaceChildren(preview);
      viewer.showModal();
      const full = new Image();
      full.alt = preview.alt;
      full.onload = () => preview.replaceWith(full);
      full.src = link.href;
    });
  }
  // Zoom around the selected point and allow native scrolling in both directions.
  zoom.addEventListener("click", event => {
    const enlarge = zoom.getAttribute("aria-pressed") === "false";
    const rect = zoom.querySelector("img").getBoundingClientRect();
    const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
    zoom.setAttribute("aria-pressed", String(enlarge));
    if (enlarge) {
      figureContent.scrollLeft = zoom.offsetWidth * x - figureContent.clientWidth / 2;
      figureContent.scrollTop = zoom.offsetHeight * y - figureContent.clientHeight / 2;
    }
  });
  viewer.addEventListener("close", () => zoom.replaceChildren());
}

for (const modal of document.querySelectorAll("dialog")) {
  modal.addEventListener("click", event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}
