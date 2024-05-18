const customizeModel = {

loadPizzas: function() {
    const storedPizzas = localStorage.getItem('shoppingCart');
    console.log('Pizzas found: ' + storedPizzas);
    if (storedPizzas) {
        this.pizzas = JSON.parse(storedPizzas);
        console.log('Pizzas loaded from local storage:', this.pizzas);
    } else {
        console.log('No saved pizzas found in local storage');
    }
},

savePizzas: function() {
    localStorage.setItem('shoppingCart', JSON.stringify(this.pizzas));
    console.log('Pizzas saved to LocalStorage');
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

