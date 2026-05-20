import dotenv from 'dotenv';
import express from "express";

import mongoose from "mongoose";

import cors from "cors";

import { mongoURI, port } from "./config.mjs";

import authRoutes from "./src/routes/authRoutes.mjs";

import carRoutes from "./src/routes/carRoutes.mjs";

import chatRoutes from "./src/routes/chatRoutes.mjs";

dotenv.config();

const app = express();


// MIDDLEWARES

app.use(cors());

app.use(express.json());


// DATABASE CONNECTION

mongoose.connect(mongoURI)

.then(() => {

    console.log("MongoDB Connected");

})

.catch((err) => {

    console.log("Database Error:", err.message);

});


// ROUTES

app.use("/api", authRoutes);

app.use("/api/cars", carRoutes);

app.use("/api/chat", chatRoutes);


// TEST ROUTE

app.get("/", (req, res) => {

    res.send("Backend Running Successfully");

});


// SERVER

app.listen(port || 8080, () => {

    console.log(`Server running on ${port}`);

});