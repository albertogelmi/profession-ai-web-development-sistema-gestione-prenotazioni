import { loggedUser } from "./logged-user.js";

export const getUser = (): void => {
    const mobileMenuLabel = document.querySelector<HTMLHeadingElement>("#mobileMenuLabel")!;
    mobileMenuLabel.textContent = loggedUser.name;

    const desktopMenuLabel = document.querySelector<HTMLHeadingElement>("#desktopMenuLabel")!;
    desktopMenuLabel.textContent = loggedUser.name;

    const userMenuBtn = document.querySelector<HTMLButtonElement>("#userMenuBtn")!;
    userMenuBtn.textContent = loggedUser.name.charAt(0).toUpperCase();
}