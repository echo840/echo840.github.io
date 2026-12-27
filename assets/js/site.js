const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const language = document.querySelector(".language");
const nav = document.getElementById("navigation");
const menu = document.querySelector(".menu");
const links = [...nav.querySelectorAll("a")];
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
  language.querySelector("span").textContent = "English";
  language.lang = language.hreflang = "en";
  nav.setAttribute("aria-label", "主导航");
  menu.setAttribute("aria-label", "菜单");
  document.querySelector(".dismiss").setAttribute("aria-label", "关闭");
}
language.hidden = menu.hidden = false;
menu.closest(".bar").classList.add("enabled");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}

menu.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  toggleMenu(open);
  if (open) links[0].focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
});
matchMedia("(max-width: 800px)").addEventListener("change", () => toggleMenu(false));

// Keep the language link on the same part of the page, even after manual scrolling.
let current;
function trackSection() {
  const header = document.querySelector(".masthead").offsetHeight;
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
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
