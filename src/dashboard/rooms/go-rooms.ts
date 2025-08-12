import { getRooms } from "./function.js";

// funzione che carica la section delle reservations
export const goRooms = (): void => {
    // configurazione buttons nell'header
    const availableRoomsBtn = document.querySelector<HTMLButtonElement>("#availableRoomsBtn")!;
    availableRoomsBtn.classList.remove("btn-outline-light");
    availableRoomsBtn.classList.add("btn-primary", "active", "no-hover");
    availableRoomsBtn.tabIndex = -1;

    const reservationsBtn = document.querySelector<HTMLButtonElement>("#reservationsBtn")!;
    reservationsBtn.classList.remove("btn-primary", "active", "no-hover");
    reservationsBtn.classList.add("btn-outline-light");
    reservationsBtn.tabIndex = 0;

    const mainContent = document.querySelector<HTMLElement>("main")!;

    // rimuovo la section attualmente in pagina
    const sectionReservations = document.querySelector<HTMLElement>("#section-reservations");
    if (sectionReservations) {
        sectionReservations.remove();
    }
    const sectionRooms = document.querySelector<HTMLElement>("#section-rooms");
    if (sectionRooms) {
        sectionRooms.remove();
    }
    const sectionBooking = document.querySelector<HTMLElement>("#section-booking");
    if (sectionBooking) {
        sectionBooking.remove();
    }

    // aggiungo la nuova section in pagina
    // le rooms sono caricate successivamente
    mainContent.innerHTML += `
        <!-- Rooms -->
        <section id="section-rooms" class="container py-3 py-sm-4" aria-labelledby="roomsTitle">
            <h2 id="roomsTitle">Sale Disponibili</h2>
            <p class="text-secondary-emphasis mb-responsive">Seleziona una sala per procedere con la prenotazione</p>

            <div id="availableRoomsDiv" class="row g-3 g-sm-4">

            </div>
        </section>
    `;

    // carico le rooms in pagina
    getRooms();
}