import React, {
    useEffect,
    useState
} from "react";

import API from "../../services/api";

import Navbar from "../../components/Navbar/Navbar";

import styles from "./MyListing.module.css";

import {
    useNavigate
} from "react-router-dom";

export default function MyListings() {

    const navigate = useNavigate();

    const [cars, setCars] =
    useState([]);

    const [loading, setLoading] =
    useState(true);



    /*
    ==============================
    FETCH CARS
    ==============================
    */

    const fetchCars = async () => {

        try {

            const res =
            await API.get(
                "/cars/my/listings"
            );

            setCars(res.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };



    /*
    ==============================
    LOAD DATA
    ==============================
    */

    useEffect(() => {


    }, []);

        fetchCars();



    /*
    ==============================
    DELETE CAR
    ==============================
    */

    const deleteHandler =
    async (id) => {

        const confirmDelete =
        window.confirm(
            "Are you sure you want to delete this car?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(
                `/cars/delete/${id}`
            );

            fetchCars();

        } catch (error) {

            console.log(error);

        }
    };




    /*
    ==============================
    EDIT CAR
    ==============================
    */

    const editHandler = (id) => {

        navigate(`/edit-car/${id}`);
    };




    return (

        <>

        <Navbar />

        <div className={styles.container}>

            <h1>
                My Listings
            </h1>



            {
                loading ? (

                    <h2 className={styles.message}>
                        Loading...
                    </h2>

                ) : cars.length === 0 ? (

                    <h2 className={styles.message}>
                        No Cars Found
                    </h2>

                ) : (

                    <div className={styles.grid}>

                        {
                            cars.map((car)=>(

                                <div
                                    key={car._id}
                                    className={styles.card}
                                >

                                    <img
                                        src={car.image}
                                        alt={car.title}
                                    />

                                    <h2 className={styles.title2}>
                                        {car.title}
                                    </h2>

                                    <p>
                                        ₹ {car.price}
                                    </p>



                                    <div
                                    className={
                                        styles.buttonGroup
                                    }
                                    >

                                        <button

                                            onClick={()=>
                                            deleteHandler(car._id)}

                                            className={
                                                styles.deleteButton
                                            }
                                        >
                                            Delete Add
                                        </button>



                                        <button

                                            onClick={()=>
                                            editHandler(car._id)}

                                            className={
                                                styles.editButton
                                            }
                                        >
                                            Edit Add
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