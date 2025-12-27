import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./config/dbConfig.ts";
import userRouter from "./routes/userRoute.ts";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(cookieParser());
app.use(express.json());
app.use("/api/v1/users", userRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
