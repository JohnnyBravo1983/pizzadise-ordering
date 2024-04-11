// Importer modellen
import { customizeModel } from '../models/customizeModel.js';

const customizeController = {
    handleToppingSelection: function(event) {
        const selectedTopping = event.target.value;
        const paragraph = document.getElementById('topping');
        paragraph.textContent = `Toppings: ${selectedTopping}`;
    },

    handleSizeSelection: function(event) {
        const selectedSize = event.target.value;
        const paragraph = document.getElementById('pizzaSize');
        paragraph.textContent = `Pizza size: ${selectedSize}`;
    },

    handleAddButtonClick: function() {
        const toppingsContainer = document.getElementById('Toppings');
    const newDropdown = document.createElement('select');
    newDropdown.className = 'toppings-dropdown';
    newDropdown.innerHTML = `
        <option value="pepperoni">Pepperoni</option>
        <option value="ham">Ham</option>
        <option value="mushrooms">Mushrooms</option>
        <option value="beef">Beef</option>
        <option value="bacon">Bacon</option>
        // Legg til flere toppings her
    `;
    const uniqueID = `dropdown-${document.querySelectorAll('.toppings-dropdown').length + 1}`;
    newDropdown.id = uniqueID;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.className = 'delete-button';

    const dropdownWrapper = document.createElement('div');
    dropdownWrapper.className = 'dropdown-wrapper';
    dropdownWrapper.style.display = 'flex'; // Gjør dette for å bruke flexbox
    dropdownWrapper.style.alignItems = 'center'; // Sentrerer elementene vertikalt
    dropdownWrapper.style.justifyContent = 'space-between'; // Fordeler plass mellom dropdown og knappen
    dropdownWrapper.appendChild(newDropdown);
    dropdownWrapper.appendChild(deleteButton);

    toppingsContainer.appendChild(dropdownWrapper);

    const newParagraph = document.createElement('p');
    newParagraph.id = `topping-${uniqueID}`;
    newParagraph.textContent = "Toppings: ";
    document.querySelector('.selectedPizza').appendChild(newParagraph);

    newDropdown.addEventListener('change', function(event) {
        const selectedValue = event.target.value;
        document.getElementById(`topping-${uniqueID}`).textContent = `Toppings: ${selectedValue}`;
    });

    deleteButton.addEventListener('click', function() {
        dropdownWrapper.remove();
        document.getElementById(`topping-${uniqueID}`).remove();
    });
    },

    handleAddPizzaButtonClick: function() {
        // Logikk for å legge til ny pizza
    },

    handleEditButtonClick: function(event) {
        // Logikk for å sette en pizza i redigeringsmodus
        const selectedPizzaDiv = event.target.closest('.selectedPizza');
        setEditMode(selectedPizzaDiv);
    }
};

export { customizeController };
