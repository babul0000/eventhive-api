
import express, { Request, Response } from "express";
import errorHandaler from "./middleware/errorHandler";

const app = express();

// Middleware
app.use(express.json());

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

app.use(errorHandaler)

export default app;
