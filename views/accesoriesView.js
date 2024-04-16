import { accesoriesController } from '../controllers/accesoriesController.js';

const accesoriesView = {
    handleDrinksSelection: accesoriesController.handleDrinksSelection,

    handleAddButtonClickD: accesoriesController.handleAddButtonClickD,

    handleSaucesSelection: accesoriesController.handleaucesSelection,

    handleAddButtonClickS: accesoriesController.handleAddButtonClickS,
};

// Legg til hendelseslyttere til HTML-elementer
document.querySelector('#drink-dropdown').addEventListener('change', accesoriesView.handleDrinksSelection);
document.querySelector('#addDrink').addEventListener('click', accesoriesView.handleAddButtonClickD);
document.querySelector('#addSauce').addEventListener('click', accesoriesView.handleAddButtonClickS);



export { accesoriesView };
