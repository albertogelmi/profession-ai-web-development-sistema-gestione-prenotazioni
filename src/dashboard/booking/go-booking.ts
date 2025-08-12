import { rooms } from "../rooms/rooms.js";
import { formatDateForInput } from "../utils/date-time.js";
import { setMenu } from "../utils/menu.js";
import { makeReservation, manageBookingPage } from "./function.js";

// funzione che carica la section di booking
export const goBooking = (idRoom: string): void => {
    // configurazione buttons nell'header
    const availableRoomsBtn = document.querySelector<HTMLButtonElement>("#availableRoomsBtn")!;
    availableRoomsBtn.classList.remove("btn-primary", "active", "no-hover");
    availableRoomsBtn.classList.add("btn-outline-light");
    availableRoomsBtn.tabIndex = 0;

    const reservationsBtn = document.querySelector<HTMLButtonElement>("#reservationsBtn")!;
    reservationsBtn.classList.remove("btn-primary", "active", "no-hover");
    reservationsBtn.classList.add("btn-outline-light");
    reservationsBtn.tabIndex = 0;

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

    // recupero la room da prenotare
    const room = rooms.find((r) => r.id.toString() === idRoom);
    if (!room) throw new Error("Room not found");

    // aggiungo la nuova section in pagina
    mainContent.innerHTML += `
        <!-- Booking -->
        <section id="section-booking" class="container container-max py-3 py-sm-4" aria-labelledby="bookingTitle" data-bs-theme="light">
            <a href="#" data-action="go-rooms" class="btn btn-outline-light btn-back  mb-3">&larr; Torna alle Sale</a>

            <div class="card text-bg-light shadow-lg">
                <div class="card-body">
                    <h2 id="bookingTitle" class="h3 card-title mb-2"><i class="bi bi-calendar2-event me-2"></i>Prenota
                        ${room.name}
                    </h2>
                    <h3 class="h6 text-muted mb-4">Capacità: ${room.capacity} persone • €${room.price}/ora</h3>

                    <!-- form meeting data -->
                    <form id="bookingForm" data-room-id="${room.id}">
                        <div class="row g-3 mb-4">
                            <div class="col-md-6">
                                <label for="bookingDate" class="form-label">Data prenotazione *</label>
                                <input type="date" id="bookingDate" class="form-control" required>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Orario selezionato *</label>
                                <div id="selectedTime" class="form-control" role="button" tabindex="0"
                                    aria-haspopup="dialog" aria-expanded="false">—:— → —:—</div>
                                <!-- Modal hour selection -->
                                <div class="modal fade" id="modalOrario" role="dialog" aria-modal="true"
                                    aria-labelledby="modalOrarioLabel" aria-hidden="true">
                                    <div class="modal-dialog modal-dialog-centered modal-width">
                                        <div class="modal-content text-bg-light">
                                            <div class="modal-header border-0 d-flex flex-column align-items-center">
                                                <div class="d-flex justify-content-between w-100">
                                                    <button type="button" class="btn btn-outline-secondary btn-sm"
                                                        id="prevDayBtn"><i class="bi bi-chevron-left"></i></button>
                                                    <h5 class="modal-title" id="modalOrarioLabel"></h5>
                                                    <button type="button" class="btn btn-outline-secondary btn-sm"
                                                        id="nextDayBtn"><i class="bi bi-chevron-right"></i></button>
                                                </div>
                                                <small class="text-secondary">Seleziona la data</small>
                                            </div>
                                            <div class="modal-body py-0 py-sm-1 py-lg-2 text-center">
                                                <label class="form-label mb-2">Disponibilità oraria</label>
                                                <div class="schedule-container pt-1">
                                                    <div id="schedule-list"
                                                        class="d-flex flex-column align-items-center"></div>
                                                </div>
                                            </div>
                                            <div class="modal-footer d-flex justify-content-center border-0">
                                                <button type="button" class="btn btn-secondary"
                                                    data-bs-dismiss="modal">Chiudi</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label for="purpose" class="form-label">Oggetto della riunione</label>
                                <input type="text" id="purpose" class="form-control"
                                    placeholder="Oggetto della riunione">
                            </div>
                            <div class="col-md-6">
                                <label for="description" class="form-label">Descrizione</label>
                                <textarea id="description" class="form-control" rows="3"
                                    placeholder="Descrivi brevemente lo scopo…"></textarea>
                            </div>
                        </div>

                        <div class="d-flex justify-content-end gap-2">
                            <button type="reset" class="btn btn-outline-secondary" data-action="go-rooms">Annulla</button>
                            <button type="submit" class="btn btn-primary">Conferma Prenotazione</button>
                        </div>
                    </form>
                </div>
            </div>
        </section>

        <div class="modal fade" id="successBookingModal" tabindex="-1" aria-labelledby="successBookingModalLabel"
            aria-hidden="true" data-bs-backdrop="static" data-bs-keyboard="false">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content text-center">
                    <div class="modal-body">
                        <h5 class="modal-title mb-3" id="successBookingModalLabel">Prenotazione presa in carico</h5>
                        <p>La tua prenotazione è stata presa in carico, a breve riceverai un'e-mail di conferma.</p>
                        <button type="button" class="btn btn-primary mt-3" data-bs-dismiss="modal">OK</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    const bookingDateInput = document.querySelector<HTMLInputElement>("#bookingDate")!;

    // imposta min per il date picker
    bookingDateInput.min = formatDateForInput(new Date());

    // ri-setto i menu in quanto ho appena aggiunto in pagina un link e un button con data-action go-rooms
    setMenu();

    // gestisco la pagina di booking
    manageBookingPage(idRoom);

    // aggiungo il listener per il submit del form
    const bookingForm = document.querySelector<HTMLFormElement>("#bookingForm")!;
    bookingForm.addEventListener("submit", (e: Event): void => {
        e.preventDefault();

        // effettuo la prenotazione
        makeReservation();
    });
}