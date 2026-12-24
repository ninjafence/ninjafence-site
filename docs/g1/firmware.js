// Keep the chapter links usable when JavaScript is disabled.
const firmwareNav = document.querySelector(".firmware");
const selector = document.createElement("select");
selector.setAttribute("aria-label", "G1 firmware version");

for (const link of firmwareNav.querySelectorAll("a")) {
  const current = link.getAttribute("aria-current") === "true";
  selector.add(new Option(link.textContent, link.href, current, current));
}

selector.addEventListener("change", () => {
  const destination = selector.value;
  // Keep the original selection when returning via browser history.
  selector.selectedIndex = Array.from(selector.options).findIndex(option => option.defaultSelected);
  location.assign(destination);
});
firmwareNav.replaceChildren(selector);
