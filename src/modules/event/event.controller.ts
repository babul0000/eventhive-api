import { NextFunction, Request, Response } from "express";
import { getAllEventsFromDBService } from "./event.service";


const getAllEvents = async(req: Request, res: Response, next: NextFunction) => {

    try {
    const result = await getAllEventsFromDBService(req.query.search as string);

    res.status(200).json({
      success: true,
      message: "Event Retrieved Successfully",
      data: result,
    });
  } catch (error: any) {
next(error);
  }
}
export {getAllEvents};
