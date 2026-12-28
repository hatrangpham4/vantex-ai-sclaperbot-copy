const form = document.querySelector("#login-form");
const status = document.querySelector("#form-status");
const modeToggle = document.querySelector("#mode-toggle");
const nameField = document.querySelector("#name-field");
const nameInput = form.elements.name;
const emailInput = form.elements.email;
const passwordInput = form.elements.password;
const title = document.querySelector("#login-title");
const accountPrompt = document.querySelector("#account-prompt");
let mode = "sign-in";

modeToggle.addEventListener("click", () => {
  mode = mode === "sign-in" ? "sign-up" : "sign-in";
  nameField.hidden = mode !== "sign-up";
  nameInput.required = mode === "sign-up";
  nameInput.autocomplete = mode === "sign-up" ? "name" : "off";
  passwordInput.autocomplete = mode === "sign-up" ? "new-password" : "current-password";
  title.textContent = mode === "sign-up" ? "Create your account" : "Welcome back";
  accountPrompt.textContent = mode === "sign-up" ? "Already registered?" : "New to the shared account?";
  modeToggle.textContent = mode === "sign-up" ? "Sign in" : "Create account";
  form.querySelector(".continue-button span").textContent =
    mode === "sign-up" ? "Create account" : "Continue";
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (mode === "sign-up" && !nameInput.value.trim()) {
    status.textContent = "Enter your name to create an account.";
    return;
  }

  if (!emailInput.value.trim() || !emailInput.validity.valid) {
    status.textContent = "Enter a valid email address.";
    emailInput.focus();
    return;
  }

  if (!passwordInput.value || passwordInput.value.length < 8) {
    status.textContent = "Password must be at least 8 characters.";
    passwordInput.focus();
    return;
  }

  if (mode === "sign-up") {
    status.textContent = "Account creation is not connected in this preview.";
    return;
  }

  window.location.assign("/vantex/access/");
});
