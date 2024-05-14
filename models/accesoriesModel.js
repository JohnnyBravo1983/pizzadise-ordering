window.accesories = [
    { name: "cola", category: "drinks",  price: 50},
    { name: "fanta", category: "drinks",  price: 50},
    { name: "sprite", category: "drinks",  price: 50},
    { name: "burn", category: "drinks",  price: 50},

    { name: "garlic", category: "sauce",  price: 30},
    { name: "mayo", category: "sauce",  price: 30},
    { name: "ketchup", category: "sauce",  price: 30},
    { name: "mustard", category: "sauce",  price: 30},
];

// Define the model first
let ShoppingCartModelAccesories = {
    items: [],

    addItem: function(item) {
        this.items.push(item);
        this.saveCart();
        console.log('Item added to cart:', item);
    },

    removeItem: function(index) {
        if (index < 0 || index >= this.items.length) {
            console.error('Invalid index for removing item from cart');
            return;
        }
        this.items.splice(index, 1);
        this.saveCart();
        console.log('Item removed from cart at index:', index);
    },

    saveCart: function() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
        console.log('Cart saved to local storage:', this.items);
    },

    loadCart: function() {
        const storedCart = localStorage.getItem('shoppingCart');
        if (storedCart) {
            this.items = JSON.parse(storedCart);
            console.log('Cart loaded from local storage:', this.items);
            // ShoppingCartViewAccesories.renderCart(this.items); // Render the view after loading items
        } else {
            console.log('No saved cart found in local storage');
        }
    }
};

// Define the view
let ShoppingCartViewAccesories = {
    renderCart: function(items) {
        // Your rendering logic here
    }
};

// Load saved items from localStorage
ShoppingCartModelAccesories.loadCart();
