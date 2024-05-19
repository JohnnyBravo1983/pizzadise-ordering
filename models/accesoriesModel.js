// Author: Henrik Paus Torgersen
// Date: 2024-05-19

/**
 * List of available accesories.
 * @type {Array}
 */
window.accesories = [
    { name: "Cola", category: "drinks",  price: 50},
    { name: "Fanta", category: "drinks",  price: 50},
    { name: "Sprite", category: "drinks",  price: 50},
    { name: "Burn", category: "drinks",  price: 50},

    { name: "Garlic", category: "sauce",  price: 30},
    { name: "Mayo", category: "sauce",  price: 30},
    { name: "Ketchup", category: "sauce",  price: 30},
    { name: "ustard", category: "sauce",  price: 30},
];

/**
 * Model for the shopping cart.
 * @type {Object}
 */
let ShoppingCartModelAccesories = {
    /**
     * Items in the shopping cart.
     * @type {Array}
     */
    items: [],

    /**
     * Add an item to the shopping cart.
     * @param {Object} item - The item to add.
     */
    addItem: function(item) {
        this.items.push(item);
        this.saveCart();
        console.log('Item added to cart:', item);
    },

    /**
     * Remove an item from the shopping cart.
     * @param {number} index - The index of the item to remove.
     */
    removeItem: function(index) {
        if (index < 0 || index >= this.items.length) {
            console.error('Invalid index for removing item from cart');
            return;
        }
        this.items.splice(index, 1);
        this.saveCart();
        console.log('Item removed from cart at index:', index);
    },

    /**
     * Save the shopping cart to local storage.
     */
    saveCart: function() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
        console.log('Cart saved to local storage:', this.items);
    },

    /**
     * Load the shopping cart from local storage.
     */
    loadCart: function() {
        const storedCart = localStorage.getItem('shoppingCart');
        if (storedCart) {
            this.items = JSON.parse(storedCart);
            console.log('Cart loaded from local storage:', this.items);
            //ShoppingCartViewAccesories.renderCart(this.items); // Render the view after loading items
        } else {
            console.log('No saved cart found in local storage');
        }
    }
};

// Load saved items from localStorage
ShoppingCartModelAccesories.loadCart();