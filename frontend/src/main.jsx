import React from 'react';

import ReactDOM from 'react-dom/client';

import App from './App';

import './index.css';

import {
    BrowserRouter
} from "react-router-dom";

import {
    AuthProvider
} from "./context/AuthContext";

import {
    WishlistProvider
} from "./context/WishlistContext";


ReactDOM.createRoot(
    document.getElementById('root')
).render(

    <React.StrictMode>

        <AuthProvider>

            <WishlistProvider>

                <BrowserRouter>

                    <App />

                </BrowserRouter>

            </WishlistProvider>

        </AuthProvider>

    </React.StrictMode>

);