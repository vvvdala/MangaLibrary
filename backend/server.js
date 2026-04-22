import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { setupDb } from "./db_setup.js";
import router from "./router/index.js";
import errorMiddleware from "./middlewares/error-middleware.js";
import passport from "passport";
import "./config/passport.js";

dotenv.config();
setupDb();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(passport.initialize());
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  })
);
app.use("/api", router);
app.use(errorMiddleware);

async function start() {
  try {
    app.listen(PORT, () => console.log(`Server listening on port = ${PORT}`));
  } catch (error) {
    console.log(error);
  }
}

start();
