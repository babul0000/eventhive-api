
import AppError from "../../utils/AppError";
import { createEventIntoDB, CreateEventPayload, getAllEventsFromDB, getSingleEventFromDB, UpdateEventPayload, updateEventInDB, deleteEventInDB, checkConfirmedBookings, getConfirmedTicketsCount } from "./event.repository";



const getAllEventsFromDBService = async (search?: string) => {
    const result = await getAllEventsFromDB(search);

    return result;
};

const getSingleEventFromDBService = async (id: string) => {
    const result = await getSingleEventFromDB(id);
    if(!result){
        return null
    }
    return result;
}
const createEventIntoDBService = async(payload: CreateEventPayload) => {
    const result = await createEventIntoDB(payload)
    return result

}


const updateEventService = async (
    id: string,
    payload: Partial<UpdateEventPayload>,
    organizer_id: number
) => {
    const event = await getSingleEventFromDB(id);

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    if (event.organizer_id !== organizer_id) {
        throw new AppError("You are not the owner of this event", 403);
    }

    if (Object.keys(payload).length === 0) {
        throw new AppError(
            "At least one field is required to update",
            400
        );
    }

    if (payload.total_seats !== undefined) {
        const confirmedTickets = await getConfirmedTicketsCount(id);

        if (payload.total_seats < confirmedTickets) {
            throw new AppError(
                "Total seats cannot be less than confirmed booked tickets",
                400
            );
        }
    }

    const result = await updateEventInDB(id, payload);

    return result;
};


const deleteEventService = async (
    id: string,
    organizer_id: number
) => {
    const event = await getSingleEventFromDB(id);

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    if (event.organizer_id !== organizer_id) {
        throw new AppError("You are not the owner of this event", 403);
    }
    const hasBookings = await checkConfirmedBookings(id);

if (hasBookings) {
    throw new AppError(
        "Cannot delete event with confirmed bookings",
        400
    );
}

    const result = await deleteEventInDB(id);

    return result;
};



export { getAllEventsFromDBService, getSingleEventFromDBService, createEventIntoDBService,
    updateEventService,
    deleteEventService
};
