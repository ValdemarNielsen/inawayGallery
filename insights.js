"use strict";

// No third party code loads until the visitor opts in on the published site.
(() => {
  const website = gallery.umamiWebsiteId?.trim();
  if (!website || location.hostname !== "valdemarnielsen.github.io") return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  const key = "inawayGallery.stats.v1";
  const panel = document.getElementById("stats-choice");
  const settings = document.getElementById("stats-settings");
  const pending = [];
  let openedFromFooter = false;
  let allowed = false;
  let loading = false;
  let counted = false;

  function showChoice(open) {
    panel.hidden = !open;
    settings.setAttribute("aria-expanded", String(open));
  }

  // Send only the referring site's origin, never its path, search or fragment.
  function referringSite() {
    try {
      const url = new URL(document.referrer);
      return ["https:", "http:"].includes(url.protocol) ? url.origin : "";
    } catch { return ""; }
  }

  // One pageview per load. Gallery history changes are counted explicitly below.
  function send(event) {
    if (!allowed) return;
    if (!window.umami?.track) {
      if (loading && pending.length < 50) pending.push(event);
      return;
    }
    try {
      const result = window.umami.track({
        website, hostname: location.hostname, url: location.pathname,
        referrer: referringSite(), language: document.documentElement.lang,
        title: "Inaway_Gallery", ...event
      });
      Promise.resolve(result).catch(() => {});
    } catch { /* Analytics must never interrupt the gallery. */ }
  }

  function enable() {
    allowed = true;
    if (!loading && !window.umami?.track) {
      loading = true;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://cloud.umami.is/script.js";
      script.referrerPolicy = "no-referrer";
      script.dataset.websiteId = website;
      script.dataset.autoTrack = "false";
      script.onload = () => {
        loading = false;
        pending.splice(0).forEach(send);
      };
      script.onerror = () => {
        pending.length = 0;
        loading = false;
        counted = false;
        script.remove();
      };
      document.head.append(script);
    }
    if (!counted) {
      counted = true;
      send({});
    }
  }

  function choose(answer) {
    showChoice(false);
    if (openedFromFooter) settings.focus({ preventScroll: true });
    try { localStorage.setItem(key, answer); } catch {}
    if (answer === "yes") enable();
    else {
      allowed = false;
      pending.length = 0;
    }
  }

  // Group events by the same Danish title for Danish and English visitors.
  window.galleryEvent = (name, id) => {
    if (!allowed) return;
    const painting = gallery.paintings.find(item => item.id === id);
    send(painting ? { name, data: { Maleri: painting.da } } : { name });
  };

  settings.hidden = false;
  settings.onclick = () => {
    openedFromFooter = true;
    showChoice(panel.hidden);
    if (!panel.hidden) {
      panel.querySelector("summary").focus({ preventScroll: true });
      panel.querySelector("details").open = false;
    }
  };
  document.getElementById("stats-no").onclick = () => choose("no");
  document.getElementById("stats-yes").onclick = () => choose("yes");
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  if (saved === "yes") enable();
  else if (saved !== "no") showChoice(true);
})();
