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

const donationForm = document.getElementById("donationForm");
const formStatus = document.getElementById("formStatus");
const year = document.getElementById("year");

// Add the center's official email here when it is ready.
// GitHub Pages is a static host, so it cannot receive/store form submissions by itself.
const DONATION_EMAIL = "";

if (year) year.textContent = new Date().getFullYear();

if (donationForm && formStatus) {
  donationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const selected = Array.from(document.querySelectorAll('input[name="donation"]:checked'))
      .map((item) => item.value);

    if (selected.length === 0) {
      formStatus.textContent = "Please choose at least one donation category.";
      document.querySelector(".donation-list").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!donationForm.reportValidity()) return;

    const name = document.getElementById("donorName").value.trim();
    const contact = document.getElementById("donorContact").value.trim();
    const message = document.getElementById("donorMessage").value.trim();
    const requestText = [
      "TULONG TOGETHER - DONATION REQUEST",
      "",
      "Name: " + name,
      "Contact: " + contact,
      "Donation categories: " + selected.join(", "),
      "Additional details: " + (message || "None"),
      "",
      "Please contact me to confirm the donation and arrange drop-off."
    ].join("\n");

    if (DONATION_EMAIL.trim()) {
      const subject = encodeURIComponent("Tulong Together donation request - " + name);
      const body = encodeURIComponent(requestText);
      window.location.href = "mailto:" + DONATION_EMAIL.trim() + "?subject=" + subject + "&body=" + body;
      formStatus.textContent = "Your email app should open with the request prepared. Please send the email to complete your request.";
      return;
    }

    let output = document.getElementById("requestOutput");
    if (!output) {
      output = document.createElement("section");
      output.className = "request-output";
      output.id = "requestOutput";
      output.innerHTML = '<label for="requestText">Your prepared donation request</label><textarea id="requestText" readonly></textarea><button class="button secondary" id="copyRequest" type="button">Copy request</button>';
      donationForm.appendChild(output);
      document.getElementById("copyRequest").addEventListener("click", async () => {
        const textArea = document.getElementById("requestText");
        try {
          await navigator.clipboard.writeText(textArea.value);
          formStatus.textContent = "Request copied. Please send it to the donation team's official email or contact number.";
        } catch (error) {
          textArea.focus();
          textArea.select();
          formStatus.textContent = "Select and copy the request above, then send it using the team's official contact details.";
        }
      });
    }
    document.getElementById("requestText").value = requestText;
    output.classList.add("visible");
    formStatus.textContent = "Your request is prepared, but it has NOT been sent. The website needs the center's official email or a form service to receive requests online.";
    output.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  donationForm.addEventListener("reset", () => {
    const output = document.getElementById("requestOutput");
    if (output) output.classList.remove("visible");
    formStatus.textContent = "Form cleared. Your details have not been sent or saved.";
  });
}
