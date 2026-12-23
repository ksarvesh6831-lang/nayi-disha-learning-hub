// The AdSense script itself is loaded in the <head> of every page.
// This file only fills manual ad units: containers whose data-slot-id is set.
(() => {
  const ADSENSE_CLIENT_ID = "ca-pub-3375629646664465";

  document.querySelectorAll("[data-ad-slot]").forEach((container) => {
    const slotId = container.getAttribute("data-slot-id");
    if (!slotId || !/^\d+$/.test(slotId)) return;
    const ad = document.createElement("ins");
    ad.className = "adsbygoogle";
    ad.style.display = "block";
    ad.dataset.adClient = ADSENSE_CLIENT_ID;
    ad.dataset.adSlot = slotId;
    ad.dataset.adFormat = "auto";
    ad.dataset.fullWidthResponsive = "true";
    container.append(ad);
    container.classList.add("is-active");
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  });
})();
