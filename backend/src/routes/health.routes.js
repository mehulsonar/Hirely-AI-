import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hirely AI API is running successfully!",
        environment: process.env.NODE_ENV,
        timeStamp: new Date().toISOString(),
    });
});

export default router;