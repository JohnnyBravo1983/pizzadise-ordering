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
            // Oppdater radio-knappene med riktig datasett
            const sizeRadios = document.querySelectorAll('.size-radio');
            sizeRadios.forEach((radio, index) => {
                radio.dataset.index = index; // Legg til indeksen som en del av datasettet
            });
        }
    },
    
    handleEditRadioSelection: function(event) {
        const selectedPizzaIndex = event.target.value;
        customizeController.setSelectedPizzaIndex(selectedPizzaIndex);
    },
    
    handleToppingSelection: customizeController.handleToppingSelection,

    handleSizeSelection: customizeController.handleSizeSelection,

    handleAddButtonClick: customizeController.handleAddButtonClick,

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
document.addEventListener('change', function(event) {
    if (event.target.name === 'edit-pizza') {
        customizeView.handleEditRadioSelection(event);
    }
});

export { customizeView };
