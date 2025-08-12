import { rooms } from "../rooms/rooms.js";
import { capitalize, formattedDate, formattedHours, today } from "../utils/date-time.js";
import { sortReservations } from "../utils/sort.js";
import { Reservation } from "./Reservation.js";
import { reservations } from "./reservations.js";
import { ReservationStatus } from "./ReservationStatus.js";

declare const bootstrap: any;

export const getReservationsNumber = (): void => {
    // recupero tutti gli oggetti html con classe reservationCount
    const reservationCountElements = document.querySelectorAll<HTMLElement>(".reservationCount");
    // per ciascuno setto il textContent con il numero delle reservations
    reservationCountElements.forEach(el => {
        el.textContent = reservations.filter(res =>
            res.status === ReservationStatus.Confirmed || res.status === ReservationStatus.Pending
        ).length.toString();
    });
}

export const getTodayReservationsNumber = (): void => {
    const todayString = formattedDate.format(today());

    // recupero tutti gli oggetti html con classe todayCount
    const todayCountElements = document.querySelectorAll<HTMLElement>(".todayCount");
    // per ciascuno setto il textContent con il numero delle reservations in data odierna
    todayCountElements.forEach(el => {
        el.textContent = reservations.filter(res =>
            (res.status === ReservationStatus.Confirmed || res.status === ReservationStatus.Pending) &&
            formattedDate.format(res.dateStart) === todayString
        ).length.toString();
    });
}

// switch-case like per selezionare lo stile del badge in base allo stato della reservation
const getBadgeColorClass = (status: ReservationStatus): string => {
    const badgeClasses: Record<ReservationStatus, string> = {
        [ReservationStatus.Confirmed]: "text-bg-primary",
        [ReservationStatus.Pending]: "text-bg-warning",
        [ReservationStatus.Completed]: "text-bg-success",
        [ReservationStatus.Cancelled]: "text-bg-danger",
        [ReservationStatus.Expired]: "text-bg-secondary",
    };

    return badgeClasses[status] ?? "bg-light text-dark"
};

// funzione di cancel reservation, invocata con click sul button di cancellazione, che apre la modale per chiedere conferma dell'operazione
const cancelReservation = (button: HTMLButtonElement): void => {
    // recupero l'id della reservation dal campo data-reservation-id del button che è stato cliccato
    const reservationId = button.dataset.reservationId;
    if (!reservationId) throw new Error("Reservation ID not available");

    // recupero la reservation a partire dal suo id
    const reservation = reservations.find(res => res.id.toString() === reservationId);
    if (!reservation) throw new Error("Reservation not found");

    const modalElement = document.querySelector<HTMLDivElement>("#deleteModal")!;
    const modalInfo = modalElement.querySelector<HTMLParagraphElement>("#deleteModalInfo")!;
    const confirmButton = modalElement.querySelector<HTMLButtonElement>("#confirmDeleteBtn")!;

    // setto i dati della reservation nella modale di conferma cancellazione
    modalInfo.innerHTML = `${rooms.find(r => r.id === reservation.roomId)?.name}<br>${capitalize(formattedDate.format(reservation.dateStart))}`;

    // setto l'id della reservation nel button di conferma
    confirmButton.dataset.reservationId = reservationId;

    // mostro la modale
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
};

