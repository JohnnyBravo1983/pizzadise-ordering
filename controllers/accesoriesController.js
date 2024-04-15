import { addAccessoryItem } from '../views/accesoriesView.js';

// Controller logic for handling user interactions
document.addEventListener("DOMContentLoaded", function() {
    const addButton = document.getElementById('addDrink'); // Henter knappen med id 'addDrink'
    addButton.addEventListener('click', function() {
        const accessoriesContainer = this.parentNode;
        addAccessoryItem(accessoriesContainer);
    });
});

export { accesoriesController };
