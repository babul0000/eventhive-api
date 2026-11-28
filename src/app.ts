
import express, { Request, Response } from "express";
import errorHandler from "./middleware/errorHandler";
import { eventRouter } from "./modules/event/event.route";
import { authRouter } from "./modules/auth/auth.route";
import { bookingRouter } from "./modules/booking/booking.route";




const app = express();

// Middleware
app.use(express.json());
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/bookings", bookingRouter);

// Home Route
app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "EventHive API is running",
    });
});

// 404 Not Found Middleware
app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

app.use(errorHandler);

export default app;
