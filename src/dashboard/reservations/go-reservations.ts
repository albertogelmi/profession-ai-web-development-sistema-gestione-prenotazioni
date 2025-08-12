import { getReservations, setupModalConfirmation } from "./function.js";

// funzione che carica la section delle reservations
export const goReservations = (): void => {
    // configurazione buttons nell'header
    const availableRoomsBtn = document.querySelector<HTMLButtonElement>("#availableRoomsBtn")!;
    availableRoomsBtn.classList.remove("btn-primary", "active", "no-hover");
    availableRoomsBtn.classList.add("btn-outline-light");
    availableRoomsBtn.tabIndex = 0;

    const reservationsBtn = document.querySelector<HTMLButtonElement>("#reservationsBtn")!;
    reservationsBtn.classList.remove("btn-outline-light");
    reservationsBtn.classList.add("btn-primary", "active", "no-hover");
    reservationsBtn.tabIndex = -1;

    const mainContent = document.querySelector<HTMLElement>("main")!;

    // rimuovo la section attualmente in pagina
    const sectionRooms = document.querySelector<HTMLElement>("#section-rooms");
    if (sectionRooms) {
        sectionRooms.remove();
    }
    const sectionReservations = document.querySelector<HTMLElement>("#section-reservations");
    if (sectionReservations) {
        sectionReservations.remove();
    }
    const sectionBooking = document.querySelector<HTMLElement>("#section-booking");
    if (sectionBooking) {
        sectionBooking.remove();
    }

    // aggiungo la nuova section in pagina
    // le reservations sono caricate successivamente
    mainContent.innerHTML += `
        <!-- Reservations -->
        <section id="section-reservations" class="container py-3 py-sm-4" aria-labelledby="reservationsTitle">
            <h2 id="reservationsTitle">Prenotazioni</h2>
            <p class="text-secondary-emphasis mb-responsive">Gestisci le tue prenotazioni</p>

            <div id="availableReservationsDiv" class="row g-3 g-sm-4" role="list">

            </div>
        </section>

        <div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="deleteModalLabel" aria-hidden="true"
            data-bs-backdrop="static" data-bs-keyboard="false">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content text-center">
                    <div class="modal-body">
                        <h5 class="modal-title mb-3" id="deleteModalLabel">Cancellazione prenotazione</h5>
                        <p id="deleteModalInfo" class="text-muted"></p>
                        <p>Sei sicuro di voler cancellare la tua prenotazione?</p>
                        <div class="d-flex justify-content-center gap-2 mt-4">
                            <button type="button" class="btn btn-outline-secondary"
                                data-bs-dismiss="modal">Annulla</button>
                            <button type="button" class="btn btn-danger" id="confirmDeleteBtn"
                                data-reservation-id="">Conferma</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // carico le reservations in pagina
    getReservations();
    // configuro la modale per confermare la cancellazione della reservation X
    setupModalConfirmation();
}