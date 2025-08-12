import { goReservations } from "../reservations/go-reservations.js";
import { Reservation } from "../reservations/Reservation.js";
import { reservations } from "../reservations/reservations.js";
import { ReservationStatus } from "../reservations/ReservationStatus.js";
import { rooms } from "../rooms/rooms.js";
import { formatDateForInput } from "../utils/date-time.js";

declare const bootstrap: any;

const START_HOUR: number = 8;

function formatDateIT(date: Date): string {
    return date.toLocaleDateString("it-IT", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
}

// aggiorna il titolo della modale
function updateModalDateLabel(modalLabel: HTMLHeadingElement, bookingDate: Date): void {
    modalLabel.textContent = formatDateIT(bookingDate);
}

// recupera la disponibilità oraria relativa alla sala indicata e al giorno indicato
function getAvailabilityForDate(idRoom: string, targetDate: Date): boolean[] {
    // 12 slot: 8:00 → 20:00
    const slots = Array(12).fill(true);

    // normalizza targetDate a mezzanotte
    const targetDay = new Date(targetDate);
    targetDay.setHours(0, 0, 0, 0);

    // chiamata al BE per recuperare le reservations
    // TODO: implementare la chiamata al backend
    // reservations rappresenta l'array delle prenotazioni recuperate dal BE

    // pre-filtra soltanto le prenotazioni della sala idRoom e del giorno targetDate
    const dayReservations = reservations.filter(res => {
        // se la reservation è in stato Cancelled passo alla successiva
        if (res.status === ReservationStatus.Cancelled) return false;

        const start = new Date(res.dateStart);
        return (
            res.roomId.toString() === idRoom &&
            start.getFullYear() === targetDay.getFullYear() &&
            start.getMonth() === targetDay.getMonth() &&
            start.getDate() === targetDay.getDate()
        );
    });

    // segna gli slot occupati
    dayReservations.forEach(res => {
        const start = new Date(res.dateStart);
        const end = new Date(res.dateEnd);

        // setto gli slot in stato occupato
        for (let h = start.getHours(); h < end.getHours(); h++) {
            const slotIndex = h - START_HOUR;
            if (slotIndex >= 0 && slotIndex < slots.length) {
                slots[slotIndex] = false; // occupato
            }
        }
    });

    return slots;
}

function clearSelection(slotElements: HTMLButtonElement[]): void {
    slotElements.forEach(s => {
        s.classList.remove("selected", "btn-success");
        s.setAttribute("aria-pressed", "false");
    });
}

function updateSelection(slotElements: HTMLButtonElement[], a: number, b: number): void {
    const [from, to] = a <= b ? [a, b] : [b, a];
    for (let i = 0; i < slotElements.length; i++) {
        const el = slotElements[i];
        if (i >= from && i <= to && el.classList.contains("free")) {
            el.classList.add("selected", "btn-success");
            el.setAttribute("aria-pressed", "true");
        } else {
            el.classList.remove("selected", "btn-success");
            if (el.classList.contains("free")) el.setAttribute("aria-pressed", "false");
        }
    }
}

function renderSelectedTime(
    selectedTimeDiv: HTMLDivElement,
    bookingDateInput: HTMLInputElement,
    bookingDate: Date,
    a: number,
    b: number
): void {
    if (a < 0 || b < 0) {
        selectedTimeDiv.textContent = "—:— → —:—";
        bookingDateInput.value = formatDateForInput(bookingDate);
        return;
    }
    const [from, to] = a <= b ? [a, b] : [b, a];
    const start = START_HOUR + from;
    const end = START_HOUR + 1 + to;
    selectedTimeDiv.textContent = `${String(start).padStart(2, "0")}:00 → ${String(end).padStart(2, "0")}:00`;
    bookingDateInput.value = formatDateForInput(bookingDate);
}

// gestione dello schedule orario
function renderSchedule(idRoom: string, bookingDate: Date, selectedTimeDiv: HTMLDivElement, bookingDateInput: HTMLInputElement) {
    // div all'interno della modale contenente lo schedule orario
    const scheduleList = document.querySelector<HTMLDivElement>("#schedule-list")!;

    scheduleList.innerHTML = "";

    // recupero la disponibilità oraria nel giorno bookingDate
    const availability: boolean[] = getAvailabilityForDate(idRoom, bookingDate);

    // slot buttons
    const slotElements: HTMLButtonElement[] = new Array();

    const now = new Date();
    const isToday = bookingDate.getFullYear() === now.getFullYear() &&
        bookingDate.getMonth() === now.getMonth() &&
        bookingDate.getDate() === now.getDate();
    const currentHour = now.getHours();

    // genero lo schedule orario
    for (let i = 0; i < availability.length; i++) {
        const row = document.createElement("div");
        row.className = "d-flex gap-3 mb-1";

        // orario inizio
        const startTime = document.createElement("div");
        startTime.className = "text-end";
        startTime.textContent = `${String(START_HOUR + i).padStart(2, "0")}:00`;
        row.appendChild(startTime);

        // slot button
        const slot = document.createElement("button");
        slot.type = "button";
        slot.role = "button";
        slot.id = `slot-${i}`;
        slot.setAttribute("aria-controls", "selectedTime");
        slot.setAttribute("aria-pressed", "false");
        slot.setAttribute("aria-label", `${String(START_HOUR + i).padStart(2, "0")}:00-${String(START_HOUR + 1 + i).padStart(2, "0")}:00, ${availability[i] ? "libero" : "occupato"}`);
        slot.className = `slot btn btn-sm px-2 py-1 ${availability[i] ? "btn-outline-success free" : "btn-outline-danger booked"}`;
        slot.style.margin = "0";
        slot.style.width = "80px";
        slot.textContent = availability[i] ? "Libero" : "Occupato";

        if (isToday && START_HOUR + i < currentHour) {
            slot.disabled = true;
            slot.classList.remove("btn-outline-success", "free", "btn-outline-danger", "booked");
            slot.classList.add("btn-outline-secondary");
            slot.textContent = "Trascorso";
        } else {
            slot.disabled = !availability[i];
        }

        row.appendChild(slot);

        // orario fine
        const endTime = document.createElement("div");
        endTime.className = "text-start";
        endTime.textContent = `${String(START_HOUR + 1 + i).padStart(2, "0")}:00`;
        row.appendChild(endTime);

        scheduleList.appendChild(row);

        slotElements.push(slot);
    }

    let startIdx: number = -1;
    let endIdx: number = -1;

    // utility locale per iniziare una nuova selezione
    function startNewSelection(idx: number): void {
        startIdx = idx;
        endIdx = -1;
        clearSelection(slotElements);
        updateSelection(slotElements, startIdx, startIdx);
        renderSelectedTime(selectedTimeDiv, bookingDateInput, bookingDate, startIdx, startIdx);
    }

    // aggiungo i listeners agli slot buttons
    slotElements.forEach((slot: HTMLButtonElement, idx: number): void => {
        if (slot.disabled) return;

        slot.onclick = () => {
            // nessuna selezione ancora avviata
            if (startIdx < 0) {
                startNewSelection(idx);
                return;
            }

            // start impostato ma end non ancora
            if (endIdx < 0) {
                // clic sullo stesso slot: deseleziona tutto
                if (idx === startIdx) {
                    startIdx = -1;
                    endIdx = -1;
                    clearSelection(slotElements);
                    renderSelectedTime(selectedTimeDiv, bookingDateInput, bookingDate, -1, -1);
                    return;
                }

                endIdx = idx;
                const from = Math.min(startIdx, endIdx);
                const to = Math.max(startIdx, endIdx);

                // se il range contiene slot "booked", ricomincio la selezione da qui
                const hasBooked = slotElements.slice(from, to + 1).some(s => s.classList.contains("booked"));
                if (hasBooked) {
                    startNewSelection(idx);
                } else {
                    clearSelection(slotElements);
                    updateSelection(slotElements, startIdx, endIdx);
                    renderSelectedTime(selectedTimeDiv, bookingDateInput, bookingDate, startIdx, endIdx);
                }
                return;
            }

            // se esisteva già un range (start + end), ricomincio da qui
            startNewSelection(idx);
        };
    });
}

// apre la modale
function openModal(
    bookingDateInput: HTMLInputElement,
    idRoom: string,
    bookingDate: Date,
    selectedTimeDiv: HTMLDivElement,
    modalLabel: HTMLHeadingElement,
    modalOrario: any
) {
    // recupero la data prenotazione dal form
    const val = bookingDateInput.value;
    // se è presente...
    if (val) {
        const d = new Date(val);
        // ...e rappresenta una Date
        if (!isNaN(d.getTime()))
            // la sostituisco a bookingDate
            d.setHours(0, 0, 0, 0);
        bookingDate = d;
    }

    selectedTimeDiv.setAttribute("aria-expanded", "true");
    // aggiorno il titolo della modale
    updateModalDateLabel(modalLabel, bookingDate);
    // aggiorno la gestione dello schedule orario
    renderSchedule(idRoom, bookingDate, selectedTimeDiv, bookingDateInput);
    // mostro la modale
    modalOrario.show();
};

// gestisce la pagina di booking: gestione della disponibilità per giorno/ora della stanza con id idRoom
export const manageBookingPage = (idRoom: string): void => {
    // input form data prenotazione
    const bookingDateInput = document.querySelector<HTMLInputElement>("#bookingDate")!;

    // form div contenente l'orario selezionato
    const selectedTimeDiv = document.querySelector<HTMLDivElement>("#selectedTime")!;

    // modale di selezione dell'orario
    const modalOrarioDiv = document.querySelector<HTMLDivElement>("#modalOrario")!;
    const modalOrario = new bootstrap.Modal(modalOrarioDiv);
    // title modale di selezione dell'orario
    const modalLabel = document.querySelector<HTMLHeadingElement>("#modalOrarioLabel")!;
    // button previous day
    const prevDayBtn = document.querySelector<HTMLButtonElement>("#prevDayBtn")!;
    // button next day
    const nextDayBtn = document.querySelector<HTMLButtonElement>("#nextDayBtn")!;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // data prenotazione
    let bookingDate = new Date();
    bookingDate.setHours(0, 0, 0, 0);

    function setBookingDate(newDate: Date): void {
        newDate.setHours(0, 0, 0, 0);

        // correzione se data < oggi
        if (newDate < today) {
            newDate = new Date(today);
        }

        bookingDate = newDate;

        // aggiorna input
        bookingDateInput.value = formatDateForInput(bookingDate);

        // aggiorno il titolo della modale
        updateModalDateLabel(modalLabel, bookingDate);
        // aggiorno la gestione dello schedule orario
        renderSchedule(idRoom, bookingDate, selectedTimeDiv, bookingDateInput);
        // aggiorno lo stato del button
        updatePrevDayBtnState(bookingDate);
    }

    function updatePrevDayBtnState(currentDate: Date): void {
        prevDayBtn.disabled = currentDate <= today;
    }

    prevDayBtn.onclick = (): void => {
        const newDate = new Date(bookingDate);
        newDate.setDate(newDate.getDate() - 1);
        setBookingDate(newDate);
    };

    nextDayBtn.onclick = (): void => {
        const newDate = new Date(bookingDate);
        newDate.setDate(newDate.getDate() + 1);
        setBookingDate(newDate);
    };

    // aggiorno anche nel cambio input data manuale
    bookingDateInput.addEventListener("blur", () => {
        const val = bookingDateInput.value;
        if (val) {
            const d = new Date(val);
            if (!isNaN(d.getTime())) {
                setBookingDate(d);
            }
        }
    });

    // apertura della modale al click
    selectedTimeDiv.style.cursor = "pointer";
    selectedTimeDiv.addEventListener("click", (): void => openModal(bookingDateInput, idRoom, bookingDate, selectedTimeDiv, modalLabel, modalOrario));
    selectedTimeDiv.addEventListener("keydown", (e: KeyboardEvent): void => {
        if (e.key === "Enter" || e.key === " ") openModal(bookingDateInput, idRoom, bookingDate, selectedTimeDiv, modalLabel, modalOrario);
    });

    modalOrarioDiv.addEventListener("hidden.bs.modal", (): void => {
        selectedTimeDiv.setAttribute("aria-expanded", "false");
        selectedTimeDiv.focus();
    });

    // inizializza la pagina con oggi
    setBookingDate(new Date());
}

// effettua la prenotazione
export const makeReservation = (): void => {
    const bookingForm = document.querySelector<HTMLFormElement>("#bookingForm")!;

    // recupero l'id della stanza dal form
    const roomId = bookingForm.dataset.roomId;
    // recupero la data dal form
    const date: Date = new Date((bookingForm.querySelector<HTMLInputElement>("#bookingDate")!).value);
    // recupero la fascia oraria dal form
    const selectedTime: string = (bookingForm.querySelector<HTMLElement>("#selectedTime")!).innerText;
    // recupero l'oggetto dal form
    const purpose: string = (bookingForm.querySelector<HTMLInputElement>("#purpose")!)?.value ?? "";
    // recupero la descrizione dal form
    const description: string = (bookingForm.querySelector<HTMLTextAreaElement>("#description")!)?.value ?? "";

    // chiamata al BE per effettuare la reservation
    // TODO: implementare la chiamata al backend
    // simulo una risposta positiva e genero la reservation
    // (in un contesto reale è il BE che genera la reservation)

    const newReservation: Reservation = {
        id: reservations.length + 1,
        roomId: Number(roomId),
        dateStart: new Date(date.getFullYear(), date.getMonth(), date.getDate(), parseInt(selectedTime.split(" → ")[0].split(":")[0], 10)),
        dateEnd: new Date(date.getFullYear(), date.getMonth(), date.getDate(), parseInt(selectedTime.split(" → ")[1].split(":")[0], 10)),
        subject: purpose,
        description: description,
        status: ReservationStatus.Pending,
        price: (rooms.find(room => room.id === Number(roomId))?.price ?? 0) * (parseInt(selectedTime.split(" → ")[1].split(":")[0], 10) - parseInt(selectedTime.split(" → ")[0].split(":")[0], 10))
    };
    reservations.push(newReservation);

    // mostra la modale di conferma
    const modal = document.querySelector<HTMLDivElement>("#successBookingModal")!;
    const modalInstance = new bootstrap.Modal(modal);

    // in uscita vado alla pagina delle reservations
    modal.addEventListener("hidden.bs.modal", function handler() {
        goReservations();
        modal.removeEventListener("hidden.bs.modal", handler);
    });

    modalInstance.show();
}