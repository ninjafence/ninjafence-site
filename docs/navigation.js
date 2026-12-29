(() => {
  const sidebar = document.querySelector(".sidebar");
  const brand = sidebar.querySelector(".brand");
  const firmware = sidebar.querySelector(".firmware");
  const firmwareSlot = document.createComment("Firmware navigation");
  const mobile = matchMedia("(max-width: 900px)");
  const menu = document.createElement("nav");
  menu.id = "docs-menu";
  menu.setAttribute("aria-label", "Documentation");

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "docs-toggle";
  toggle.setAttribute("aria-controls", menu.id);

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  }

  function updateLayout() {
    if (mobile.matches) {
      setOpen(false);
      // Keep the version switcher available while the directory is closed.
      firmware?.before(firmwareSlot);
      menu.append(...Array.from(sidebar.children).filter(child => child !== brand));
      sidebar.append(toggle);
      if (firmware) sidebar.append(firmware);
      sidebar.append(menu);
      sidebar.classList.add("compact");
    } else if (menu.isConnected) {
      sidebar.classList.remove("compact");
      toggle.remove();
      if (firmware) firmwareSlot.replaceWith(firmware);
      menu.replaceWith(...menu.children);
    }
  }

  toggle.addEventListener("click", () => setOpen(menu.hidden));
  sidebar.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.isConnected && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", updateLayout);
  updateLayout();
})();
