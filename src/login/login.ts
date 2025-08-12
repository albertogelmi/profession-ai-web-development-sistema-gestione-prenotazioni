import { generateSignUpForm } from "./signup.js";

enum ErrorType {
  Length = "Length",
  Match = "Match",
}

export function generateLoginForm(): void {
  const loginDiv = document.querySelector<HTMLDivElement>("#login-div");
  if (!loginDiv) throw new Error("Login div not found");

  loginDiv.innerHTML = getLoginTemplate();

  // DOM elements
  const signUpBtn = document.querySelector<HTMLButtonElement>("#signUpBtn")!;
  const form = document.querySelector<HTMLFormElement>("#loginForm")!;
  const passwordInput = document.querySelector<HTMLInputElement>("#password")!;
  const errorBox = document.querySelector<HTMLDivElement>("#loginError")!;

  // Utility to show a specific error
  const showError = (errorType: ErrorType, message: string): void => {
    if (ErrorType.Length === errorType) {
      passwordInput.setAttribute("aria-invalid", "true");
    }
    errorBox.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-2"></i>${message}`;
    errorBox.setAttribute("data-error-field", errorType);
    errorBox.setAttribute("aria-hidden", "false");
    errorBox.classList.remove("d-none");
  };

  // Check password length
  const validateLength = (event?: Event): void => {
    if (passwordInput.value.length >= 8) {
      if (errorBox.getAttribute("data-error-field") === ErrorType.Length) {
        passwordInput.removeAttribute("aria-invalid");
        errorBox.innerHTML = "";
        errorBox.removeAttribute("data-error-field");
        errorBox.setAttribute("aria-hidden", "true");
        errorBox.classList.add("d-none");
      }
    }
  };

  // Listener to go to sign-up form
  signUpBtn.addEventListener("click", (): void => generateSignUpForm());

  // Listeners to remove the error as soon as they match
  passwordInput.addEventListener("input", (): void => validateLength());

  // Listener for form submission
  form.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();

    if (passwordInput.value.length < 8) {
      showError(ErrorType.Length, "La password deve contenere almeno 8 caratteri.");
      return;
    }

    // Simulate successful login
    // In a real application, you would send the data to the server here
    console.log("Login effettuato con successo!");

    // Go to the dashboard
    window.location.href = "../../rooms.html";
  });
}

function getLoginTemplate(): string {
  return `
    <div class="btn-group w-100" role="tablist" aria-label="Selezione modalità">
      <button id="loginBtn" type="button" role="tab" class="btn btn-primary active no-hover"
              aria-selected="true" tabindex="-1">
        Accedi
      </button>
      <button id="signUpBtn" type="button" role="tab" class="btn btn-primary" aria-selected="false">
        Registrati
      </button>
    </div>

    <form class="text-start" id="loginForm" aria-labelledby="loginFormTitle"
          aria-describedby="loginFormDescription">
      <h2 id="loginFormTitle" class="calltoaction-primary">
        <i class="bi bi-box-arrow-in-right me-1"></i> Accedi al tuo account
      </h2>
      <p id="loginFormDescription" class="text-secondary calltoaction-secondary">
        Inserisci le tue credenziali per accedere
      </p>

      <div class="mb-field-form">
        <label for="email" class="form-label">Email</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-envelope"></i></span>
          <input type="email" id="email" class="form-control" placeholder="name@example.com" required>
        </div>
      </div>

      <div class="mb-last-field-form">
        <label for="password" class="form-label">Password</label>
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-lock"></i></span>
          <input type="password" id="password" class="form-control" placeholder="••••••••" required>
        </div>
      </div>

      <div id="loginError" class="alert alert-danger alert-responsive d-none" role="alert" aria-live="polite" aria-hidden="true"></div>

      <div class="d-grid">
        <button type="submit" class="btn btn-primary" aria-describedby="loginError">
          Accedi
        </button>
      </div>
    </form>
  `;
}