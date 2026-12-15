"use strict";

// The same full screen viewer serves gallery cards, detail photos and customer photos.
// A scale of 1 fits the entire photo. Only deliberate zooming reveals a smaller area.
const zoom = (() => {
  const view = document.querySelector("#zoom-viewer");
  const stage = view.querySelector("#zoom-stage");
  const image = view.querySelector("#zoom-image");
  const more = view.querySelector("#zoom-more");
  const less = view.querySelector("#zoom-less");
  const reset = view.querySelector("#zoom-reset");
  const clamp = n => Math.max(0, Math.min(1, n));
  let scale = 1, x = .5, y = .5;
  let photos, current, onChange, drag;
  let width, height, overflowX, overflowY;

  function position() {
    image.style.transform = "translate(" + (-x * overflowX) + "px," + (-y * overflowY) + "px)";
  }

  function draw() {
    if (!view.open || !image.naturalWidth || !image.complete) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    const fit = Math.min(width / image.naturalWidth, height / image.naturalHeight);
    const w = image.naturalWidth * fit * scale;
    const h = image.naturalHeight * fit * scale;
    overflowX = Math.max(0, w - width);
    overflowY = Math.max(0, h - height);
    Object.assign(image.style, {
      width: w + "px", height: h + "px",
      left: Math.max(0, (width - w) / 2) + "px",
      top: Math.max(0, (height - h) / 2) + "px"
    });
    position();
    stage.classList.toggle("magnified", scale > 1);
    view.querySelector("#zoom-level").textContent = Math.round(scale * 100) + "%";
    less.disabled = scale === 1;
    more.disabled = scale === 4;
    image.style.visibility = "visible";
  }

  function setScale(value, focus) {
    if (scale === 1 && value > 1) window.galleryEvent?.("Zoom", photos[current].painting);
    scale = Math.max(1, Math.min(4, value));
    if (focus) [x, y] = focus.map(clamp);
    if (scale === 1) x = y = .5;
    draw();
  }

  function show(i, focus, magnify) {
    drag = null;
    current = (i + photos.length) % photos.length;
    const item = photos[current];
    image.style.visibility = "hidden";
    image.alt = item.alt;
    image.src = item.src;
    // Opening the full photo from details is still the same painting view.
    if (onChange) window.galleryEvent?.("Hjemme hos jer", item.painting);
    else if (!document.getElementById("painting-viewer").open) window.galleryEvent?.("Maleri åbnet", item.painting);
    scale = 1;
    setScale(focus ? 2.5 : magnify ? 2 : 1, focus || [.5, .5]);
  }

  function step(direction) {
    if (photos.length < 2) return;
    show(current + direction);
    onChange?.(current);
  }

  // Keep the full photo one Back gesture away from the underlying page or details.
  function open(source, options = {}, fromHistory = false) {
    photos = options.images || [{ src: source.src, alt: source.alt, painting: options.painting }];
    onChange = options.onChange;
    view.querySelector("#zoom-navigation").hidden = photos.length < 2;
    for (const button of view.querySelectorAll("button")) button.title = button.getAttribute("aria-label");
    view.showModal();
    show(options.index || 0, options.focus, options.magnify);
    if (!fromHistory && location.protocol !== "file:") {
      const zoomPhoto = {
        images: photos, index: current, focus: options.focus, magnify: options.magnify,
        customer: Boolean(onChange)
      };
      history.pushState({ ...history.state, zoomPhoto }, "");
    }
  }

  function close() {
    if (!view.open) return;
    view.close();
    if (history.state?.zoomPhoto) history.back();
  }

  function syncHistory(entry, selectHome) {
    if (view.open) view.close();
    if (entry) open(null, { ...entry, onChange: entry.customer ? selectHome : null }, true);
  }

  view.oncancel = event => {
    event.preventDefault();
    close();
  };
  image.onload = draw;
  new ResizeObserver(draw).observe(stage);
  view.querySelector("#zoom-close").onclick = close;
  view.querySelector("#zoom-previous").onclick = () => step(-1);
  view.querySelector("#zoom-next").onclick = () => step(1);
  more.onclick = () => setScale(scale + .5);
  less.onclick = () => setScale(scale - .5);
  reset.onclick = () => setScale(1);

  // Mouse motion only pans once the visitor has explicitly zoomed in.
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    drag = { startX: event.clientX, startY: event.clientY, x, y, moved: false, hit: event.target === image };
  };
  stage.onpointermove = event => {
    if (!event.isPrimary) return;
    if (drag) {
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (Math.hypot(dx, dy) > 5) drag.moved = true;
      if (scale === 1) return;
      if (overflowX) x = clamp(drag.x - dx / overflowX);
      if (overflowY) y = clamp(drag.y - dy / overflowY);
    } else if (scale > 1 && event.pointerType === "mouse") {
      const rect = stage.getBoundingClientRect();
      x = clamp((event.clientX - rect.left) / width);
      y = clamp((event.clientY - rect.top) / height);
    }
    position();
  };
  stage.onpointercancel = () => { drag = null; };
  stage.onpointerup = event => {
    if (!drag || !event.isPrimary) return;
    const { moved, hit } = drag;
    drag = null;
    if (moved) return;
    if (!hit) return close();
    if (scale > 1) return setScale(1);
    const rect = image.getBoundingClientRect();
    setScale(2, [(event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height]);
  };
  view.onkeydown = event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    switch (event.key) {
      case "+": case "=": setScale(scale + .5); break;
      case "-": setScale(scale - .5); break;
      case "0": setScale(1); break;
      case "ArrowLeft": scale === 1 ? step(-1) : x = clamp(x - .1); break;
      case "ArrowRight": scale === 1 ? step(1) : x = clamp(x + .1); break;
      case "ArrowUp": y = clamp(y - .1); break;
      case "ArrowDown": y = clamp(y + .1); break;
      default: return;
    }
    event.preventDefault();
    position();
  };
  return { open, syncHistory };
})();
