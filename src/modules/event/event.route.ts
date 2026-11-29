import { Router } from "express";
import { getRepoFromDB } from "./event.controller";
import verifyToken from "../../middleware/auth";
import authorize from "../../middleware/authorize";


const router = Router()

router.get("/", getRepoFromDB.getAllEvents)
router.get("/:id", getRepoFromDB.getSingleEvents)

router.post(
    "/",
    verifyToken,
    authorize("organizer"),
    getRepoFromDB.createEvent
);
router.patch(
    "/:id",
    verifyToken,
    authorize("organizer"),
    getRepoFromDB.updateEvent
);

router.delete("/:id", verifyToken, authorize("organizer"), getRepoFromDB.deleteEvent)

export const eventRouter = router;
