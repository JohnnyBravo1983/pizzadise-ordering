// Author: Henrik Paus Torgersen
// Date: 2024-05-19

/**
 * An array of pizza objects.
 * @type {Array}
 */
window.pizzas = [
    { pizzaName: "Ham", type: "gluten-free", category: "pizza", description: "Ham og oregano. Contains: milk, wheat", price: 150, size: "", extraToppings: [] },
    { pizzaName: "Pepperoni", type: "italian",  category: "pizza", description: "Pepperoni and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []  },
    { pizzaName: "Ham and Pepperoni", type: "lactose-free",  category: "pizza" , description: "Ham, pepperoni and oregano. Contains: milk, wheat", price: 200, size: "", extraToppings: []   },
    { pizzaName: "Tropical", type: "american",  category: "pizza", description: "Pepperoni, pineapple and oregano. Contains: milk, wheat", price: 180, size: "", extraToppings: []   },
    { pizzaName: "Ham and mushroom", type: "american",  category: "pizza" , description: "Ham, marinated mushrooms and oregano. Contains: milk, wheat", price: 190, size: "", extraToppings: []   },
    { pizzaName: "Pepper steak", type: "american",  category: "pizza", description: "Marinated beef, paprika and oregano. Contains: milk, wheat", price: 250, size: "", extraToppings: []  },
    { pizzaName: "Chicken dinner", type: "chicago",  category: "pizza", description: "Marinated chicken, corn, leek and red pepper. Contains: milk, wheat, soya", price: 230, size: "", extraToppings: []   },
    { pizzaName: "Beef'n ham", type: "chicago",  category: "pizza", description: "Marinated beef, ham and oregano. Contains: milk, wheat", price: 210, size: "", extraToppings: []   },
    { pizzaName: "The green", type: "chicago",  category: "pizza", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato, kale, mozzarella and Peppes cheese mixture. Topped with freshly ground pepper and lime zest. Contains: milk, wheat. Olives may contain olive stones", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Garden", type: "chicago",  category: "pizza", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato and kale. The cheese has been replaced with one tasty vegan aioli. Contains: wheat, mustard. Olives may contain olive stones", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Thai chicken", type: "italian",  category: "pizza", description: "Satay-marinated chicken, paprika, red onion, pineapple, satay sauce and peanuts. Topped with fresh coriander and lime zest. Contains: milk, wheat, soya, peanut", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Rio grande", type: "italian",  category: "pizza", description: "Taco-seasoned minced meat with salsa, jalapeños, paprika and nachips. Topped with lime zest. Contains: milk, wheat", price: 160, size: "", extraToppings: []     }
];

/**
 * A model for managing a shopping cart.
 * @type {Object}
 */
let ShoppingCartModel = {
    
    /**
     * An array of items in the shopping cart.
     * @type {Array}
     */
    items: [],


     /**
     * Adds an item to the shopping cart.
     * @param {Object} item - The item to add.
     */
     addItem: function(item) {
        this.items.push(item);
        this.sortItemsByCategory(); // Sorter elementene etter kategori
        this.saveCart();
        console.log('Item added to cart:', item);
    },

    /**
     * Removes an item from the shopping cart.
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
     * Saves the current state of the shopping cart to local storage.
     */
    saveCart: function() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
        console.log('Cart saved to local storage:', this.items);
    },

    /**
     * Loads the shopping cart state from local storage.
     */
    loadCart: function() {
        const storedCart = localStorage.getItem('shoppingCart');
        if (storedCart) {
            this.items = JSON.parse(storedCart);
            this.sortItemsByCategory(); // Sorter elementene etter lasting
            console.log('Cart loaded from local storage:', this.items);
        } else {
            console.log('No saved cart found in local storage');
        }
    },

    /**
     * Sorterer elementene i handlekurven etter kategori.
     */
    sortItemsByCategory: function() {
        this.items.sort((a, b) => {
            if (a.category === 'pizza' && b.category !== 'pizza') return -1;
            if (a.category !== 'pizza' && b.category === 'pizza') return 1;
            return 0;
        });
    }
};





