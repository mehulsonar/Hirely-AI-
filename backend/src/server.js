import dotenv from "dotenv";

dotenv.config();

const { default: app } = await import("./app.js");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`Hirely AI is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
});

process.on("SIGTERM", () => {
    console.log("SIGTERM recieved. Closing server...");

    server.close(() => {
        console.log("Server closed successfully");
        process.exit(0);
    });
});