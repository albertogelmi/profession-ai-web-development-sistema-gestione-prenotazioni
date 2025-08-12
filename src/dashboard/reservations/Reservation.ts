import { ReservationStatus } from "./ReservationStatus.js";

export interface Reservation {
    readonly id: number;
    roomId: number;
    dateStart: Date;
    dateEnd: Date;
    subject: string;
    description: string;
    status: ReservationStatus;
    price: number;
}