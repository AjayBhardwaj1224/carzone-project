import React, {
    useEffect,
    useState,
    useContext
} from "react";

import {
    useParams,
    useNavigate
} from "react-router-dom";

import API from "../../services/api";

import Navbar from "../../components/Navbar/Navbar";

import styles from "./CarDetails.module.css";

import {
    WishlistContext
} from "../../context/WishlistContext";

export default function CarDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [car, setCar] =
    useState(null);

    const {
        addToWishlist
    } = useContext(WishlistContext);



    /*
    =========================
    CHECK LOGIN + FETCH CAR
    =========================
    */

    useEffect(() => {

        const token =
        localStorage.getItem("token");

        // USER NOT LOGIN

        if (!token) {

            alert(
                "You are not login"
            );

            navigate("/login");

            return;
        }

        const fetchCar = async () => {

            try {

                const res =
                await API.get(
                    `/cars/${id}`
                );

                setCar(res.data);

            } catch (error) {

                console.log(error);
            }
        };

        fetchCar();

    }, [id, navigate]);



    /*
    =========================
    LOADING
    =========================
    */

    if (!car) {

        return (
            <h1>
                Loading...
            </h1>
        );
    }




    /*
    =========================
    START CHAT
    =========================
    */

    const startChat = async () => {

        try {

            await API.post(
                "/chat/create",
                {
                    receiverId:
                    car.owner._id,

                    carId:
                    car._id
                }
            );

            navigate("/chat");

        } catch (error) {

            console.log(error);
        }
    };




    return (

        <>

        <Navbar />

        <div className={styles.container}>

            <img
                src={car.image}
                alt={car.title}
                className={styles.image}
            />



            <div className={styles.details}>

                <h1>
                    {car.title}
                </h1>

                <h2>
                    ₹ {car.price}
                </h2>

                <p>
                    {car.description}
                </p>

                <p>
                    <strong>
                        Brand:
                    </strong>

                    {" "}
                    {car.brand}
                </p>

                <p>
                    <strong>
                        Fuel:
                    </strong>

                    {" "}
                    {car.fuelType}
                </p>

                <p>
                    <strong>
                        Transmission:
                    </strong>

                    {" "}
                    {car.transmission}
                </p>



                <button
                    onClick={() =>
                    addToWishlist(car)}
                >
                    Add To Wishlist
                </button>



                <button
                    onClick={startChat}
                >
                    Chat With Seller
                </button>

            </div>

        </div>

        </>

    );
}