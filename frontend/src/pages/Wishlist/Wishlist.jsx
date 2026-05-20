import React, {
    useContext
} from "react";

import {
    useNavigate
} from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";

import {
    WishlistContext
} from "../../context/WishlistContext";

import styles from "./Wishlist.module.css";

export default function Wishlist() {

    const navigate = useNavigate();

    const {
        wishlist,
        removeFromWishlist
    } = useContext(WishlistContext);



    /*
    ==========================
    OPEN CAR DETAILS
    ==========================
    */

    const openCarDetails = (id) => {

        navigate(`/car/${id}`);
    };



    return (

        <>

        <Navbar />

        <div className={styles.container}>

            <div className={styles.header}>

                <h1>
                    My Wishlist
                </h1>

                <p>
                    Your saved favourite cars
                </p>

            </div>



            {
                wishlist.length === 0 ? (

                    <div className={styles.emptyBox}>

                        <h2>
                            No Cars Added
                        </h2>

                        <p>
                            Add cars to wishlist
                            to view them here.
                        </p>

                    </div>

                ) : (

                    <div className={styles.grid}>

                        {
                            wishlist.map((car)=>(

                                <div
                                    key={car._id}
                                    className={styles.card}
                                >

                                    <img
                                        src={car.image}
                                        alt={car.title}
                                        className={styles.image}
                                    />



                                    <div className={styles.details}>

                                        <h2>
                                            {car.title}
                                        </h2>

                                        <p className={styles.price}>
                                            ₹ {car.price}
                                        </p>

                                        <p>
                                            {car.brand}
                                        </p>

                                        <p>
                                            {car.fuelType}
                                        </p>

                                    </div>



                                    <div className={styles.buttonGroup}>

                                        <button
                                            className={styles.viewBtn}

                                            onClick={()=>
                                            openCarDetails(car._id)}
                                        >
                                            View Details
                                        </button>



                                        <button
                                            className={styles.removeBtn}

                                            onClick={()=>
                                            removeFromWishlist(car._id)}
                                        >
                                            Remove
                                        </button>

                                    </div>

                                </div>

                            ))
                        }

                    </div>

                )
            }

        </div>

        </>
    );
}