import mongoose from "mongoose";

const carSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    brand: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    year: {
        type: Number,
        required: true
    },

    fuelType: {
        type: String,
        required: true
    },

    transmission: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    image: {
        type: String
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

const Car = mongoose.model("Car", carSchema);

export default Car;