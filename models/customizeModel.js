/**
 * Author: Sebastian Jurkowski
 * Date: 2024-05-19
 * CustomizeModel is a module that handles pizza customization and storage.
 * It uses localStorage to save and load pizza data.
 * @module customizeModel
 */
const customizeModel = {

    /**
     * Loads pizza data from localStorage.
     * If data is found, it parses the JSON and assigns it to the 'pizzas' property.
     * If no data is found, it logs a message to the console.
     */
    loadPizzas: function() {
        const storedPizzas = localStorage.getItem('shoppingCart');
        console.log('Pizzas found: ' + storedPizzas);
        if (storedPizzas) {
            this.pizzas = JSON.parse(storedPizzas);
            this.pizzas.forEach(pizza => {
                if (!pizza.basePrice) {
                    pizza.basePrice = pizza.price;
                }
                if (!pizza.extraToppings) {
                    pizza.extraToppings = []; // Ensure extraToppings is an array
                }
            });
            console.log('Pizzas loaded from local storage:', this.pizzas);
        } else {
            console.log('No saved pizzas found in local storage');
        }
    },

    /**
     * Saves the current pizza data to localStorage.
     * It converts the 'pizzas' property to a JSON string and saves it under the key 'hoppingCart'.
     */
    savePizzas: function() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.pizzas));
        console.log('Pizzas saved to LocalStorage');
    },

    /**
     * Updates the price of a pizza at the specified index.
     * If the index is valid, it updates the price and saves the updated data to localStorage.
     * If the index is invalid, it logs an error message to the console.
     * @param {number} index - The index of the pizza to update.
     * @param {number} newPrice - The new price of the pizza.
     */
    updatePizzaPrice: function(index, newPrice) {
        if (index >= 0 && index < this.pizzas.length) {
            if (!this.pizzas[index].basePrice) {
                this.pizzas[index].basePrice = this.pizzas[index].price;
            }
            this.pizzas[index].price = newPrice;
            this.savePizzas();
        } else {
            console.error('Invalid index provided');
        }
    },

    /**
     * Saves allergies data to localStorage.
     * It converts the 'allergies' parameter to a JSON string and saves it under the key 'allergies'.
     * @param {Array} allergies - The allergies data to save.
     */
    saveAllergies: function(allergies) {
        localStorage.setItem('allergies', JSON.stringify(allergies));
        console.log('Allergies saved to LocalStorage');
    },

    /**
     * Loads allergies data from localStorage.
     * If data is found, it parses the JSON and returns it.
     * If no data is found, it logs a message to the console and returns an empty array.
     * @returns {Array} - The loaded allergies data.
     */
    loadAllergies: function() {
        const storedAllergies = localStorage.getItem('allergies');
        if (storedAllergies) {
            console.log('Allergies loaded from local storage:', storedAllergies);
            return JSON.parse(storedAllergies);
        } else {
            console.log('No saved allergies found in local storage');
            return [];
        }
    }
};

customizeModel.loadPizzas();
export { customizeModel };
