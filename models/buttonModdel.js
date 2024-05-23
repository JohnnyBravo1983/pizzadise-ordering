/**
 * @author Johnny Strømø
 * @date 23-05-2024
 * Model object containing functions to handle page navigation.
 * @namespace Model
 */
const Model = {
    /**
     * @author Johnny Strømø
     * @date 23-05-2024
     * Stores the previous page URL in sessionStorage.
     * If a previous page URL is already stored, it will be cleared before storing the new one.
     * @function storePreviousPage
     */
    storePreviousPage: function() {
        if (sessionStorage.getItem("previousPage")) {
            sessionStorage.removeItem("previousPage"); // Clear previously stored URL
        }
        sessionStorage.setItem("previousPage", document.referrer);
    },

    /**
     * Retrieves the previous page URL from sessionStorage.
     * @function getPreviousPage
     * @returns {string} The URL of the previous page, or null if no previous page URL is stored.
     */
    getPreviousPage: function() {
        return sessionStorage.getItem("previousPage");
    }
};