import { Reservation } from "../reservations/Reservation.js";
import { ReservationStatus } from "../reservations/ReservationStatus.js";

export function sortReservations(reservations: Reservation[]): Reservation[] {
    return [...reservations].sort((a, b) => {
        const isARelevant = a.status === ReservationStatus.Confirmed || a.status === ReservationStatus.Pending;
        const isBRelevant = b.status === ReservationStatus.Confirmed || b.status === ReservationStatus.Pending;

        // 1. Prima Confirmed e Pending
        if (isARelevant && !isBRelevant) return -1;
        if (!isARelevant && isBRelevant) return 1;

        // 2. Se entrambi sono Confirmed/Pending -> dateEnd crescente
        if (isARelevant && isBRelevant) {
            return new Date(a.dateEnd).getTime() - new Date(b.dateEnd).getTime();
        }

        // 3. Se entrambi NON sono Confirmed/Pending -> dateEnd decrescente
        return new Date(b.dateEnd).getTime() - new Date(a.dateEnd).getTime();
    });
}