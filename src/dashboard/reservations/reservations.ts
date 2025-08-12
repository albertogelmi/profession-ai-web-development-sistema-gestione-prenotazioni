import { Reservation } from "./Reservation.js";
import { ReservationStatus } from "./ReservationStatus.js";
import { plusDays, plusHours, today, } from "../utils/date-time.js";

// Simulate a database with an array of reservations
export const reservations: Reservation[] = [
    {
        id: 1,
        roomId: 2,
        dateStart: plusDays(today(), -1),
        dateEnd: plusDays(plusHours(today(), 2), -1),
        subject: "Sprint planning settimanale",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam, blanditiis rerum eligendi ex excepturi corrupti est facere libero itaque beatae natus deserunt neque consequatur unde repudiandae perspiciatis fugiat iure veritatis minus. Recusandae minima eveniet quasi rem iusto beatae illo doloribus eos cumque porro impedit mollitia ipsam voluptates eum, vitae facilis.",
        status: ReservationStatus.Completed,
        price: 80,
    },
    {
        id: 2,
        roomId: 3,
        dateStart: today(),
        dateEnd: plusHours(today(), 2),
        subject: "Presentazione prodotto Q1 2024",
        description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, est. Obcaecati dolorem inventore consequatur aspernatur, cupiditate quasi autem libero? Nulla.",
        status: ReservationStatus.Confirmed,
        price: 30,
    },
    {
        id: 3,
        roomId: 1,
        dateStart: plusDays(today(), 1),
        dateEnd: plusDays(plusHours(today(), 2), 1),
        subject: "Board meeting trimestrale",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex, asperiores?",
        status: ReservationStatus.Pending,
        price: 50,
    }
];