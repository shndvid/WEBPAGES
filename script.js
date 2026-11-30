const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "✕ Close" : "☰ Menu";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰ Menu";
    });
  });
}

const prepareButton = document.getElementById("prepareList");
const clearButton = document.getElementById("clearList");
const result = document.getElementById("checklistResult");

if (prepareButton && result) {
  prepareButton.addEventListener("click", () => {
    const selected = Array.from(document.querySelectorAll('input[name="donation"]:checked'))
      .map((item) => item.value);

    result.textContent = selected.length
      ? "Your donation list: " + selected.join(", ") + ". Please contact the center before drop-off."
      : "Please select at least one donation category first.";
  });
}

if (clearButton && result) {
  clearButton.addEventListener("click", () => {
    document.querySelectorAll('input[name="donation"]').forEach((item) => {
      item.checked = false;
    });
    result.textContent = "Your choices have been cleared.";
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
