import express from "express";

import {
    addCar,
    getCars,
    getSingleCar,
    deleteCar,
    updateCar,
    myListings
} from "../controllers/carController.mjs";

import authMiddleware from "../middleware/authMiddleware.mjs";

import upload from "../middleware/uploadMiddleware.mjs";

const router = express.Router();



// ADD CAR
router.post(
    "/add",
    authMiddleware,
    upload.single("image"),
    addCar
);



// GET ALL CARS
router.get("/", getCars);



// SINGLE CAR
router.get("/:id", getSingleCar);



// DELETE CAR
router.delete(
    "/delete/:id",
    authMiddleware,
    deleteCar
);



// UPDATE CAR
router.put(
    "/update/:id",
    authMiddleware,
    updateCar
);



// MY LISTINGS
router.get(
    "/my/listings",
    authMiddleware,
    myListings
);

export default router;