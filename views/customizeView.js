// Importer kontrolleren
import { customizeController } from '../controllers/customizeController.js';



const customizeView = {
    // Visningslogikk her
    handleToppingSelection: customizeController.handleToppingSelection,
    
    handleSizeSelection: customizeController.handleSizeSelection,

    handleAddButtonClick: customizeController.handleAddButtonClick,

    handleAddPizzaButtonClick: customizeController.handleAddPizzaButtonClick,

    handleEditButtonClick: customizeController.handleEditButtonClick,
};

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
