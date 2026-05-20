import React from "react";

import Navbar from "../../components/Navbar/Navbar";

import { Link } from "react-router-dom";

export default function Dashboard() {

    return (

        <>
        
        <Navbar />

        <div
        style={{
            padding:"30px"
        }}
        >

            <h1>User Dashboard</h1>

            <Link to="/my-listings">

                <button>
                    My Listings
                </button>

            </Link>

        </div>

        </>
    );
}