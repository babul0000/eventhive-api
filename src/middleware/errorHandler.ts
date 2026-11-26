import { NextFunction, Request, Response } from "express";
import { success } from "zod";


const errorHandaler = ((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(`${req.method} ${req.originalUrl} →`, err);
  const status = err.status ?? 404;
  res.status(status).json({
     success: false,
     message: err.message || "internal server error"
    });
});

export default errorHandaler;
