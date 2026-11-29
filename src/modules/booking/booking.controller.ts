import { NextFunction, Request, Response } from "express";
import {
    createBookingService,
    getMyBookingsService,
    cancelBookingService
} from "./booking.service";

const createBooking = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { event_id, tickets_booked } = req.body;
        const attendee_id = req.user.id;

        const result = await createBookingService({
            event_id,
            tickets_booked,
            attendee_id
        });

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getMyBookings = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
try {
const attendee_id = req.user.id;
const result = await getMyBookingsService(attendee_id);
res.status(200).json({
    success: true,
    message: "My bookings retrieved successfully",
    data: result
});

} catch (error) {
    next(error);
}
};

const cancelBooking = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
try {
const id = String(req.params.id);
const attendee_id = req.user.id;
const result = await cancelBookingService(id, attendee_id);
res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: result
});

} catch (error) {
    next(error);
}
};

export default createBooking;
export {
    getMyBookings,
    cancelBooking
};
