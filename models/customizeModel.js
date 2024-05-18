const customizeModel = {
 /*  // Define the pizza objects
   pizzas: [
    {
        name: "Margherita",
        category: "Tradisjonell",
        description: "En enkel, men klassisk pizza med tomat, mozzarella og basilikum.",
        size: "",
        extraToppings: [],
        price: 100,
        id: 1
    },
    {
        name: "Pepperoni",
        category: "Kjøtt",
        description: "En saftig pizza toppet med pepperoni, tomat og mozzarella.",
        size: "",
        extraToppings: [],
        price: 120,
        id: 2
    },
    {
        name: "Hawaii",
        category: "Hawaiiansk",
        description: "En kontroversiell pizza med ananas, skinke, tomat og mozzarella.",
        size: "",
        extraToppings: [],
        price: 130,
        id: 3
    },
    {
        name: "Vegetariana",
        category: "Vegetarisk",
        description: "En velsmakende pizza fylt med grønnsaker som paprika, løk, oliven og mozzarella.",
        size: "",
        extraToppings: [],
        price: 110,
        id: 4
        
    },
    {
        name: "Quattro Stagioni",
        category: "Italiensk",
        description: "En autentisk italiensk pizza delt inn i fire seksjoner, hver med forskjellige ingredienser som artisjokker, sopp, skinke og oliven.",
        size: "",
        extraToppings: [],
        price: 140,
        id: 5
    }
],    */


pizzas: [],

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

