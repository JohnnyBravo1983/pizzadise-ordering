const Model = {
    // Function to store the previous page URL in sessionStorage
    storePreviousPage: function() {
        if (sessionStorage.getItem("previousPage")) {
            sessionStorage.removeItem("previousPage"); // Clear previously stored URL
        }
        sessionStorage.setItem("previousPage", document.referrer);
    },

    // Function to retrieve the previous page URL from sessionStorage
    getPreviousPage: function() {
        return sessionStorage.getItem("previousPage");
    }
};