// Importer kontrolleren
import { customizeController } from '../controllers/customizeController.js';

const customizeView = {


    // Metode for å hente lagrede data fra Local Storage og oppdatere visningen
    updateFromLocalStorage: function() {
        const cartItems = JSON.parse(localStorage.getItem('shoppingCart'));
        console.log('Type of cartItems:', typeof cartItems);
        console.log('Content of cartItems:', cartItems);
        // Sjekk om det er lagrede data i Local Storage
      
            // Oppdater visningen med lagrede data
            customizeController.updateViewFromLocalStorage(cartItems);
            // Oppdater radio-knappene med riktig datasett
            const editRadios = document.querySelectorAll('input[name="edit-pizza"]');
            editRadios.forEach((radio, index) => {
                radio.value = index; // Sett indeksen som verdien til hver radio-knapp
            });
        
    },
    
    handleEditRadioSelection: function(event) {
        const selectedPizzaIndex = event.target.value;
        customizeController.setSelectedPizzaIndex(selectedPizzaIndex);
    },

    handleSizeSelection: customizeController.handleSizeSelection,
    
    handleAddButtonClick: customizeController.handleAddButtonClick,

    handleFormReset: function(event) {
        event.preventDefault(); // Forhindrer standard oppførsel av skjemaet

        // Kjør reset-funksjonen som du vil lage senere
        customizeController.handleReset();

        // Eventuell annen logikk du vil ha når skjemaet sendes
    }


};

customizeView.updateFromLocalStorage();

// Legg til hendelseslyttere til HTML-elementer
document.addEventListener('change', function(event) {
    if (event.target.name === 'size') {
        customizeView.handleSizeSelection(event);
    } else if (event.target.classList.contains('edit-pizza')) {
        customizeView.handleEditRadioSelection(event);
    }
});
document.querySelector('.add-button').addEventListener('click', customizeView.handleAddButtonClick);

// Legg til hendelseslytter for skjemainnsending
document.querySelector('.reset-button').addEventListener('click', customizeView.handleFormReset);

export { customizeView };