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

items: [],
// Metode for å hente pizzaobjekter fra LocalStorage
loadCart: function() {
    const storedCart = localStorage.getItem('shoppingCart');
    if (storedCart) {
        this.items = JSON.parse(storedCart);
        console.log('Cart loaded from local storage:', this.items);
    } else {
        console.log('No saved cart found in local storage');
    }
},

// Save the pizza objects to LocalStorage
savePizzas: function() {
    localStorage.setItem('shoppingCart', JSON.stringify(this.pizzas));
    console.log('Pizza objects saved to LocalStorage');
},

};
customizeModel.savePizzas();

// Kall metoden for å hente pizzaobjekter fra LocalStorage ved oppstart
customizeModel.loadCart();

export { customizeModel };

