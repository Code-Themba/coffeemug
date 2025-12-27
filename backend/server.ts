import express from "express";
import connectDB from "./config/dbConfig.ts";
import dotenv from "dotenv";
import router from "./routes/userRoute.ts";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(express.json());
app.use("/api/users", router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
