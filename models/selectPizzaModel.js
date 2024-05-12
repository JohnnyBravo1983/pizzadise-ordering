class SelectPizzaModel {
    // Constructor to initialize the cartItems array
    constructor() {
        // Initialize cartItems array by retrieving data from Local Storage
        this.cartItems = JSON.parse(localStorage.getItem('cartItems')) || {};
    }

    // Method to add a pizza to the cart
    addToCart(pizzaName) {
        // Check if the pizza is already in the cart
        const existingCartItem = this.cartItems[pizzaName];
        
        // If pizza already exists in the cart, increase its quantity
        if (existingCartItem) {
            existingCartItem.quantity++;
        } else {
            // If pizza doesn't exist in the cart, add it with a quantity of 1
            this.cartItems[pizzaName] = { 
                name: pizzaName, 
                quantity: 1,
                size: '', // Initialize size as blank
                toppings: [] // Initialize toppings as an empty array
            };
        }
    
        // Saves cart in local storage
        this.saveCartToLocalStorage();
    }
    
    

    // Method to remove a pizza from the cart
    removeFromCart(pizzaName) {
        // Check if the pizza exists in the cart
        if (this.cartItems[pizzaName]) {
            // If pizza quantity is more than 1, decrease its quantity
            if (this.cartItems[pizzaName].quantity > 1) {
                this.cartItems[pizzaName].quantity--;
            } else {
                // If pizza quantity is 1, remove it from the cart
                delete this.cartItems[pizzaName];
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
