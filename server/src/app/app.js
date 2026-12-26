import express from "express";
import cookieParser from "cookie-parser";
import cors from 'cors'
import config from "../config/config.js";



const app = express();

app.use(cors({
    origin:[
        "http://localhost:5173",
        config.CLIENT_URL
    ].filter(Boolean),
    credentials: true
}))
app.use(cookieParser());
app.use(express.json());

export default app;