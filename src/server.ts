import app from "./app";
import { initDB, pool } from "./config/db";
import { port } from "./config/env";

const startServer = async () => {
    try {
        await initDB();

        app.listen(port, () => {
            console.log(`EventHive server running on port ${port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        await pool.end();
        process.exit(1);
    }
};

startServer();
