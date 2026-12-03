const form = document.getElementById("registration-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const eventSelect = document.getElementById("event-select");
const messageEl = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const mobile = mobileInput.value.trim();
  const selectedEvent = eventSelect.value.trim();
  const selectedYear = form.querySelector('input[name="year"]:checked');

  if (!fullName || !email || !mobile || !selectedEvent || !selectedYear) {
    messageEl.textContent = "Please fill in all fields before registering.";
    messageEl.className = "form-message error";
    return;
  }

  messageEl.textContent = `Registration successful for ${fullName}`;
  messageEl.className = "form-message success";
});
