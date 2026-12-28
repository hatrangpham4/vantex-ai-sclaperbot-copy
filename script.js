const form = document.querySelector("#login-form");
const status = document.querySelector("#form-status");
const modeToggle = document.querySelector("#mode-toggle");
const nameField = document.querySelector("#name-field");
const rememberLoginField = document.querySelector("#remember-login-field");
const rememberLogin = document.querySelector("#remember-login");
const nameInput = form.elements.name;
const emailInput = form.elements.email;
const passwordInput = form.elements.password;
const title = document.querySelector("#login-title");
const accountPrompt = document.querySelector("#account-prompt");
const androidCredentials = window.AndroidCredentials;
const LOCAL_ACCOUNTS_KEY = "vantex.localAccounts.v1";
const PASSWORD_HASH_ITERATIONS = 310_000;
let mode = "sign-in";

class LocalAccountError extends Error {}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function loadLocalAccounts() {
  const serializedAccounts = window.localStorage.getItem(LOCAL_ACCOUNTS_KEY);
  if (serializedAccounts === null) return [];

  let accounts;
  try {
    accounts = JSON.parse(serializedAccounts);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new LocalAccountError("Saved account data is unreadable.");
    }
    throw error;
  }

  if (!Array.isArray(accounts)) {
    throw new LocalAccountError("Saved account data has an invalid format.");
  }

  for (const account of accounts) {
    if (
      !account ||
      typeof account.email !== "string" ||
      typeof account.salt !== "string" ||
      typeof account.hash !== "string" ||
      account.iterations !== PASSWORD_HASH_ITERATIONS
    ) {
      throw new LocalAccountError("Saved account data has an invalid format.");
    }
  }
  return accounts;
}

function encodeBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function decodeBase64(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function derivePasswordHash(password, salt) {
  if (!window.crypto || !window.crypto.subtle || !window.crypto.getRandomValues) {
    throw new LocalAccountError("Secure password hashing is unavailable in this browser.");
  }

  const passwordKey = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derivedBits = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: PASSWORD_HASH_ITERATIONS,
      hash: "SHA-256",
    },
    passwordKey,
    256,
  );
  return new Uint8Array(derivedBits);
}

function hashesMatch(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left[index] ^ right[index];
  }
  return difference === 0;
}

async function createLocalAccount(email, password) {
  const accounts = loadLocalAccounts();
  const normalizedEmail = normalizeEmail(email);
  if (accounts.some((account) => account.email === normalizedEmail)) {
    return { ok: false, error: "An account with this email already exists. Sign in instead." };
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePasswordHash(password, salt);
  accounts.push({
    email: normalizedEmail,
    salt: encodeBase64(salt),
    hash: encodeBase64(hash),
    iterations: PASSWORD_HASH_ITERATIONS,
  });
  window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  return { ok: true };
}

async function verifyLocalAccount(email, password) {
  const normalizedEmail = normalizeEmail(email);
  const account = loadLocalAccounts().find((entry) => entry.email === normalizedEmail);
  if (!account) return { ok: false };

  const expectedHash = decodeBase64(account.hash);
  if (expectedHash.length !== 32) {
    throw new LocalAccountError("Saved account data has an invalid password hash.");
  }
  const actualHash = await derivePasswordHash(password, decodeBase64(account.salt));
  return { ok: hashesMatch(actualHash, expectedHash) };
}

function reportAccountError(action, error) {
  if (error instanceof LocalAccountError || error instanceof DOMException) {
    console.error(`${action} failed:`, error);
    status.textContent = `${action} failed. ${error.message}`;
    return;
  }
  throw error;
}

if (androidCredentials) {
  rememberLoginField.hidden = false;
  const saved = JSON.parse(androidCredentials.load());
  if (!saved.ok) {
    status.textContent = saved.error || "Unable to load saved login details.";
  } else if (saved.saved) {
    emailInput.value = saved.email;
    passwordInput.value = saved.password;
    rememberLogin.checked = true;
  }
}

modeToggle.addEventListener("click", () => {
  mode = mode === "sign-in" ? "sign-up" : "sign-in";
  nameField.hidden = mode !== "sign-up";
  rememberLoginField.hidden = mode === "sign-up" || !androidCredentials;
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

let isSubmitting = false;
const submitButton = form.querySelector(".continue-button");
const submitButtonLabel = submitButton.querySelector("span");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;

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

  const submittedMode = mode;
  const submittedEmail = emailInput.value;
  const submittedPassword = passwordInput.value;
  const shouldRemember = rememberLogin.checked;

  isSubmitting = true;
  submitButton.disabled = true;
  modeToggle.disabled = true;
  nameInput.disabled = true;
  emailInput.disabled = true;
  passwordInput.disabled = true;
  rememberLogin.disabled = true;
  submitButtonLabel.textContent = submittedMode === "sign-up" ? "Creating account..." : "Signing in...";
  status.textContent = submittedMode === "sign-up" ? "Creating your account..." : "Checking your account...";

  try {
    if (submittedMode === "sign-up") {
      const result = await createLocalAccount(submittedEmail, submittedPassword);
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
    } else {
      const result = await verifyLocalAccount(submittedEmail, submittedPassword);
      if (!result.ok) {
        status.textContent = "Email or password is incorrect.";
        return;
      }

      if (androidCredentials) {
        const storageResult = JSON.parse(
          shouldRemember
            ? androidCredentials.save(submittedEmail, submittedPassword)
            : androidCredentials.clear(),
        );
        if (!storageResult.ok) {
          status.textContent = storageResult.error || "Unable to save login details.";
          return;
        }
      }
    }

    window.location.assign("/vantex/access/");
  } catch (error) {
    reportAccountError(submittedMode === "sign-up" ? "Account creation" : "Sign-in", error);
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
    modeToggle.disabled = false;
    nameInput.disabled = false;
    emailInput.disabled = false;
    passwordInput.disabled = false;
    rememberLogin.disabled = false;
    submitButtonLabel.textContent = submittedMode === "sign-up" ? "Create account" : "Continue";
  }
});
