import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
// import errorMiddleware from "./Middleware/errorMiddleeare.js"

// Routers
import messagerouter from "./router/messagerouter.js";
import userrouter from "./router/userrouter.js"
import appointmentrouter from "./router/appointmentrouter.js"

// Database Connection
import dbConnection from "./database/dbConnection.js";

dotenv.config({ path: "./config/config.env" });

const app = express();

// Middlewares
app.use(cors({
  origin: [process.env.Frontend_Url, process.env.Dashboard_Url],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: "/tmp/",
}));

// Test Route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// apis
app.use("/api/v1/message", messagerouter);
app.use("/api/v1/user",userrouter);
app.use("/api/v1/appointment",appointmentrouter)


// DB Connection
dbConnection();

// Error Middleware
// app.use(errorMiddleware);

export default app;
