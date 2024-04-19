// Importer kontrolleren
import { customizeController } from '../controllers/customizeController.js';

const customizeView = {
    // Metode for å hente lagrede data fra Local Storage og oppdatere visningen
    updateFromLocalStorage: function(selectedSize) {
        const cartItems = JSON.parse(localStorage.getItem('cartItems'));
        console.log('Type of cartItems:', typeof cartItems);
        console.log('Content of cartItems:', cartItems);
        // Sjekk om det er lagrede data i Local Storage
        if (cartItems && Array.isArray(cartItems)) {
            // Oppdater visningen med lagrede data
            customizeController.updateViewFromLocalStorage(cartItems, selectedSize);
        }
    },
    

    handleToppingSelection: customizeController.handleToppingSelection,

    handleSizeSelection: customizeController.handleSizeSelection,

    handleAddButtonClick: customizeController.handleAddButtonClick,

    handleAddPizzaButtonClick: customizeController.handleAddPizzaButtonClick,

    handleEditButtonClick: customizeController.handleEditButtonClick,
};

customizeView.updateFromLocalStorage();

// Legg til hendelseslyttere til HTML-elementer
document.querySelector('.toppings-dropdown').addEventListener('change', customizeView.handleToppingSelection);
// Legg til hendelseslyttere til størrelsesalternativene
document.getElementById('S').addEventListener('change', customizeView.handleSizeSelection);
document.getElementById('M').addEventListener('change', customizeView.handleSizeSelection);
document.getElementById('L').addEventListener('change', customizeView.handleSizeSelection);

//document.querySelector('.pizza-size').addEventListener('change', customizeView.handleSizeSelection); // Legg til hendelseslytteren på containeren for størrelsesalternativene
document.querySelector('.add-button').addEventListener('click', customizeView.handleAddButtonClick);
// document.querySelector('.addPizza-button').addEventListener('click', customizeView.handleAddPizzaButtonClick);
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('edit-button')) {
        customizeView.handleEditButtonClick(event);
    }
});

export { customizeView };
