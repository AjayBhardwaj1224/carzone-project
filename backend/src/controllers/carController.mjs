import Car from "../models/CarModel.mjs";


// ADD CAR

export const addCar = async (req, res) => {
    //     console.log("USER:", req.user);

    // console.log("BODY:", req.body);

    // console.log("FILE:", req.file);

    try {

        const {

            title,
            brand,
            price,
            year,
            fuelType,
            transmission,
            description

        } = req.body;

        const image = req.file?.path;

        const car = await Car.create({

            title,
            brand,
            price,
            year,
            fuelType,
            transmission,
            description,
            image,

            owner: req.user.id

        });

        res.status(201).json(car);

    } catch (error) {

         console.log("ADD CAR ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL CARS

export const getCars = async (req, res) => {

    try {

        const cars = await Car.find()
            .populate("owner");

        res.status(200).json(cars);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// GET SINGLE CAR

export const getSingleCar = async (req, res) => {

    try {

         const car = await Car.findById(req.params.id)
        .populate("owner");

        if (!car) {

            return res.status(404).json({
                message: "Car not found"
            });
        }

        res.status(200).json(car);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
// DELETE CAR
export const deleteCar = async (req, res) => {

    try {

        const car = await Car.findById(req.params.id);

        if (!car) {

            return res.status(404).json({
                message: "Car not found"
            });
        }

        if (car.owner.toString() !== req.user.id) {

            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        await car.deleteOne();

        res.status(200).json({
            message: "Car deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};




// UPDATE CAR
export const updateCar = async (req, res) => {

    try {

        const car = await Car.findById(req.params.id);

        if (!car) {

            return res.status(404).json({
                message: "Car not found"
            });
        }

        if (car.owner.toString() !== req.user.id) {

            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const updatedCar = await Car.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.status(200).json(updatedCar);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};




// MY LISTINGS
export const myListings = async (req, res) => {

    try {

        const cars = await Car.find({

            owner: req.user.id

        });

        res.status(200).json(cars);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};