import { Router } from "express";
import verifyToken from "../../middleware/auth";
import createBooking, {
    cancelBooking,
    getMyBookings
} from "./booking.controller";

const router = Router();

router.post("/", verifyToken, createBooking);

router.get("/", verifyToken, getMyBookings);

router.patch("/:id/cancel", verifyToken, cancelBooking);
export const bookingRouter = router;