// funzione per recuperare le reservations e mostrarle in pagina
export const getReservations = (): void => {
    const availableReservationsDiv = document.querySelector<HTMLDivElement>("#availableReservationsDiv");
    if (!availableReservationsDiv) throw new Error("availableReservationsDiv not found");

    let html = "";

    // chiamata al BE per recuperare le reservations
    // TODO: implementare la chiamata al backend
    // reservations rappresenta l'array delle prenotazioni recuperate dal BE

    // aggiungo in pagina tutte le reservations recuperate dal BE
    sortReservations(reservations).forEach((reservation: Reservation): void => {
        const { id, roomId, dateStart, dateEnd, subject, description, status, price } = reservation;
        const roomName = rooms.find(room => room.id === roomId)?.name;
        const badgeColorClass = getBadgeColorClass(status);

        html += `
            <div class="col-12" role="listitem">
                <div class="card text-bg-light shadow-lg" data-bs-theme="light">
                    <div class="card-body d-flex flex-column flex-lg-row justify-content-between">
                        <div class="col-12 col-lg-4">
                            <h3 class="card-title h5">${roomName}</h3>
                            <p class="h6 text-muted mb-2">${capitalize(formattedDate.format(dateStart))}</p>
                            <p class="card-text mb-3"><i class="bi bi-clock" aria-hidden="true"></i> 
                            ${formattedHours.format(dateStart)} - ${formattedHours.format(dateEnd)}</p>
                            <p class="card-text mb-3 mb-lg-0"><i class="bi bi-bullseye" aria-hidden="true"></i>
                                ${subject}</p>
                        </div>
                        <div class="col-12 col-lg-4">
                            <label class="form-label fw-semibold mb-1">Descrizione:</label>
                            <p class="card-text mb-3 mb-lg-0">${description}</p>
                        </div>
                        <div class="text-end col-12 col-lg-4 d-lg-flex flex-lg-column justify-content-between">
                            <dl class="mb-0">
                                <dt class="visually-hidden">Stato prenotazione</dt>
                                <dd>
                                    <span class="badge ${badgeColorClass}" aria-label="Stato: ${status}">${status}</span>
                                </dd>

                                <dt class="visually-hidden">Prezzo</dt>
                                <dd>
                                    <h4 class="fw-bold" aria-label="Prezzo: ${price} euro">€${price}</h4>
                                </dd>
                            </dl>

                            ${(status === ReservationStatus.Confirmed || status === ReservationStatus.Pending) ? `
                                <div data-action="cancel-reservation-div">
                                    <button class="btn btn-danger btn-sm" data-action="cancel-reservation" data-reservation-id="${id}"
                                        aria-label="Annulla prenotazione ${roomName}, ${capitalize(formattedDate.format(dateStart))}, 
                                        ${formattedHours.format(dateStart)} - ${formattedHours.format(dateEnd)}, ${subject}">
                                        <i class="bi bi-trash" aria-hidden="true"></i> Annulla Prenotazione
                                    </button>
                                </div>
                            ` : ""}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    availableReservationsDiv.innerHTML = html;

    // aggiungo i listener a tutti i button di cancel reservation
    // recupero tutti i cancel-reservation button appena aggiunti in pagina
    const cancelButtons = availableReservationsDiv.querySelectorAll<HTMLButtonElement>('[data-action="cancel-reservation"]');

    // aggiungo a ciascun cancel-reservation button il listener per aprire la modale di conferma cancellazione
    cancelButtons.forEach(button => {
        button.addEventListener("click", () => cancelReservation(button));
    });
}

// funzione per confermare la cancellazione della reservation X
export const setupModalConfirmation = (): void => {
    // recupero il button di conferma dentro la modale
    const confirmButton = document.querySelector<HTMLButtonElement>("#confirmDeleteBtn");
    if (!confirmButton) return;

    // aggiungo il listener al button di conferma
    confirmButton.addEventListener("click", () => {
        // recupero l'id della reservation dal campo data-reservation-id del button
        const reservationId = confirmButton.dataset.reservationId;
        if (!reservationId) return;

        // recupero la reservation
        const reservation = reservations.find(r => r.id.toString() === reservationId);
        if (reservation) {
            // setto la reservation in stato Cancelled
            reservation.status = ReservationStatus.Cancelled;
        }

        // aggiorno il numero delle reservations
        getReservationsNumber();
        // aggiorno il numero delle reservations odierne
        getTodayReservationsNumber();
        // recupero le reservations e le rimetto in pagina per avere i dati aggiornati
        getReservations();

        // chiudo la modale di conferma
        const modalElement = document.querySelector<HTMLDivElement>("#deleteModal")!;
        const modal = bootstrap.Modal.getInstance(modalElement);
        modal.hide();
    });
};
