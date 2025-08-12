import { goRooms } from "../rooms/go-rooms.js";
import { goReservations } from "../reservations/go-reservations.js";

declare const bootstrap: any;

const closeOffcanvas = (id: string): void => {
    const el = document.getElementById(id);
    if (el) {
        const offcanvas = bootstrap.Offcanvas.getInstance(el) || new bootstrap.Offcanvas(el);
        offcanvas.hide();
    }
};

export const setMenu = (): void => {
    document.querySelectorAll<HTMLButtonElement>('[data-action="go-rooms"]').forEach(button => {
        button.addEventListener("click", (): void => {
            goRooms();
        });
    });

    document.querySelectorAll<HTMLAnchorElement>('[data-action="go-rooms"]').forEach(link => {
        link.addEventListener('click', (event: Event): void => {
            event.preventDefault();
            goRooms();
            closeOffcanvas("desktopMenu");
            closeOffcanvas("mobileMenu");
        });
    });

    document.querySelectorAll<HTMLButtonElement>('[data-action="go-reservations"]').forEach(button => {
        button.addEventListener("click", (): void => {
            goReservations();
        });
    });

    document.querySelectorAll<HTMLAnchorElement>('[data-action="go-reservations"]').forEach(link => {
        link.addEventListener('click', (event: Event): void => {
            event.preventDefault();
            goReservations();
            closeOffcanvas("desktopMenu");
            closeOffcanvas("mobileMenu");
        });
    });
}