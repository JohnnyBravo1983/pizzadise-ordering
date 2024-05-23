import { customizeModel } from '../models/customizeModel.js';

/**
 * @author Sebastian Jurkowski
 * CustomizeController is a module that handles pizza customization operations.
 * It interacts with the customizeModel and updates the view accordingly.
 * @module customizeController
 */
const customizeController = {
    
    /**
     * Returns the list of pizzas in the cart.
     * @returns {Array} The list of pizzas in the cart.
     */
    getCartItems: function() {
        return customizeModel.pizzas;
    },

    /**
     * Sets the index of the selected pizza.
     * @param {number} index - The index of the selected pizza.
     */
    setSelectedPizzaIndex: function(index) {
        selectedPizzaIndex = index;
    },

    /**
     * Generates unique IDs for each pizza in the cart.
     * @param {Array} cartItems - The list of pizzas in the cart.
     */
    generatePizzaIds: function(cartItems) {
        cartItems.forEach((item, index) => {
            if (item.category === 'pizza') {
                item.id = `pizza-${index + 1}`;
                item.index = index;
            } else {
                delete item.id;
            }
        });
    },

    /**
     * Handles the size selection event for a pizza.
     * Updates the pizza's size in the cart and view.
     * @param {Event} event - The event object.
     */
    handleSizeSelection: function(event) {
        const selectedSize = event.target.value;
        const selectedPizzaIndex = Array.from(document.querySelectorAll('input[name="edit-pizza"]')).findIndex(input => input.checked);
        console.log('selectedind: ' + selectedPizzaIndex);
    
        let cartItems = customizeController.getCartItems();
    
        if (selectedPizzaIndex !== -1) {
            cartItems[selectedPizzaIndex].size = selectedSize;
            customizeModel.savePizzas();
    
            const sizeParagraph = document.querySelector('.selectedPizza').querySelectorAll('.pizza-size')[selectedPizzaIndex];
            if (sizeParagraph) {
                sizeParagraph.textContent = `Size: ${selectedSize}`;
            } else {
                console.error('Size paragraph not found');
            }
    
            // Tilbakestill størrelsesradioknappene etter 2 sekunder
            setTimeout(() => {
                const sizeInputs = document.querySelectorAll('input[type="radio"][name="size"]');
                sizeInputs.forEach(input => {
                    input.checked = false;
                });
            }, 2000); // Tilbakestill etter 2 sekunder
        } else {
            console.error('No pizza selected for size change');
        }
        customizeController.updateView();
    },

    /**
     * Handles the click event on the 'Add Topping' button.
     * Adds the selected topping to the pizza's extra toppings list.
     * Updates the view with the new topping and saves the changes to the model.
     * @param {Event} event - The event object.
     */
    
    
    handleAddButtonClick: function(event) {
        const selectedPizzaRadio = document.querySelector('input[name="edit-pizza"]:checked');
        if (selectedPizzaRadio) {
            const toppingsDropdown = document.querySelector('.toppings-dropdown');
            const selectedTopping = toppingsDropdown.value;
            const selectedPizzaId = selectedPizzaRadio.value;
            const extraToppingsParagraph = document.getElementById(`extra-toppings-${selectedPizzaId}`);

            if (extraToppingsParagraph) {
                let existingToppings = extraToppingsParagraph.dataset.extraToppings ? extraToppingsParagraph.dataset.extraToppings.split(',') : [];
                if (!existingToppings.includes(selectedTopping)) {
                    existingToppings.push(selectedTopping);
                    extraToppingsParagraph.textContent = "Extra Toppings: " + existingToppings.join(', ');
                    extraToppingsParagraph.dataset.extraToppings = existingToppings.join(',');

                    const message = `${selectedTopping} has been added to your pizza toppings.`;
                    alert(message);
                } else {
                    const message = `${selectedTopping} is already added to your pizza toppings.`;
                    alert(message);
                }

                let cartItems = customizeController.getCartItems();
                const selectedPizzaIndex = cartItems.findIndex(item => item.id === selectedPizzaId);
                if (selectedPizzaIndex !== -1) {
                    cartItems[selectedPizzaIndex].extraToppings = existingToppings;
                    customizeModel.savePizzas();
                }
            } else {
                console.error('No extra toppings paragraph found');
            }
        } else {
            console.error('No pizza selected for adding toppings');
        }
        customizeController.updateView();
    },

    /**
     * Handles the reset button click event.
     * Resets all pizza sizes, extra toppings, and allergies input.
     * Updates the view with the reset values and saves the changes to the model.
     */
    handleReset: function() {
        const sizeInputs = document.querySelectorAll('input[type="radio"][name="size"]');
        sizeInputs.forEach(input => {
            input.checked = false;
        });

        const allergiesInput = document.getElementById('allergies');
        allergiesInput.value = '';

        const cartItems = customizeController.getCartItems();

        cartItems.forEach(item => {
            item.size = '';
            item.extraToppings = [];
        });

        localStorage.setItem('allergies', '');

        customizeModel.savePizzas();

        const selectedPizzaDiv = document.querySelector('.selectedPizza');

        selectedPizzaDiv.querySelectorAll('.pizza-size').forEach(sizeParagraph => {
            sizeParagraph.textContent = 'Size: ';
        });
        selectedPizzaDiv.querySelectorAll('[id^="extra-toppings-"]').forEach(toppingsParagraph => {
            toppingsParagraph.textContent = 'Extra Toppings: ';
            toppingsParagraph.dataset.extraToppings = '';
        });
        customizeController.updateView();
    },

    /**
     * Saves the allergies input to the model.
     * @param {string} allergies - The allergies input value.
     */
    saveAllergies: function(allergies) {
        customizeModel.saveAllergies(allergies);
    },
    
    /**
     * Loads the allergies from the model.
     * @returns {string} The allergies value.
     */
    loadAllergies: function() {
        return customizeModel.loadAllergies();
    },
    
    /**
     * Calculates the total price for all pizzas in the cart.
     * @returns {number} The total price for all pizzas.
     */
    calculateTotalPrice: function() {
        const cartItems = customizeModel.pizzas.filter(item => item.category === 'pizza');
        let totalPrice = 0;
    
        cartItems.forEach(item => {
            let adjustedPrice = item.basePrice;
    
            if (item.size === 'small') {
                adjustedPrice *= 1.0;
            } else if (item.size === 'medium') {
                adjustedPrice += 30; // Legg til 30 kr for medium størrelse
            } else if (item.size === 'large') {
                adjustedPrice += 60; // Legg til 30 kr for medium + 30 kr for stor størrelse
            }
    
            item.extraToppings = item.extraToppings || [];
            item.extraToppings.forEach(topping => {
                adjustedPrice += 20;
            });
    
            totalPrice += adjustedPrice;
    
            const pizzaIndex = customizeModel.pizzas.findIndex(pizza => pizza.id === item.id);
            if (pizzaIndex !== -1) {
                customizeModel.updatePizzaPrice(pizzaIndex, adjustedPrice);
            } else {
                console.error('Pizza not found in customizeModel');
            }    
        });
    
        return totalPrice;
    },
    
    /**
     * Updates the view with the total price for all pizzas.
     */
    updateView: function() {
        const totalPrice = this.calculateTotalPrice();
        let totalPriceParagraph = document.querySelector('#totalPrice');
        if (!totalPriceParagraph) {
            totalPriceParagraph = document.createElement('p');
            totalPriceParagraph.id = 'totalPrice';
            document.querySelector('.selectedPizza').appendChild(totalPriceParagraph);
        }
        totalPriceParagraph.textContent = `Total Price for all pizzas: ${totalPrice} NOK`;
    },

    /**
     * Validates that all pizza sizes are selected before proceeding to the next step.
     * Displays an alert if any pizza size is not selected.
     * @param {Event} event - The event object.
     */
    validatePizzaSizesBeforeNext: function(event) {
        console.log("Validating pizza sizes...");

        const cartItems = customizeController.getCartItems();

        const allPizzaSizesSelected = cartItems
            .filter(item => item.category === 'pizza')
            .every(item => item.size);

        if (!allPizzaSizesSelected) {
            alert("Please select a size for all pizzas before proceeding.");
            event.preventDefault();
            return;
        }

        console.log("All pizza sizes selected. Proceeding to next step...");
    }
};

export { customizeController };
