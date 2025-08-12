import { getUser } from "./user/function.js";
import { setMenu } from "./utils/menu.js";
import { getRoomsNumber } from "./rooms/function.js";
import { getReservationsNumber, getTodayReservationsNumber } from "./reservations/function.js";
import { goRooms } from "./rooms/go-rooms.js";

getUser();

setMenu();

getRoomsNumber();

getReservationsNumber();

getTodayReservationsNumber();

goRooms();