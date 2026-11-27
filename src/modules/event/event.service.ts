
import { getAllEventsFromDB } from "./event.repository";

const getAllEventsFromDBService = async (search?: string) => {
    const result = await getAllEventsFromDB(search);

    return result;
};

export { getAllEventsFromDBService };
