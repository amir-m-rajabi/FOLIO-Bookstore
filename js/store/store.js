import { loadState, saveState } from "./storage.js";

/* =========================================
   INITIAL STATE
========================================= */

const initialState = {
    cart: {},
    wishlist: []
};


/* =========================================
   STORE STATE
========================================= */

const savedState = loadState();

let state = savedState
    ? { ...structuredClone(initialState), ...savedState }
    : structuredClone(initialState);

const subscribers = new Set();


/* =========================================
   GET STATE
========================================= */

export function getState() {
    return structuredClone(state);
}


/* =========================================
   SUBSCRIBE
========================================= */

export function subscribe(callback) {

    if (typeof callback !== "function") {
        throw new TypeError("Subscriber must be a function.");
    }

    subscribers.add(callback);

    return () => {
        subscribers.delete(callback);
    };
}


/* =========================================
   UPDATE STATE
========================================= */

export function updateState(updater) {

    if (typeof updater !== "function") {
        throw new TypeError("Updater must be a function.");
    }

    const currentState = getState();

    const nextState = updater(currentState);

    if (!nextState || typeof nextState !== "object") {
        throw new TypeError("Updater must return a valid state object.");
    }

    if (
        !nextState.cart ||
        typeof nextState.cart !== "object" ||
        Array.isArray(nextState.cart) ||
        !Array.isArray(nextState.wishlist)
    ) {
        throw new TypeError("Invalid store state structure.");
    }

    state = structuredClone(nextState);

    saveState(state);

    subscribers.forEach(callback => {
        callback(getState());
    });
}