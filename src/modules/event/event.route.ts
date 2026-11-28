import { Router } from "express";
import { getRepoFromDB } from "./event.controller";


const router = Router()

router.get("/", getRepoFromDB.getAllEvents)
router.get("/:id", getRepoFromDB.getSingleEvents)


export const eventRouter = router;
