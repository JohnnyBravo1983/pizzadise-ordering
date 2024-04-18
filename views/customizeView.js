// Importer kontrolleren
import { customizeController } from '../controllers/customizeController.js';



const customizeView = {
    // Visningslogikk her
// Metode for å hente lagrede data fra Local Storage og oppdatere visningen
updateFromLocalStorage: function() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems'));
    // Sjekk om det er lagrede data i Local Storage
    if (cartItems && cartItems.length > 0) {
        // Oppdater visningen med lagrede data
        customizeController.updateViewFromLocalStorage(cartItems);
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
document.querySelectorAll('input[name="size"]').forEach((input) => {
    input.addEventListener('change', customizeView.handleSizeSelection);
});
document.querySelector('.add-button').addEventListener('click', customizeView.handleAddButtonClick);
document.querySelector('.addPizza-button').addEventListener('click', customizeView.handleAddPizzaButtonClick);
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('edit-button')) {
        customizeView.handleEditButtonClick(event);
    }
});

export { customizeView };
