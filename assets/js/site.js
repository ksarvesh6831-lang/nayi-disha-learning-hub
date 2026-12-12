(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  const search = document.querySelector("#resource-search");
  const category = document.querySelector("#resource-category");
  const resources = [...document.querySelectorAll(".resource-card")];
  const emptyState = document.querySelector(".empty-state");
  const updateResources = () => {
    if (!resources.length) return;
    const term = search instanceof HTMLInputElement ? search.value.trim().toLowerCase() : "";
    const selected = category instanceof HTMLSelectElement ? category.value : "all";
    let visible = 0;
    resources.forEach((card) => {
      const matchesTerm = card.textContent.toLowerCase().includes(term);
      const matchesCategory = selected === "all" || card.dataset.category === selected;
      card.hidden = !(matchesTerm && matchesCategory);
      if (!card.hidden) visible += 1;
    });
    if (emptyState) emptyState.classList.toggle("is-visible", visible === 0);
  };
  search?.addEventListener("input", updateResources);
  category?.addEventListener("change", updateResources);

  const form = document.querySelector("#contact-form");
  const formMessage = document.querySelector("#form-message");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `[Nayi Disha] ${String(data.get("category"))}: ${String(data.get("name"))}`;
    const body = [
      `Name: ${String(data.get("name"))}`,
      `Email: ${String(data.get("email"))}`,
      `Inquiry type: ${String(data.get("category"))}`,
      "",
      String(data.get("message"))
    ].join("\n");
    const email = "chauhanji07043@gmail.com";
    if (formMessage) {
      formMessage.textContent = "Your email app should open with your message ready. If it does not, write to chauhanji07043@gmail.com.";
      formMessage.classList.remove("form-error");
      formMessage.setAttribute("role", "status");
    }
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
