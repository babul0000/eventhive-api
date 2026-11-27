import { ErrorRequestHandler } from "express";
import AppError from "../utils/AppError";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    console.error(`${req.method} ${req.originalUrl} →`, err);

    if (err instanceof AppError) {
         res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
        return
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
};

export default errorHandler;
