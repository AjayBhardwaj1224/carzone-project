import React from "react";

import {
    Routes,
    Route
} from "react-router-dom";

import Home from "../pages/Home/Home";

import Login from "../pages/Login/Login";

import Register from "../pages/Register/Register";

import Profile from "../pages/Profile/Profile";

import AddCar from "../pages/AddCar/AddCar";

import CarDetails from "../pages/CarDetails/CarDetails";

import Wishlist from "../pages/Wishlist/Wishlist";

import Chat from "../pages/Chat/Chat";

import MyListings from "../pages/MyListing/MyListing";

import EditCar from "../pages/EditCar/EditCar";
import ProtectedRoute from "../../src/utils/ProtectedRoute";

import Dashboard from "../pages/Dashboard/Dashboard";
export default function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/car/:id"
                element={<CarDetails />}
            />

            <Route
                path="/wishlist"
                element={<Wishlist />}
            />

            <Route
                path="/chat"
                element={
                    <ProtectedRoute>
                        <Chat />
                    </ProtectedRoute>
                }
            />




            <Route
                path="/my-listings"
                element={
                    <ProtectedRoute>

                        <MyListings />

                    </ProtectedRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>

                        <Profile />

                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>

                        <Dashboard />

                    </ProtectedRoute>
                }
            />

            <Route
                path="/add-car"
                element={
                    <ProtectedRoute>

                        <AddCar />

                    </ProtectedRoute>
                }
            />
            <Route
                path="/edit-car/:id"
                element={<EditCar />}
            />
        </Routes>
    );
}