import app from "./app/app.js";
import connectDB from "./config/db.config.js";
import authRoutes from "./routes/auth.routes.js";
import roomRoutes from "./routes/room.routes.js";



await connectDB();
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
})