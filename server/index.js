import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './database/db.js';
import userRoute from './routes/user.route.js';
import courseRoute from './routes/course.route.js';
import mediaRoute from './routes/media.route.js';
import purchasecourseRoute from './routes/purchaseCourse.route.js';
import  courseProgressRoute from "./routes/courseProgress.route.js";

dotenv.config();

//call database connection
connectDB();

const app = express();

const PORT = process.env.PORT || 3000;

//default middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] // Explicitly allow PATCH
}));

app.options("*", cors()); // Handle preflight requests


//apis
app.use("/api/v1/media", mediaRoute);
app.use("/api/v1/user",userRoute);
app.use("/api/v1/course",courseRoute);
app.use("/api/v1/purchase",purchasecourseRoute);
app.use("/api/v1/progress", courseProgressRoute);

app.get("/home", (_, res) => {
    res.status(200).json({
        success: true,
        message: "Hello from backend server"
    });
});

app.listen (PORT, () => {
    console.log(`Server listen at port ${PORT}`);
});
