import app from "./app/app.js";
import connectDB from "./config/db.config.js";
import authRoutes from "./routes/auth.routes.js";
import roomRoutes from "./routes/room.routes.js";
import {createServer} from "node:http";
import {initializeSocket} from "./socket/socket.js";

await connectDB();
const httpServer = createServer(app);
await initializeSocket(httpServer);


app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
})