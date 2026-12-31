import { getState, updateState } from "./store.js";


/* =========================================
   ADD TO WISHLIST
========================================= */

export function addToWishlist(productId) {

    const id = String(productId);

    if (!id || id === "undefined" || id === "null") {
        throw new Error("Invalid product ID.");
    }

    updateState(state => {

        if (state.wishlist.includes(id)) {
            return state;
        }

        return {
            ...state,

            wishlist: [...state.wishlist, id]
        };
    });
}


/* =========================================
   REMOVE FROM WISHLIST
========================================= */

export function removeFromWishlist(productId) {

    const id = String(productId);

    updateState(state => ({
        ...state,

        wishlist: state.wishlist.filter(
            itemId => itemId !== id
        )
    }));
}


/* =========================================
   TOGGLE WISHLIST
========================================= */

export function toggleWishlist(productId) {

    const id = String(productId);

    if (!id || id === "undefined" || id === "null") {
        throw new Error("Invalid product ID.");
    }

    const { wishlist } = getState();

    if (wishlist.includes(id)) {
        removeFromWishlist(id);
    } else {
        addToWishlist(id);
    }
}


/* =========================================
   CHECK WISHLIST
========================================= */

export function isInWishlist(productId) {

    const id = String(productId);

    const { wishlist } = getState();

    return wishlist.includes(id);
}


/* =========================================
   GET WISHLIST ITEMS
========================================= */

export function getWishlistItems() {

    const { wishlist } = getState();

    return [...wishlist];
}


/* =========================================
   GET WISHLIST COUNT
========================================= */

export function getWishlistCount() {

    const { wishlist } = getState();

    return wishlist.length;
}


/* =========================================
   CLEAR WISHLIST
========================================= */

export function clearWishlist() {

    updateState(state => ({
        ...state,
        wishlist: []
    }));
}