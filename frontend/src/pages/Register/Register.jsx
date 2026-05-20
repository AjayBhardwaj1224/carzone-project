import React, { useState } from "react";

import styles from "./Register.module.css";

import API from "../../services/api";

import {
    useNavigate,
    Link
} from "react-router-dom";

export default function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] =
    useState(false);

    const [error, setError] =
    useState("");

    const [success, setSuccess] =
    useState("");



    const [formData, setFormData] =
    useState({

        firstName: "",

        lastName: "",

        email: "",

        phone: "",

        password: "",

        role: "user"
    });




    /*
    ===============================
    HANDLE INPUT
    ===============================
    */

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value
        });
    };





    /*
    ===============================
    HANDLE SUBMIT
    ===============================
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");

        try {

            setLoading(true);

            await API.post(

                "/auth/register",

                formData
            );

            setSuccess(
                "Registration Successful"
            );

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } catch (error) {

            console.log(error);

            setError(

                error.response?.data?.message ||

                "Registration Failed"
            );

        } finally {

            setLoading(false);
        }
    };




    return (

        <div className={styles.registerPage}>


            <div className={styles.overlay}>


                <form

                    className={styles.form}

                    onSubmit={handleSubmit}
                >

                    <h1>
                        Create Account
                    </h1>

                    <p className={styles.subtitle}>
                        Join CarZone and start
                        buying or selling cars.
                    </p>



                    {
                        error && (

                            <div
                            className={styles.error}
                            >
                                {error}
                            </div>
                        )
                    }



                    {
                        success && (

                            <div
                            className={styles.success}
                            >
                                {success}
                            </div>
                        )
                    }



                    <div className={styles.row}>


                        <input

                            type="text"

                            name="firstName"

                            placeholder="First Name"

                            value={formData.firstName}

                            onChange={handleChange}

                            required
                        />



                        <input

                            type="text"

                            name="lastName"

                            placeholder="Last Name"

                            value={formData.lastName}

                            onChange={handleChange}

                            required
                        />

                    </div>





                    <input

                        type="email"

                        name="email"

                        placeholder="Email Address"

                        value={formData.email}

                        onChange={handleChange}

                        required
                    />





                    <input

                        type="tel"

                        name="phone"

                        placeholder="Phone Number"

                        value={formData.phone}

                        onChange={handleChange}

                        required
                    />





                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        value={formData.password}

                        onChange={handleChange}

                        required
                    />





                    <select

                        name="role"

                        value={formData.role}

                        onChange={handleChange}
                    >

                        <option value="user">
                            User
                        </option>

                        <option value="dealer">
                            Dealer
                        </option>

                    </select>





                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {
                            loading

                            ?

                            "Creating Account..."

                            :

                            "Register"
                        }

                    </button>





                    <div className={styles.loginText}>

                        Already Registered?

                        <Link to="/login">

                            Login

                        </Link>

                    </div>

                </form>

            </div>

        </div>
    );
}