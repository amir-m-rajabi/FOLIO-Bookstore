import { getState, updateState } from "./store.js";


/* =========================================
   ADD TO CART
========================================= */

export function addToCart(productId, quantity = 1) {

    const id = String(productId);

    if (!id || id === "undefined" || id === "null") {
        throw new Error("Invalid product ID.");
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new Error("Quantity must be a positive integer.");
    }

    updateState(state => ({
        ...state,

        cart: {
            ...state.cart,

            [id]: (state.cart[id] || 0) + quantity
        }
    }));
}


/* =========================================
   REMOVE FROM CART
========================================= */

export function removeFromCart(productId) {

    const id = String(productId);

    updateState(state => {

        const cart = { ...state.cart };

        delete cart[id];

        return {
            ...state,
            cart
        };
    });
}


/* =========================================
   UPDATE CART QUANTITY
========================================= */

export function updateCartQuantity(productId, quantity) {

    const id = String(productId);

    if (!id || id === "undefined" || id === "null") {
        throw new Error("Invalid product ID.");
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
        throw new Error("Quantity must be a non-negative integer.");
    }

    if (quantity === 0) {
        removeFromCart(id);
        return;
    }

    updateState(state => ({
        ...state,

        cart: {
            ...state.cart,
            [id]: quantity
        }
    }));
}


/* =========================================
   GET CART QUANTITY
========================================= */

export function getCartQuantity(productId) {

    const id = String(productId);

    const { cart } = getState();

    return cart[id] || 0;
}


/* =========================================
   GET CART ITEMS
========================================= */

export function getCartItems() {

    const { cart } = getState();

    return Object.entries(cart).map(([productId, quantity]) => ({
        productId,
        quantity
    }));
}


/* =========================================
   GET CART COUNT
========================================= */

export function getCartCount() {

    const { cart } = getState();

    return Object.values(cart).reduce(
        (total, quantity) => total + quantity,
        0
    );
}


/* =========================================
   CLEAR CART
========================================= */

export function clearCart() {

    updateState(state => ({
        ...state,
        cart: {}
    }));
}