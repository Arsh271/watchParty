import app from "./app/app.js";
import connectDB from "./config/db.config.js";
import authRoutes from "./routes/auth.routes.js";
import roomRoutes from "./routes/room.routes.js";
import {createServer} from "node:http";
import {initializeSocket} from "./socket/socket.js";
import config from "./config/config.js";

const startServer = async () => {
  try {
    await connectDB();

    app.use("/api/auth", authRoutes);
    app.use("/api/rooms", roomRoutes);

    const httpServer = createServer(app);

    const io = await initializeSocket(httpServer);

    app.set("io",io);


    httpServer.listen(config.PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${config.PORT}`);
    });

  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();