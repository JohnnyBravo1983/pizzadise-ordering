/*
class SelectPizzaModel {
    // Constructor to initialize the cartItems array
    constructor() {
        // Initialize cartItems array by retrieving data from Local Storage
        this.cartItems = JSON.parse(localStorage.getItem('cartItems')) || {};
    }

    // Method to add a pizza to the cart
    addToCart(pizzaName) {
        // Check if the pizza is already in the cart
        const existingCartItem = this.cartItems.find(item => item.name === pizzaName);
        
        // If pizza already exists in the cart, increase its quantity
        if (existingCartItem) {
            existingCartItem.quantity++;
        } else {
            // If pizza doesn't exist in the cart, add it with a quantity of 1
            this.cartItems.push({ 
                name: pizzaName, 
                quantity: 1,
                size: '', // Initialize size as blank
                toppings: [] // Initialize toppings as an empty array
            });
        }
    
        // Saves cart in local storage
        this.saveCartToLocalStorage();
    }
    

    // Method to remove a pizza from the cart
    removeFromCart(pizzaName) {
        // Find the index of the pizza in the cart
        const index = this.cartItems.findIndex(item => item.name === pizzaName);
        
        // If pizza is found in the cart
        if (index !== -1) {
            const item = this.cartItems[index];
            
            // If pizza quantity is more than 1, decrease its quantity
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                // If pizza quantity is 1, remove it from the cart
                this.cartItems.splice(index, 1);
            }
        }

        // Saves cart in local storage
        this.saveCartToLocalStorage();
    }

    // Method that saves cart in local storage
    saveCartToLocalStorage() {
        localStorage.setItem('cartItems', JSON.stringify(this.cartItems));
    }
}
*/

// Modell for pizzaene
window.pizzas = [
    { name: "Ham", category: "gluten-free", description: "Ham og oregano. Contains: milk, wheat" },
    { name: "Pepperoni", category: "italian", description: "Pepperoni and oregano. Contains: milk, wheat" },
    { name: "Ham and Pepperoni", category: "lactose-free" , description: "Ham, pepperoni and oregano. Contains: milk, wheat" },
    { name: "Tropical", category: "american", description: "Pepperoni, pineapple and oregano. Contains: milk, wheat" },
    { name: "Ham and mushroom", category: "american" , description: "Ham, marinated mushrooms and oregano. Contains: milk, wheat" },
    { name: "Pepper steak", category: "american", description: "Marinated beef, paprika and oregano. Contains: milk, wheat"},
    { name: "Chicken dinner", category: "chicago", description: "Marinated chicken, corn, leek and red pepper. Contains: milk, wheat, soya" },
    { name: "Beef'n ham", category: "chicago", description: "Marinated beef, ham and oregano. Contains: milk, wheat" },
    { name: "The green", category: "chicago", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato, kale, mozzarella and Peppes cheese mixture. Topped with freshly ground pepper and lime zest. Contains: milk, wheat. Olives may contain olive stones" },
    { name: "Garden", category: "chicago", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato and kale. The cheese has been replaced with one tasty vegan aioli. Topped with freshly ground pepper and lime zest. Contains: wheat, mustard. Olives may contain olive stones" },
    { name: "Thai chicken", category: "italian", description: "Satay-marinated chicken, paprika, red onion, pineapple, satay sauce and peanuts. Topped with fresh coriander and lime zest. Contains: milk, wheat, soya, peanut" },
    { name: "Rio grande", category: "italian", description: "Taco-seasoned minced meat with salsa, jalapeños, paprika and nachips. Topped with lime zest. Contains: milk, wheat" }
];




