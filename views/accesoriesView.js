import { accesoriesController } from '../controllers/accesoriesController.js';

const accesoriesView = {
    handleDrinksSelection: accesoriesController.handleDrinksSelection,

    handleAddButtonClick: accesoriesController.handleAddButtonClick,
};

// Legg til hendelseslyttere til HTML-elementer
document.querySelector('#drink-dropdown').addEventListener('change', accesoriesView.handleDrinksSelection);
document.querySelector('#addDrink').addEventListener('click', accesoriesView.handleAddButtonClick);



export { accesoriesView };
