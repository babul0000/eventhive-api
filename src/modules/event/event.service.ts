
import { createEventIntoDB, CreateEventPayload, getAllEventsFromDB, getSingleEventFromDB } from "./event.repository";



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

export { getAllEventsFromDBService, getSingleEventFromDBService, createEventIntoDBService };
