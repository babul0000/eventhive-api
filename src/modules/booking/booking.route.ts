import { Router } from "express";
import verifyToken from "../../middleware/auth";
import authorize from "../../middleware/authorize";

const router = Router();

router.get("/", verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication successful",
        user: req.user,
    });
});

router.get(
    "/test-organizer",
    verifyToken,
    authorize("organizer"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Organizer access granted",
            user: req.user,
        });
    }
);

export const bookingRouter = router;
