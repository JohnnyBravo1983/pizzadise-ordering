const customizeModel = {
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
    savePizzas: function() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.pizzas));
        console.log('Pizzas saved to LocalStorage');
    },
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
    saveAllergies: function(allergies) {
        localStorage.setItem('allergies', JSON.stringify(allergies));
        console.log('Allergies saved to LocalStorage');
    },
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
