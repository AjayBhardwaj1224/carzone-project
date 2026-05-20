import React, { useState } from "react";

import styles from "./Login.module.css";

import API from "../../services/api";

import {
    Link,
    useNavigate
} from "react-router-dom";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] =
    useState("");

    const [password, setPassword] =
    useState("");

    const [error, setError] =
    useState("");

    const [loading, setLoading] =
    useState(false);




    /*
    ==============================
    LOGIN HANDLER
    ==============================
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            setLoading(true);

            const res = await API.post(

                "/auth/login",

                {
                    email,
                    password
                }
            );



            // SAVE TOKEN

            localStorage.setItem(

                "token",

                res.data.token
            );



            // SAVE USER

            localStorage.setItem(

                "user",

                JSON.stringify(
                    res.data.user
                )
            );



            navigate("/");

        } catch (error) {

            console.log(error);

            setError(

                error.response?.data?.message ||

                "Login Failed"
            );

        } finally {

            setLoading(false);
        }
    };




    return (

        <div className={styles.loginPage}>


            <div className={styles.overlay}>


                <form

                    className={styles.form}

                    onSubmit={handleSubmit}
                >

                    <h1>
                        Welcome Back
                    </h1>

                    <p className={styles.subtitle}>

                        Login to continue buying
                        and selling cars.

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




                    {/* EMAIL */}

                    <input

                        type="email"

                        placeholder="Enter Email"

                        value={email}

                        onChange={(e)=>
                        setEmail(
                            e.target.value
                        )}

                        required
                    />




                    {/* PASSWORD */}

                    <input

                        type="password"

                        placeholder="Enter Password"

                        value={password}

                        onChange={(e)=>
                        setPassword(
                            e.target.value
                        )}

                        required
                    />





                    {/* BUTTON */}

                    <button
                        type="submit"
                    >

                        {
                            loading

                            ?

                            "Logging In..."

                            :

                            "Login"
                        }

                    </button>





                    {/* REGISTER */}

                    <div
                    className={styles.registerText}
                    >

                        Don't have an account?

                        <Link to="/register">

                            Register

                        </Link>

                    </div>

                </form>

            </div>

        </div>
    );
}