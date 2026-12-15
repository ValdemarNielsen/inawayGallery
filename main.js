"use strict";

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const works = $("#works");
const dialog = $("dialog");
const featured = gallery.paintings.find(p => p.id === gallery.featured) || gallery.paintings[0];
const instagram = "https://www.instagram.com/" + gallery.instagram + "/";
let filter = "all";
let selection = [];
let index = 0;
let lang;
let words;

function description(painting) {
  return (lang === "da" ? painting.altDa : painting.altEn) || painting[lang];
}

function details(painting) {
  return [
    painting.medium?.[lang] || words.medium,
    words[painting.status]
  ].filter(Boolean).join(" · ");
}

// Place each photo in the shortest column. Keep reading and keyboard order intact.
function layout() {
  const style = getComputedStyle(works);
  const columns = Number(style.getPropertyValue("--columns"));
  const gap = Math.max(34, parseFloat(style.columnGap) * 1.3);
  const heights = Array(columns).fill(0);
  const cards = [...works.children];
  const sizes = cards.map(card => Math.ceil(card.getBoundingClientRect().height));
  cards.forEach((card, i) => {
    const column = heights.indexOf(Math.min(...heights));
    card.style.gridColumn = column + 1;
    card.style.gridRow = (heights[column] + 1) + " / span " + Math.max(1, sizes[i]);
    heights[column] += Math.ceil(sizes[i] + gap);
  });
}
const observer = new ResizeObserver(layout);

function renderGallery() {
  observer.disconnect();
  works.replaceChildren();
  selection = gallery.paintings.filter(p => filter === "all" || p.category === filter);
  for (const button of all("[data-filter]")) {
    button.setAttribute("aria-pressed", button.dataset.filter === filter);
  }
  $("#count").textContent = selection.length + " " + words.result;
  selection.forEach((painting, i) => {
    const card = document.createElement("button");
    card.className = "card";
    card.innerHTML = '<span class="photo"><img alt=""></span>' +
      '<span class="caption"><span class="name"></span><span class="meta"></span></span>';
    const img = card.querySelector("img");
    img.alt = description(painting);
    if (painting.pixels) [img.width, img.height] = painting.pixels;
    if (i >= 6 && painting.pixels) img.loading = "lazy";
    img.src = painting.image;
    card.querySelector(".name").textContent = painting[lang];
    card.querySelector(".meta").textContent = details(painting);
    card.addEventListener("click", () => openPainting(i));
    works.append(card);
    observer.observe(card);
  });
  layout();
}

function setLanguage(code) {
  lang = code === "en" ? "en" : "da";
  words = translations[lang];
  document.documentElement.lang = lang;
  document.title = "Inaway_Gallery | " + words.title + " " + words.emphasis;
  $("meta[name=description]").content = words.intro;
  for (const node of all("[data-text]")) node.textContent = words[node.dataset.text];
  for (const node of all("[data-label]")) node.setAttribute("aria-label", words[node.dataset.label]);
  for (const button of all("[data-lang]")) button.setAttribute("aria-pressed", button.dataset.lang === lang);
  $("#featured").alt = description(featured);
  $(".frame").setAttribute("aria-label", words.open + " · " + featured[lang]);
  renderGallery();
}

function openPainting(i) {
  index = (i + selection.length) % selection.length;
  const painting = selection[index];
  $("#art").src = painting.image;
  $("#art").alt = description(painting);
  $("#painting-title").textContent = painting[lang];
  $("#position").textContent = (index + 1) + " / " + selection.length;
  $("#facts").textContent = details(painting);
  const size = painting.size?.trim().replace(/\s*cm$/i, "").replace(/\s*[x×]\s*/i, " × ");
  $("#dimensions").hidden = !size;
  $("#size").textContent = size ? size + " cm" : "";
  $("#inquiry").hidden = painting.status === "sold";
  $("#question").textContent = painting.status === "available" ? words.askAvailable : words.ask;
  $("#copy").textContent = words.copy;
  $("#message").hidden = true;
  const name = lang === "en" && painting.en !== painting.da ? painting.en + " (" + painting.da + ")" : painting.da;
  $("#message").value = words.message.replace("{title}", name);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

$("#copy").addEventListener("click", async () => {
  const message = $("#message");
  const original = message.value;
  try {
    await navigator.clipboard.writeText(original);
    if (original === message.value) $("#copy").textContent = words.copied;
  } catch {
    message.hidden = false;
    message.select();
    $("#copy").textContent = words.manual;
  }
});

$("#close").onclick = () => dialog.close();
$("#previous").onclick = () => openPainting(index - 1);
$("#next").onclick = () => openPainting(index + 1);
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("keydown", event => {
  if (event.target === $("#message")) return;
  if (event.key === "ArrowLeft") openPainting(index - 1);
  if (event.key === "ArrowRight") openPainting(index + 1);
});

function setMenu(open) {
  $("nav").classList.toggle("open", open);
  $(".menu").setAttribute("aria-expanded", open);
}
$(".menu").onclick = () => setMenu(!$("nav").classList.contains("open"));
document.addEventListener("click", event => {
  if (!event.target.closest(".menu")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") setMenu(false);
});
for (const button of all("[data-filter]")) {
  button.onclick = () => {
    filter = button.dataset.filter;
    renderGallery();
  };
}
for (const button of all("[data-lang]")) {
  button.onclick = () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("inawayLanguage", lang); } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    if (location.protocol !== "file:") history.replaceState(null, "", url);
  };
}
for (const link of all("[data-instagram]")) link.href = instagram;
$("#username").textContent = "@" + gallery.instagram;
if (featured.pixels) $("#featured").style.aspectRatio = "auto " + featured.pixels.join(" / ");
$("#featured").src = featured.image;
$(".frame").onclick = () => {
  if (!selection.includes(featured)) {
    filter = "all";
    renderGallery();
  }
  openPainting(selection.indexOf(featured));
};

let initial = new URLSearchParams(location.search).get("lang");
try { initial ||= localStorage.getItem("inawayLanguage"); } catch {}
setLanguage(initial);
window.addEventListener("resize", layout);
