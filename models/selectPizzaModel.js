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
