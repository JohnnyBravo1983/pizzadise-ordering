const customizeModel = {

loadPizzas: function() {
    const storedPizzas = localStorage.getItem('shoppingCart');
    console.log('Pizzas found: ' + storedPizzas);
    if (storedPizzas) {
        this.pizzas = JSON.parse(storedPizzas);
        // Legg til basePrice hvis det ikke finnes
        this.pizzas.forEach(pizza => {
            if (!pizza.basePrice) {
                pizza.basePrice = pizza.price;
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
        // Oppdater bare basePrice hvis den ikke eksisterer
        if (!this.pizzas[index].basePrice) {
            this.pizzas[index].basePrice = this.pizzas[index].price;
        }
        this.pizzas[index].price = newPrice;
        this.savePizzas(); // Lagre de oppdaterte pizzaene til Local Storage
    } else {
        console.error('Invalid index provided');
    }
},



// Legg til en metode for å lagre allergier i Local Storage
saveAllergies: function(allergies) {
    localStorage.setItem('allergies', JSON.stringify(allergies));
    console.log('Allergies saved to LocalStorage');
},

// Legg til en metode for å laste allergier fra Local Storage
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

