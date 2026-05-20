import React from "react";

import styles from "./Navbar.module.css";

import { Link} from "react-router-dom";
// import { useNavigate } from "react-router-dom";
export default function Navbar({
    search = "",
    setSearch = () => { }
}) {

    // const navigate = useNavigate();

    const token =
        localStorage.getItem("token");

    // const user =
    //     JSON.parse(
    //         localStorage.getItem("user")
    //     );



    // LOGOUT FUNCTION

    // const logoutHandler = () => {

    //     localStorage.clear();

    //     navigate("/login");
    // };



    return (

        <nav className={styles.navbar}>

            {/* LEFT SECTION */}

            <div className={styles.left}>

                <Link
                    to="/"
                    className={styles.logo}
                >
                    CarZone
                </Link>

            </div>



            {/* SEARCH SECTION */}

            <div className={styles.searchContainer}>

                <input
                    type="text"
                    placeholder="Search cars..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className={styles.searchInput}
                />

            </div>



            {/* CENTER NAVIGATION */}

            <div className={styles.center}>

                <Link
                    to="/"
                    className={styles.navLink}
                >
                    Home
                </Link>



                {
                    token && (
                        <>

                            {/* <Link
                                to="/dashboard"
                                className={styles.navLink}
                            >
                                Dashboard
                            </Link> */}
                            <Link
                                to="/wishlist"
                                className={styles.navLink}
                            >
                                Wishlist
                            </Link>

                            <Link
                                to="/chat"
                                className={styles.navLink}
                            >
                                Chat
                            </Link>

                            <Link
                                to="/profile"
                                className={styles.navLink}
                            >
                                Profile
                            </Link>

                        </>
                    )
                }

            </div>



            {/* RIGHT SECTION */}

            <div className={styles.right}>

                {
                    token ? (

                        <>

                            {/* USER NAME */}
{/* 
                            <div className={styles.userInfo}>

                                Hello,
                                {" "}
                                {
                                    user?.firstName ||
                                    "User"
                                }

                            </div> */}



                            {/* SELL BUTTON */}

                            <Link to="/add-car">

                                <button
                                    className={styles.sellBtn}
                                >
                                    + Create Add
                                </button>

                            </Link>



                            LOGOUT BUTTON

                            {/* <button
                                className={styles.logoutBtn}
                                onClick={logoutHandler}
                            >
                                Logout
                            </button> */}

                        </>

                    ) : (

                        <>

                            <Link to="/login">

                                <button
                                    className={styles.loginBtn}
                                >
                                    Login
                                </button>

                            </Link>



                            <Link to="/register">

                                <button
                                    className={styles.signupBtn}
                                >
                                    Register
                                </button>

                            </Link>

                        </>

                    )
                }

            </div>

        </nav>
    );
}