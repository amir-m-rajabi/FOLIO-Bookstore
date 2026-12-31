const STORAGE_KEY = "folio_store";


/* =========================================
   LOAD STATE
========================================= */

export function loadState() {

    try {
        const savedState = localStorage.getItem(STORAGE_KEY);

        if (!savedState) {
            return null;
        }

        return JSON.parse(savedState);

    } catch (error) {
        console.error("Failed to load store state:", error);

        return null;
    }
}


/* =========================================
   SAVE STATE
========================================= */

export function saveState(state) {

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );

    } catch (error) {
        console.error("Failed to save store state:", error);
    }
}


/* =========================================
   CLEAR STATE
========================================= */

export function clearState() {

    try {
        localStorage.removeItem(STORAGE_KEY);

    } catch (error) {
        console.error("Failed to clear store state:", error);
    }
}