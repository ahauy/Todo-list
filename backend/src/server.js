import express from "express";
import tasksRoutes from "./routes/tasks.Routes.js";
import { connectDB } from "./config/database.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use(cors({ origin: "http://localhost:5173" }));

app.use("/api/tasks", tasksRoutes);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server đang chạy trên cổng ${PORT}`);
    });
  })
  .catch((e) => {
    console.error(e);
  });
