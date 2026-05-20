import React from "react";

import styles from "./Footer.module.css";

import {
  Link,
  useNavigate
} from "react-router-dom";

export default function Footer() {

  const currentYear =
    new Date().getFullYear();

  const navigate =
    useNavigate();

  const token =
    localStorage.getItem("token");



  /*
  ============================
  HANDLE PROTECTED LINKS
  ============================
  */

  const protectedRoute =
    (path) => {

      if (!token) {

        alert(
          "Please login first"
        );

        navigate("/login");

        return;
      }

      navigate(path);
    };



  return (

    <footer className={styles.footer}>


      {/* TOP SECTION */}

      <div className={styles.topSection}>


        {/* ABOUT */}

        <div className={styles.logoSection}>

          <h2 className={styles.logo}>
            CarZone
          </h2>

          <p className={styles.desc}>

            Buy and sell trusted
            second-hand cars at the
            best price with secure
            chatting, wishlist,
            dashboard and more.

          </p>

        </div>



        {/* QUICK LINKS */}

        <div className={styles.linksSection}>

          <h3>
            Quick Links
          </h3>

          <ul>

            <li>

              <Link to="/">
                Home
              </Link>

            </li>





            <li>

              <button
                onClick={() =>
                  protectedRoute(
                    "/profile"
                  )}
                className={styles.linkBtn}
              >
                Profile
              </button>

            </li>


            <li>

              <button
                onClick={() =>
                  protectedRoute(
                    "/my-listings"
                  )}
                className={styles.linkBtn}
              >
                My Listings
              </button>

            </li>

          </ul>

        </div>



        {/* CONTACT */}

        <div className={styles.contactSection}>

          <h3>
            Contact
          </h3>

          <p>
            Email:
            support@carzone.com
          </p>

          <p>
            Phone:
            +91 9876543210
          </p>

          <p>
            Location:
            India
          </p>

        </div>

      </div>



      {/* BOTTOM */}

      <div className={styles.bottomSection}>

        <p>

          © {currentYear}
          {" "}
          CarZone.
          All Rights Reserved.

        </p>

      </div>

    </footer>
  );
}