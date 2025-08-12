import { rooms } from "./rooms.js";
import { Room } from "./Room.js";
import { goBooking } from "../booking/go-booking.js";

export const getRoomsNumber = (): void => {
    // recupero tutti gli oggetti html con classe roomCount
    const roomCountElements = document.querySelectorAll<HTMLElement>(".roomCount");
    // per ciascuno setto il textContent con il numero delle rooms
    roomCountElements.forEach(el => {
        el.textContent = rooms.length.toString();
    });
}

// funzione per recuperare le rooms e mostrarle in pagina
export const getRooms = (): void => {
    const availableRoomsDiv = document.querySelector<HTMLDivElement>("#availableRoomsDiv");
    if (!availableRoomsDiv) throw new Error("availableRoomsDiv not found");

    let html = "";

    // chiamata al BE per recuperare le rooms
    // TODO: implementare la chiamata al backend
    // rooms rappresenta l'array delle stanze recuperate dal BE

    // aggiungo in pagina tutte le rooms recuperate dal BE
    rooms.forEach((room: Room): void => {
        const { id, name, capacity, description, price, services } = room;

        const servicesHtml = services
            .map(service => `<li class="badge bg-secondary">${service}</li>`)
            .join("");

        html += `
            <div class="col-12 col-sm-6 col-lg-4 col-xxl-3">
                <div class="card card-custom text-bg-light shadow-lg" data-bs-theme="light">
                    <div class="card-body d-flex flex-column">
                        <h3 class="card-title h5">${name}</h3>
                        <h4 class="h6 text-muted mb-2">
                            Capacità: ${capacity} persone
                        </h4>
                        <p class="card-text">${description}</p>
                        <ul class="room-features mb-2" aria-label="Servizi ${name}">
                            ${servicesHtml}
                        </ul>
                        <div class="mt-auto d-flex justify-content-between align-items-center">
                            <strong>€${price}/h</strong>
                            <button
                                type="button"
                                data-action="book-room"
                                data-room-id="${id}"
                                aria-label="Prenota ${name}, ${capacity} persone, €${price}/h"
                                class="btn btn-outline-primary btn-sm"
                            >
                                <i class="bi bi-calendar3 me-2"></i>Prenota
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    availableRoomsDiv.innerHTML = html;

    // aggiungo i listener a tutti i button di booking

    // recupero tutti i book-room button appena aggiunti in pagina
    const bookButtons = availableRoomsDiv.querySelectorAll<HTMLButtonElement>('[data-action="book-room"]');
    // aggiungo a ciascun book-room button il listener per caricare la section di booking
    bookButtons.forEach(button => {
        button.addEventListener("click", () => {
            const roomId = button.dataset.roomId;
            if (!roomId) throw new Error("Room ID not available");

            // carico la section di booking
            goBooking(roomId);
        });
    });
}