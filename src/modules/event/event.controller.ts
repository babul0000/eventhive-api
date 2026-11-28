import { NextFunction, Request, Response } from "express";
import { createEventIntoDBService, getAllEventsFromDBService, getSingleEventFromDBService } from "./event.service";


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

const getSingleEvents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params;
        const result = await getSingleEventFromDBService(id as string)
        if (!result) {
            return res.status(404).json({
        success: false,
        message: "event not found",
      });
        }
        res.status(200).json({
      success: true,
      message: "user retrieved successfully",
      data: result,
    });
    } catch (error: any) {
    next(error)
  }
}
const createEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const payload = {
            ...req.body,
            organizer_id: req.user.id
        };

        const result = await createEventIntoDBService(payload);

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result
        });
    } catch (error: any) {
        next(error);
    }
};

export const getRepoFromDB = {getAllEvents, getSingleEvents, createEvent};
