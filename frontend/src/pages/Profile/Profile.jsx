import React, {
    useState
} from "react";

import {
    useNavigate,
    Link
} from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";

import styles from "./Profile.module.css";

export default function Profile() {

    const navigate =
    useNavigate();

    const [openMenu,
    setOpenMenu] =
    useState(true);

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );



    /*
    ==========================
    LOGOUT
    ==========================
    */

    const logoutHandler = () => {

        localStorage.clear();

        navigate("/login");
    };



    return (

        <>

        <Navbar />



        <div className={styles.profileContainer}>


            {/* PROFILE CARD */}

            <div className={styles.profileCard}>


                {/* TOP USER INFO */}

                <div
                className={styles.topSection}
                >

                    <div
                    className={styles.avatar}
                    >

                        {
                            user?.firstName
                            ?.charAt(0)
                            ?.toUpperCase()
                        }

                    </div>

                    <h2>
                        {user?.firstName}
                        {" "}
                        {user?.lastName}
                    </h2>

                    <p>
                        {user?.email}
                    </p>

                </div>



                {/* MENU BUTTON */}

                <button

                    className={styles.menuButton}

                    onClick={()=>
                    setOpenMenu(!openMenu)}
                >

                    {
                        openMenu
                        ? "Hide Menu"
                        : "Show Menu"
                    }

                </button>



                {/* DROPDOWN MENU */}

                {
                    openMenu && (

                        <div
                        className={styles.menu}
                        >

                            {/* <Link
                                to="/profile"
                                className={
                                    styles.link
                                }
                            >

                                <button
                                className={
                                    styles.actionButton
                                }
                                >
                                    User Details
                                </button>

                            </Link> */}



                            <Link
                                to="/my-listings"
                                className={
                                    styles.link
                                }
                            >

                                <button
                                className={
                                    styles.actionButton
                                }
                                >
                                    My Listings
                                </button>

                            </Link>



                            <Link
                                to="/wishlist"
                                className={
                                    styles.link
                                }
                            >

                                <button
                                className={
                                    styles.actionButton
                                }
                                >
                                    Wishlist
                                </button>

                            </Link>



                            {/* <Link
                                to="/chat"
                                className={
                                    styles.link
                                }
                            >

                                <button
                                className={
                                    styles.actionButton
                                }
                                >
                                    Messages
                                </button>

                            </Link> */}



                            <button

                                className={
                                    styles.logoutButton
                                }

                                onClick={
                                    logoutHandler
                                }
                            >
                                Logout
                            </button>

                        </div>

                    )
                }

            </div>

        </div>

        </>

    );
}