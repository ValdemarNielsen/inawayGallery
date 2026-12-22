"use strict";

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const works = $("#works");
const dialog = $("#painting-viewer");

const customerPhotos = (gallery.customerPhotos || []).map(item =>
  typeof item === "string" ? { image: item } : item
);
let homeIndex = 0;
let featured;
const instagram = "https://www.instagram.com/" + gallery.instagram + "/";
let filter = "all";
let selection = [];
let index = 0;
let lang;
let words;

function description(painting) {
  return (lang === "da" ? painting.altDa : painting.altEn) || painting[lang];
}

function isSold(painting) {
  if (painting.status !== undefined) return painting.status === "sold";
  return customerPhotos.some(p => p.painting === painting.id);
}

function details(painting, inGallery = false) {
  const medium = painting.medium?.[lang] || painting.medium?.da || words.medium;
  const sold = isSold(painting);
  if (inGallery && sold) return medium;
  return [medium, sold ? words.sold : words[painting.status]].filter(Boolean).join(" · ");
}

function labelPreview(button, painting) {
  const label = [words.open, painting[lang]];
  if (isSold(painting)) {
    button.dataset.sold = words.sold;
    label.push(words.sold);
  }
  button.setAttribute("aria-label", label.join(" · "));
}

// Desktop positions never change phone, keyboard or viewer order.
function layout() {
  const style = getComputedStyle(works);
  const columns = Number(style.getPropertyValue("--columns"));
  // The phone layout stacks paintings in normal document order.
  if (columns === 1) return;
  const gap = Math.max(34, parseFloat(style.columnGap) * 1.3);
  const cards = [...works.children];
  const sizes = cards.map(card => Math.max(1, Math.ceil(card.getBoundingClientRect().height)));
  const groups = arrangePaintings(selection, columns, sizes, gap);
  groups.forEach((group, column) => {
    let row = 1;
    for (const i of group) {
      cards[i].style.gridColumn = column + 1;
      cards[i].style.gridRow = row + " / span " + sizes[i];
      row += Math.ceil(sizes[i] + gap);
    }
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
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = '<button class="photo"><img alt=""></button>' +
      '<button class="expand"><svg class="icon"><use href="#expand"/></svg></button>' +
      '<button class="caption"><span class="name"></span><span class="meta"></span></button>';
    const img = card.querySelector("img");
    img.alt = description(painting);
    if (painting.pixels) [img.width, img.height] = painting.pixels;
    if (i >= 6 && painting.pixels) img.loading = "lazy";
    img.src = painting.image;
    card.querySelector(".name").textContent = painting[lang];
    card.querySelector(".meta").textContent = details(painting, true);
    const preview = card.querySelector(".photo");
    labelPreview(preview, painting);
    preview.onclick = card.querySelector(".caption").onclick = () => openPainting(i);
    const expand = card.querySelector(".expand");
    expand.setAttribute("aria-label", words.enlarge + " · " + painting[lang]);
    expand.onclick = () => zoom.open(img, {
      images: selection.map(p => ({ src: p.image, alt: description(p), painting: p.id })), index: i
    });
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
  if (!featured) return;
  $("#featured").alt = description(featured);
  labelPreview($("#open-featured"), featured);
  renderGallery();
  renderHomes();
}

// Keep the customer feature and its enlarged view on the same photo.
function renderHomes() {
  $("#homes").hidden = !customerPhotos.length;
  $('a[href="#homes"]').hidden = !customerPhotos.length;
  $(".homes-pager").hidden = customerPhotos.length < 2;
  if (customerPhotos.length) selectHome(homeIndex);
}

function selectHome(i) {
  homeIndex = (i + customerPhotos.length) % customerPhotos.length;
  const photo = customerPhotos[homeIndex];
  const preview = $("#customer-image");
  const pixels = photo.pixels || gallery.paintings.find(p => p.image === photo.image)?.pixels;
  preview.style.aspectRatio = pixels ? "auto " + pixels.join(" / ") : "";
  preview.alt = photo[lang] || words.homes + " · " + (homeIndex + 1);
  preview.src = photo.image;
  $("#home-photo").setAttribute("aria-label", words.enlarge + " · " + preview.alt);
  const position = (homeIndex + 1) + " / " + customerPhotos.length;
  $("#photo-count").textContent = position;
}

$("#home-photo").onclick = $("#enlarge-home").onclick = () => {
  zoom.open($("#customer-image"), {
    images: customerPhotos.map(photo => ({ src: photo.image, alt: photo[lang] || words.homes, painting: photo.painting })),
    index: homeIndex, onChange: selectHome
  });
};
$("#photo-back").onclick = () => selectHome(homeIndex - 1);
$("#photo-forward").onclick = () => selectHome(homeIndex + 1);
$("#homes").onkeydown = event => {
  if (customerPhotos.length < 2) return;
  if (event.key === "ArrowLeft") selectHome(homeIndex - 1);
  if (event.key === "ArrowRight") selectHome(homeIndex + 1);
};

// Always show the whole painting first. Only the labelled detail view is magnified.
function renderPhotos(painting) {
  const photos = [{ image: painting.image, label: words.original, alt: description(painting) }];
  for (const item of painting.photos || []) {
    const label = item[lang] || words.photo + " " + (photos.length + 1);
    photos.push({ image: item.image || item, label, alt: label });
  }
  for (const item of customerPhotos.filter(p => p.painting === painting.id)) {
    if (photos.some(photo => photo.image === item.image)) continue;
    photos.push({ image: item.image, label: words.homes, alt: item[lang] || words.homes });
  }
  if (painting.detail) {
    photos.push({ image: painting.image, label: words.detail, alt: words.detail + " · " + painting[lang], detail: painting.detail });
  }
  const strip = $("#thumbnails");
  strip.replaceChildren();
  strip.hidden = photos.length < 2;
  function selectPhoto(i) {
    const photo = photos[i];
    const art = $("#art");
    art.src = photo.image;
    art.alt = photo.alt;
    const focus = photo.detail?.split(" ").map(value => parseFloat(value) / 100);
    $("#open-full").onclick = () => zoom.open(art, { painting: painting.id, focus });
    $("#zoom-art").onclick = () => zoom.open(art, { painting: painting.id, focus, magnify: true });
    art.style.objectPosition = photo.detail || "center";
    art.style.transformOrigin = photo.detail || "center";
    $(".stage").classList.toggle("detail-view", Boolean(photo.detail));
    [...strip.children].forEach((button, j) => button.setAttribute("aria-pressed", i === j));
  }
  if (!strip.hidden) {
    photos.forEach((photo, i) => {
      const button = document.createElement("button");
      button.title = photo.label;
      button.setAttribute("aria-label", photo.label);
      const thumb = new Image();
      thumb.src = photo.image;
      thumb.alt = "";
      const preview = document.createElement("span");
      if (photo.detail) {
        preview.className = "detail-view";
        thumb.style.objectPosition = photo.detail;
        thumb.style.transformOrigin = photo.detail;
      }
      preview.append(thumb);
      button.append(preview);
      button.onclick = () => {
        if (button.getAttribute("aria-pressed") === "true") return;
        selectPhoto(i);
        window.galleryEvent?.(photo.detail ? "Udsnit vist" : "Foto skiftet", painting.id);
      };
      strip.append(button);
    });
  }
  selectPhoto(0);
}

function paintingURL(painting) {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("painting", painting.id);
  url.searchParams.set("lang", lang);
  return url.href;
}

function showById(id, fromHistory = false) {
  const painting = gallery.paintings.find(p => p.id === id);
  if (!painting) return;
  if (!selection.includes(painting)) {
    filter = "all";
    renderGallery();
  }
  openPainting(selection.indexOf(painting), fromHistory);
}

function openPainting(i, fromHistory = false) {
  index = (i + selection.length) % selection.length;
  const painting = selection[index];
  renderPhotos(painting);
  const url = paintingURL(painting);
  if (!fromHistory && location.protocol !== "file:") {
    // One history entry for the viewer, even after browsing several paintings.
    if (dialog.open) history.replaceState({ viewer: true }, "", url);
    else history.pushState({ viewer: true }, "", url);
  }
  document.title = painting[lang] + " | Inaway_Gallery";
  $("#share-url").value = url;
  $("#share-url").hidden = true;
  $("#share span").textContent = words.share;
  $("#painting-title").textContent = painting[lang];
  $("#position").textContent = (index + 1) + " / " + selection.length;
  $("#facts").textContent = details(painting);
  const size = painting.size.trim().replace(/\s*cm(?=\s*[x×]|$)/gi, "").replace(/(\d)\s*[x×]\s*(?=\d)/i, "$1 × ");
  $("#size").textContent = size ? size + " cm" : words.noSize;
  $("#size").classList.toggle("missing", !size);
  const info = (lang === "en" && painting.infoEn) || painting.infoDa || "";
  $("#painting-info").textContent = info;
  $("#painting-info").hidden = !info;
  $("#inquiry").hidden = isSold(painting);
  $("#question").textContent = painting.status === "available" ? words.askAvailable : words.ask;
  $("#copy").textContent = words.copy;
  $("#message").hidden = true;
  const name = lang === "en" && painting.en !== painting.da ? painting.en + " (" + painting.da + ")" : painting.da;
  $("#message").value = words.message.replace("{title}", name);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  window.galleryEvent?.("Maleri åbnet", painting.id);
}

$("#copy").addEventListener("click", async () => {
  const painting = selection[index];
  const message = $("#message");
  const original = message.value;
  try {
    await navigator.clipboard.writeText(original);
    window.galleryEvent?.("Forespørgsel kopieret", painting.id);
    if (original === message.value) $("#copy").textContent = words.copied;
  } catch {
    message.hidden = false;
    message.select();
    $("#copy").textContent = words.manual;
  }
});

$("#share").onclick = async () => {
  const painting = selection[index];
  const field = $("#share-url");
  const url = field.value;
  try {
    await navigator.clipboard.writeText(url);
    window.galleryEvent?.("Link kopieret", painting.id);
    if (field.value === url) $("#share span").textContent = words.shared;
  } catch {
    if (field.value !== url) return;
    field.hidden = false;
    field.select();
  }
};

$("#close").onclick = () => dialog.close();
dialog.addEventListener("close", () => {
  if (dialog.open) return;
  document.title = "Inaway_Gallery | " + words.title + " " + words.emphasis;
  if (history.state?.viewer) history.back();
});
function syncViewers() {
  const id = new URLSearchParams(location.search).get("painting");
  // Returning from zoom keeps the chosen thumbnail and scroll position intact.
  if (id && (!dialog.open || selection[index]?.id !== id)) showById(id, true);
  if (!id && dialog.open) dialog.close();
  zoom.syncHistory(history.state?.zoomPhoto, selectHome);
}
window.addEventListener("popstate", syncViewers);
$("#previous").onclick = () => openPainting(index - 1);
$("#next").onclick = () => openPainting(index + 1);
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("keydown", event => {
  if (event.target.matches("input, textarea")) return;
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
for (const link of all("[data-instagram]")) {
  link.href = instagram;
  link.addEventListener("click", () => {
    if (dialog.contains(link)) window.galleryEvent?.("Klik på Instagram", selection[index].id);
    else window.galleryEvent?.("Instagram fra forsiden");
  });
}
$("#username").textContent = "@" + gallery.instagram;
let initial = new URL(location.href).searchParams.get("lang");
try { initial ||= localStorage.getItem("inawayLanguage"); } catch {}
setLanguage(initial);

async function startCollection() {
  const message = $("#load-message");
  try {
    gallery.paintings = preparePaintings(await readCollection(message, lang));
  } catch (error) {
    console.error(error);
    message.textContent = lang === "en" ? "The paintings could not load. Please reload the page."
      : "Malerierne kunne ikke indlæses. Prøv at genindlæse siden.";
    message.hidden = false;
    return;
  }
  message.hidden = true;
  featured = gallery.paintings.find(p => p.id === gallery.featured) || gallery.paintings[0];
  if (featured.pixels) $("#featured").style.aspectRatio = "auto " + featured.pixels.join(" / ");
  $("#featured").src = featured.image;
  $("#open-featured").onclick = () => showById(featured.id);
  $(".frame .expand").onclick = () => zoom.open($("#featured"), { painting: featured.id });
  $(".frame").hidden = false;
  setLanguage(lang);
  const initialURL = new URL(location.href);
  const linkedPainting = initialURL.searchParams.get("painting");
  if (linkedPainting && gallery.paintings.some(p => p.id === linkedPainting)) {
    if (location.protocol !== "file:" && !history.state?.viewer) {
      initialURL.searchParams.delete("painting");
      history.replaceState(null, "", initialURL);
    }
    showById(linkedPainting, Boolean(history.state?.viewer));
  }
  if (history.state?.zoomPhoto) zoom.syncHistory(history.state.zoomPhoto, selectHome);
}
startCollection();

// Ignore height changes when a phone's address bar appears or disappears.
let pageWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (pageWidth === window.innerWidth) return;
  pageWidth = window.innerWidth;
  layout();
});
