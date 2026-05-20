import React, { useState } from "react";

import styles from "./AddCar.module.css";

import API from "../../services/api";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";

export default function AddCar() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",
        brand: "",
        price: "",
        year: "",
        fuelType: "",
        transmission: "",
        description: ""

    });

    const [image, setImage] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

     const [search, setSearch] =
        useState("");


    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data = new FormData();

            data.append("title", formData.title);

            data.append("brand", formData.brand);

            data.append("price", formData.price);

            data.append("year", formData.year);

            data.append("fuelType", formData.fuelType);

            data.append("transmission", formData.transmission);

            data.append("description", formData.description);

            data.append("image", image);

            await API.post(

                "/cars/add",

                data,

                {

                    headers: {

                        "Content-Type":
                        "multipart/form-data"

                    }

                }

            );

            navigate("/");

        } catch (error) {

            console.log(error);

            setError(

                error.response?.data?.message ||

                "Something went wrong"

            );

        } finally {

            setLoading(false);

        }

    };



    return (

        <>
        
<Navbar
    search={search}
    setSearch={setSearch}
/>
        <div className={styles.container}>

            <form
                className={styles.form}
                onSubmit={handleSubmit}
            >

                <h1>Add Your Car</h1>

                {error &&
                <p className={styles.error}>
                    {error}
                </p>}

                <input
                    type="text"
                    name="title"
                    placeholder="Car Title"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="brand"
                    placeholder="Brand"
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="year"
                    placeholder="Year"
                    onChange={handleChange}
                    required
                />

                <select
                    name="fuelType"
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Fuel Type
                    </option>

                    <option value="Petrol">
                        Petrol
                    </option>

                    <option value="Diesel">
                        Diesel
                    </option>

                    <option value="Electric">
                        Electric
                    </option>

                </select>

                <select
                    name="transmission"
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Transmission
                    </option>

                    <option value="Manual">
                        Manual
                    </option>

                    <option value="Automatic">
                        Automatic
                    </option>

                </select>

                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e)=>
                    setImage(e.target.files[0])}
                    required
                />

                <button type="submit">

                    {loading
                    ? "Uploading..."
                    : "Add Car"}

                </button>
                

            </form>

        </div>

        </>

    );
}