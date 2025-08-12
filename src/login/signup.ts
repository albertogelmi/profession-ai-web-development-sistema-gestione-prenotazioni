import { generateLoginForm } from "./login.js";

declare const bootstrap: any;

enum ErrorType {
  Length = "Length",
  Match = "Match",
}

export function generateSignUpForm(): void {
  const loginDiv = document.querySelector<HTMLDivElement>("#login-div");
  if (!loginDiv) throw new Error("Login div not found");

  loginDiv.innerHTML = getSignUpTemplate();

  // DOM elements
  const loginBtn = document.querySelector<HTMLButtonElement>("#loginBtn")!;
  const form = document.querySelector<HTMLFormElement>("#signupForm")!;
  const passwordInput = document.querySelector<HTMLInputElement>("#password")!;
  const confirmPasswordInput = document.querySelector<HTMLInputElement>("#confermaPassword")!;
  const errorBox = document.querySelector<HTMLDivElement>("#signupError")!;

  // Utility to show a specific error
  const showError = (errorType: ErrorType, field: HTMLInputElement, message: string): void => {
    field.setAttribute("aria-invalid", "true");
    errorBox.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-2"></i>${message}`;
    errorBox.setAttribute("data-error-field", field.id + errorType);
    errorBox.setAttribute("aria-hidden", "false");
    errorBox.classList.remove("d-none");
  };

  // Check password length
  const validateLength = (event?: Event): void => {
    if (passwordInput.value.length >= 8) {
      if (errorBox.getAttribute("data-error-field") === passwordInput.id + ErrorType.Length) {
        passwordInput.removeAttribute("aria-invalid");
        errorBox.innerHTML = "";
        errorBox.removeAttribute("data-error-field");
        errorBox.setAttribute("aria-hidden", "true");
        errorBox.classList.add("d-none");
      }
    }
    if (confirmPasswordInput.value.length >= 8) {
      if (errorBox.getAttribute("data-error-field") === confirmPasswordInput.id + ErrorType.Length) {
        confirmPasswordInput.removeAttribute("aria-invalid");
        errorBox.innerHTML = "";
        errorBox.removeAttribute("data-error-field");
        errorBox.setAttribute("aria-hidden", "true");
        errorBox.classList.add("d-none");
      }
    }
  };

  // Check password match
  const validateMatchOnInput = (event?: Event): void => {
    if (passwordInput.value === confirmPasswordInput.value) {
      if (errorBox.getAttribute("data-error-field") === confirmPasswordInput.id + ErrorType.Match) {
        confirmPasswordInput.removeAttribute("aria-invalid");
        errorBox.innerHTML = "";
        errorBox.removeAttribute("data-error-field");
        errorBox.setAttribute("aria-hidden", "true");
        errorBox.classList.add("d-none");
      }
    }
  };

  // Listener to return to the login form
  loginBtn.addEventListener("click", (): void => generateLoginForm());

  // Listeners to remove the error as soon as they match
  passwordInput.addEventListener("input", (): void => {
    validateLength();
    validateMatchOnInput();
  });
  confirmPasswordInput.addEventListener("input", (): void => {
    validateMatchOnInput();
  });

  // Listener for form submission
  form.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();

    if (passwordInput.value.length < 8) {
      showError(ErrorType.Length, passwordInput, "La password deve contenere almeno 8 caratteri.");
      return;
    }

    if (passwordInput.value !== confirmPasswordInput.value) {
      showError(ErrorType.Match, confirmPasswordInput, "Le password non corrispondono.");
      return;
    }

    // Simulate successful registration
    // In a real application, you would send the data to the server here
    console.log("Registrazione completata con successo!");
    // Alert the user
    showSuccessModal();
  });
}

function getSignUpTemplate(): string {
  return `
    <div class="btn-group w-100" role="tablist" aria-label="Selezione modalità">
      <button id="loginBtn" type="button" role="tab" class="btn btn-primary" aria-selected="false">
        Accedi
      </button>
      <button id="signUpBtn" type="button" role="tab" class="btn btn-primary active no-hover"
              aria-selected="true" tabindex="-1">
        Registrati
      </button>
    </div>

    <form class="text-start" id="signupForm" aria-labelledby="signupFormTitle"
          aria-describedby="signupFormDescription">
      <h2 id="signupFormTitle" class="calltoaction-primary">
        <i class="bi bi-person-add me-1"></i> Crea il tuo account
      </h2>
      <p id="signupFormDescription" class="text-secondary calltoaction-secondary">
        Registrati per iniziare a prenotare sale riunioni
      </p>

      <div class="mb-field-form">
        <label for="name" class="form-label">Nome e cognome</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-person"></i></span>
          <input type="text" id="name" class="form-control" placeholder="Mario Rossi" required>
        </div>
      </div>

      <div class="mb-field-form">
        <label for="email" class="form-label">Email</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-envelope"></i></span>
          <input type="email" id="email" class="form-control" placeholder="name@example.com" required>
        </div>
      </div>

      <div class="mb-field-form">
        <label for="password" class="form-label">Password</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-lock"></i></span>
          <input type="password" id="password" class="form-control" placeholder="••••••••" required>
        </div>
      </div>

      <div class="mb-last-field-form">
        <label for="confermaPassword" class="form-label">Conferma Password</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-lock"></i></span>
          <input type="password" id="confermaPassword" class="form-control" placeholder="••••••••" required>
        </div>
      </div>

      <div id="signupError" class="alert alert-danger alert-responsive d-none" role="alert" aria-live="polite" aria-hidden="true"></div>

      <div class="d-grid">
        <button type="submit" class="btn btn-primary" aria-describedby="signupError">
          Registrati
        </button>
      </div>
    </form>
  `;
}

function showSuccessModal(): void {
  const modalElement = document.querySelector<HTMLDivElement>("#successModal")!;
  const modal = new bootstrap.Modal(modalElement);

  // Go back to login form after successful registration
  modalElement.addEventListener("hidden.bs.modal", function handler() {
    generateLoginForm();
    modalElement.removeEventListener("hidden.bs.modal", handler);
  });

  modal.show();
}