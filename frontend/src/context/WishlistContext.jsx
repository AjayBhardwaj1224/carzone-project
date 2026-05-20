import React, {
    createContext,
    useState
} from "react";

const WishlistContext =
    createContext();

const WishlistProvider = ({
    children
}) => {

    const [wishlist, setWishlist] =
        useState(() => {

            try {

                const storedWishlist =
                    localStorage.getItem(
                        "wishlist"
                    );

                return storedWishlist
                    ? JSON.parse(storedWishlist)
                    : [];

            } catch (error) {

                console.log(error);

                return [];
            }

        });



    // ADD TO WISHLIST
    const addToWishlist = (car) => {

        const alreadyExists =
            wishlist.find(
                (item) =>
                    item._id === car._id
            );

        if (alreadyExists) {
            return;
        }

        const updatedWishlist = [
            ...wishlist,
            car
        ];

        setWishlist(updatedWishlist);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(updatedWishlist)
        );
    };



    // REMOVE FROM WISHLIST
    const removeFromWishlist = (
        id
    ) => {

        const updatedWishlist =
            wishlist.filter(
                (car) => car._id !== id
            );

        setWishlist(updatedWishlist);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(updatedWishlist)
        );
    };



    return (

        <WishlistContext.Provider
            value={{
                wishlist,
                addToWishlist,
                removeFromWishlist
            }}
        >

            {children}

        </WishlistContext.Provider>

    );
};
export { WishlistContext, WishlistProvider };