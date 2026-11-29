import { NextFunction, Request, Response } from "express";
import { createEventIntoDBService, deleteEventService, getAllEventsFromDBService, getSingleEventFromDBService, updateEventService } from "./event.service";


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

const updateEvent =async (req: Request, res: Response, next: NextFunction) => {
try {
const id = req.params.id as string;
const payload = req.body;
const organizer_id = req.user.id;

const result = await updateEventService(id, payload, organizer_id);
res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: result
});
} catch (error) {
next(error)
}
}

const deleteEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = req.params.id as string;
        const organizer_id = req.user.id;

        await deleteEventService(id, organizer_id);

        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null
        });
    } catch (error) {
        next(error);
    }
};

export const getRepoFromDB = {getAllEvents, getSingleEvents, createEvent, updateEvent, deleteEvent};
