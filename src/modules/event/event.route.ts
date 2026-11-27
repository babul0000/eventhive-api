import { Router } from "express";
import { getAllEvents } from "./event.controller";


const router = Router()

router.get("/", getAllEvents)


export const eventRouter = router;
