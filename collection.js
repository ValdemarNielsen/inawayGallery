"use strict";

// The same JSON is used by the editing form and by the public gallery.
async function readCollection(message, language) {
  if (location.protocol === "file:") {
    // Browsers block fetch from a downloaded folder. Let the owner pick the file locally.
    message.hidden = false;
    const label = document.createElement("label");
    label.textContent = language === "en" ? "Local preview: select paintings.json" : "Lokal visning: vælg paintings.json";
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    label.append(input);
    message.append(label);
    const file = await new Promise(resolve => {
      input.onchange = () => { if (input.files.length) resolve(input.files[0]); };
    });
    return JSON.parse(await file.text());
  }
  const response = await fetch("paintings.json", { cache: "no-cache" });
  if (!response.ok) throw Error("paintings.json: " + response.status);
  return response.json();
}

// Pages CMS writes paths starting with /. Keep them relative to this GitHub Pages project.
function photoPath(path) {
  return path.trim().replace(/^\/+/, "");
}

function preparePaintings(data) {
  const used = new Set();
  const paintings = [];
  for (const item of data.paintings) {
    if (!item?.da?.trim() || !item.image?.trim()) continue;
    const image = photoPath(item.image);
    const base = item.id?.trim() || item.uid || image.split("/").pop().replace(/\.[^.]+$/, "");
    let id = base;
    for (let i = 2; used.has(id); i++) id = base + "-" + i;
    used.add(id);
    const photos = (item.photos || []).map(photo =>
      typeof photo === "string" ? photoPath(photo) : { ...photo, image: photoPath(photo.image) }
    );
    paintings.push({
      ...item, id, image, photos, en: item.en?.trim() || item.da,
      size: String(item.size || ""), category: item.category || "abstract",
      pixels: item.pixels?.length === 2 ? item.pixels : undefined
    });
  }
  if (!paintings.length) throw Error("No paintings in paintings.json");
  return paintings;
}

// First balance the columns, respecting desktop choices. Then insert numbered
// paintings in each column. Ties follow the editor list and never leave holes.
function arrangePaintings(items, columns, sizes, gap) {
  const heights = Array(columns).fill(0);
  const groups = Array.from({ length: columns }, () => []);
  const pinned = groups.map(() => []);
  items.forEach((painting, i) => {
    const chosen = columns === 3 ? ["left", "middle", "right"].indexOf(painting.column) : -1;
    const col = chosen < 0 ? heights.indexOf(Math.min(...heights)) : chosen;
    const fixed = chosen >= 0 && Number(painting.position) >= 1;
    (fixed ? pinned : groups)[col].push(i);
    heights[col] += Math.ceil(sizes[i] + gap);
  });
  groups.forEach((group, col) => {
    let next = 0;
    pinned[col].sort((a, b) => items[a].position - items[b].position);
    for (const i of pinned[col]) {
      const row = Math.min(group.length, Math.max(next, Math.floor(items[i].position) - 1));
      group.splice(row, 0, i);
      next = row + 1;
    }
  });
  return groups;
}
