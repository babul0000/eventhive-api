import AppError from "../../utils/AppError";
import { getSingleEventFromDB } from "../event/event.repository";
import createBookingIntoDB, {
    getMyBookingsFromDB,
    getSingleBookingFromDB,
    cancelBookingIntoDB
} from "./booking.repository";

type CreateBookingPayload = {
    event_id: number;
    tickets_booked: number;
    attendee_id: number;
};

const createBookingService = async (payload: CreateBookingPayload) => {

    if (!Number.isInteger(payload.tickets_booked) || payload.tickets_booked <= 0) {
        throw new AppError("Tickets booked must be a positive integer", 400);
    }

    const event = await getSingleEventFromDB(String(payload.event_id));

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    if (event.organizer_id === payload.attendee_id) {
        throw new AppError("You cannot book your own event", 403);
    }

    if (new Date(event.date) < new Date()) {
        throw new AppError("Event date has already passed", 400);
    }

    if (event.available_seats < payload.tickets_booked) {
        throw new AppError("Not enough available seats", 400);
    }

    const total_price = Number(event.price) * payload.tickets_booked;

    const result = await createBookingIntoDB({
        ...payload,
        total_price
    });

    return result;
};

const getMyBookingsService = async (attendee_id: number) => {
const result = await getMyBookingsFromDB(attendee_id);

return result;
};

const cancelBookingService = async (
    id: string,
    attendee_id: number
) => {
    const booking = await getSingleBookingFromDB(id);

    if (!booking) {
        throw new AppError("Booking not found", 404);
    }

    if (booking.attendee_id !== attendee_id) {
        throw new AppError("You are not allowed to cancel this booking", 403);
    }

    if (booking.status === "cancelled") {
        throw new AppError("Booking is already cancelled", 409);
    }

    if (new Date(booking.event_date) < new Date()) {
        throw new AppError("Cannot cancel booking after event date", 400);
    }

    const result = await cancelBookingIntoDB(id);

    return result;
};

export {
    createBookingService,
    getMyBookingsService,
    cancelBookingService
};
