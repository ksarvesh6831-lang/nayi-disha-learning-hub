(() => {
  const ADSENSE_CLIENT_ID = "";
  const validClientId = /^ca-pub-\d{16}$/.test(ADSENSE_CLIENT_ID);
  if (!validClientId) return;

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
  script.addEventListener("load", () => {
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
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    });
  });
  document.head.append(script);
})();
