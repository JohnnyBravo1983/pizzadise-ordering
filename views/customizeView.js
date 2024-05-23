/**
 * Author: Sebastian Jurkowski, Henrik Paus Torgersen and Kristian Holte Thue
 * Customize View module.
 * This module handles the view part of the pizza customization application.
 * It listens to user interactions and updates the view accordingly.
 * @module customizeView
 */
import { customizeController } from '../controllers/customizeController.js';



/**
 * Customize View object.
 * Contains methods to handle user interactions and update the view.
 * @type {Object}
 */
const customizeView = {

    /**
     * Handles the selection of a pizza to edit.
     * Updates the selected pizza index in the customizeController.
     * @param {Event} event - The change event triggered by the radio button selection.
     */
    handleEditRadioSelection: function(event) {
        const selectedPizzaIndex = event.target.value;
        customizeController.setSelectedPizzaIndex(selectedPizzaIndex);
    },

    /**
     * Handles the size selection.
     * Calls the handleSizeSelection method in the customizeController.
     * @param {Event} event - The change event triggered by the size selection.
     */
    handleSizeSelection: customizeController.handleSizeSelection,
    
    /**
     * Handles the add button click.
     * Calls the handleAddButtonClick method in the customizeController.
     */
    handleAddButtonClick: customizeController.handleAddButtonClick,

    /**
     * Handles the form reset.
     * Prevents the default form submission behavior.
     * Calls the handleReset method in the customizeController.
     * @param {Event} event - The click event triggered by the reset button.
     */
    handleFormReset: function(event) {
        event.preventDefault(); // Prevent default form submission behavior

        // Call the reset function that you will create later
        customizeController.handleReset();
    },

        /**
         * Handles the allergy submit.
         * Retrieves the allergy text from the input field.
         * Saves the allergy using the saveAllergies method in the customizeController.
         * Displays a success message and removes it after 3 seconds.
         */
        handleAllergySubmit: function() {
            const allergiesInput = document.getElementById('allergies');
            const allergyText = allergiesInput.value.trim();

            // Save the allergy using the customizeController method
            customizeController.saveAllergies(allergyText);

            // Display a success message
            const confirmationMessage = document.createElement('p');
            confirmationMessage.textContent = 'Allergy added successfully.';
            allergiesInput.parentNode.appendChild(confirmationMessage);

            // Remove the success message after 3 seconds
            setTimeout(function() {
                confirmationMessage.remove();
        }, 3000); 
    }
    
};

/**
 * Updates the view based on data from Local Storage.
 * Retrieves the cart items from Local Storage.
 * Checks if cartItems is an object and converts it to an array if necessary.
 * Generates unique IDs for the pizzas.
 * Checks if cartItems is an array.
 * If it is, updates the view by creating HTML elements for each pizza.
 * Calculates the total price and updates the view with the total price.
 */
function updateFromLocalStorage() {
    // Retrieve pizzas from Local Storage
    let cartItems = customizeController.getCartItems();
    console.log('itemsa:', JSON.stringify(cartItems, null, 2));

    // Check if cartItems is an object and convert it to an array if necessary
    if (typeof cartItems === 'object' && cartItems !== null && !Array.isArray(cartItems)) {
        cartItems = [cartItems];
    }

    // Generate unique IDs for pizzas
    customizeController.generatePizzaIds(cartItems);

    // Check if cartItems is an array
    if (Array.isArray(cartItems)) {
        // Find the selectedPizza div in HTML
        const selectedPizzaDiv = document.querySelector('.selectedPizza');

        // Clear the content of selectedPizzaDiv for new display
        selectedPizzaDiv.innerHTML = '';

        // Loop through each pizza in cartItems
        cartItems.forEach((item, index) => {
            // Check if the pizza belongs to the 'pizza' category
            if (item.category === 'pizza') {
                // Get the pizza's ID
                const pizzaId = item.id;

                // Create a new div element for the pizza
                const pizzaDiv = document.createElement('div');

                // Create a paragraph element for the pizza's name and set the content to the pizza's name
                const pizzaContent = document.createElement('p');
                pizzaContent.textContent = `${item.name} | ${item.type}`;
                pizzaDiv.appendChild(pizzaContent);

                // Create a paragraph element for the pizza's size and set the content to the size
                const sizeParagraph = document.createElement('p');
                sizeParagraph.className = 'pizza-size';
                sizeParagraph.textContent = `Size: ${item.size}`;
                pizzaDiv.appendChild(sizeParagraph);

                // Create a paragraph element for the extra toppings and set the content to "Extra Toppings: "
                const extraToppingsParagraph = document.createElement('p');
                extraToppingsParagraph.id = `extra-toppings-${pizzaId}`;
                extraToppingsParagraph.textContent = "Extra Toppings: " + (item.extraToppings ? item.extraToppings.join(', ') : "");
                extraToppingsParagraph.dataset.extraToppings = item.extraToppings ? item.extraToppings.join(', ') : "";
                pizzaDiv.appendChild(extraToppingsParagraph);

                // Create a radio button for editing the pizza and set the attributes
                const editRadio = document.createElement('input');
                editRadio.type = 'radio';
                editRadio.name = 'edit-pizza';
                editRadio.value = pizzaId;
                pizzaDiv.appendChild(editRadio);

                // Create a label for editing and set the content to "Edit"
                const editLabel = document.createElement('label');
                editLabel.textContent = "Edit";
                pizzaDiv.appendChild(editLabel);

                // Append pizzaDiv to selectedPizzaDiv
                selectedPizzaDiv.appendChild(pizzaDiv);

                // Add a horizontal line between pizzas, except the last one
                if (index < cartItems.length - 1) {
                    const hr = document.createElement('hr');
                    selectedPizzaDiv.appendChild(hr);
                }
            }    
        });

    // Calculate the total price
     const totalPrice = customizeController.calculateTotalPrice();

     // Find the new HTML element for the total price
     let totalPriceParagraph = document.querySelector('#totalPrice');

     // If the element does not exist, create it
     if (!totalPriceParagraph) {
         totalPriceParagraph = document.createElement('p');
         totalPriceParagraph.id = 'totalPrice';
         selectedPizzaDiv.appendChild(totalPriceParagraph);
     }

     // Update the content of the new HTML element with the calculated total price
     totalPriceParagraph.textContent = `Total Price for all pizzas: ${totalPrice} NOK`;
 } else {
     // Log an error if cartItems is not an array
     console.error('cartItems is not an array:', cartItems);
 }
}

// Call the updateFromLocalStorage function
updateFromLocalStorage();


// Add event listeners to HTML elements
document.addEventListener('change', function(event) {
    if (event.target.name === 'size') {
        customizeView.handleSizeSelection(event);
    } else if (event.target.classList.contains('edit-pizza')) {
        customizeView.handleEditRadioSelection(event);
    }
});

// Adds a click event listener to the "Add" button.
document.querySelector('.add-button').addEventListener('click', customizeView.handleAddButtonClick);

// Add event listener for the "Submit" button
document.querySelector('.submit').addEventListener('click', customizeView.handleAllergySubmit);

// Add event listener for form submission
document.querySelector('.reset-button').addEventListener('click', customizeView.handleFormReset);

// Add an event listener to the "Next" button
document.querySelector('.next').addEventListener('click', customizeController.validatePizzaSizesBeforeNext);

// Export the customizeView module
export { customizeView };