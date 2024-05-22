/**
 * Author: Henrik Paus Torgersen
 * Date: 2024-05-19
 * An array of pizza objects.
 * @type {Array}
 */
window.pizzas = [
    { pizzaName: "Margherita", type: "american", category: "pizza", description: "With delicious buffalo mozzarella, fresh tomatoes, and basil from our garden and our special tomato sauce. Gluten Free. Contains: milk", price: 150, size: "", extraToppings: [], imageUrl: "../assets/images/margherita.webp" },
    { pizzaName: "Ham And Mushroom", type: "american", category: "pizza", description: "With traditional prosciutto ham, fresh mushrooms, the chef's secret cheese selection, and our special tomato sauce. Gluten free. Contains: milk", price: 200, size: "", extraToppings: [], imageUrl: "../assets/images/hamandmushrooms.webp" },
    { pizzaName: "Chicken and Fresh Veggies", type: "american", category: "pizza", description: "Chicken breast fillet from ecological fresh feed farm chicken. With the chef's fresh vegetable selection and buffalo mozzarella with our special tomato sauce. Contains: milk, wheat", price: 210, size: "", extraToppings: [], imageUrl: "../assets/images/chickenveggies.webp" },
    { pizzaName: "Beef and Pepper", type: "american", category: "pizza", description: "Wagyu beef, fresh yellow and red peppers with mozzarella and Kraft parmesan and our special tomato sauce. Contains: milk, wheat", price: 210, size: "", extraToppings: [], imageUrl: "../assets/images/beefandpepper.webp" },
    { pizzaName: "Beef and Ham", type: "american", category: "pizza", description: "Wagyu beef, prosciutto ham, fresh mozzarella, Kraft parmesan, and our special tomato sauce. Contains: milk, wheat", price: 250, size: "", extraToppings: [], imageUrl: "../assets/images/hamandbeef.webp" },
    { pizzaName: "Fresh Veggies", type: "american", category: "pizza", description: "With the chef's fresh vegetable selection, the chef's secret cheese selection, and our special tomato sauce.", price: 250, size: "", extraToppings: [], imageUrl: "../assets/images/veggies.webp" },
    // Italian
    { pizzaName: "Margherita", type: "italian", category: "pizza", description: "With delicious buffalo mozzarella, fresh tomatoes, and basil from our garden and our special tomato sauce. Gluten Free. Contains: milk", price: 150, size: "", extraToppings: [], imageUrl: "../assets/images/margherita.webp" },
    { pizzaName: "Ham And Mushroom", type: "italian", category: "pizza", description: "With traditional prosciutto ham, fresh mushrooms, the chef's secret cheese selection, and our special tomato sauce. Gluten free. Contains: milk", price: 200, size: "", extraToppings: [], imageUrl: "../assets/images/hamandmushrooms.webp" },
    { pizzaName: "Chicken and Fresh Veggies", type: "italian", category: "pizza", description: "Chicken breast fillet from ecological fresh feed farm chicken. With the chef's fresh vegetable selection and buffalo mozzarella with our special tomato sauce. Contains: milk, wheat", price: 210, size: "", extraToppings: [], imageUrl: "../assets/images/chickenveggies.webp" },
    { pizzaName: "Beef and Pepper", type: "italian", category: "pizza", description: "Wagyu beef, fresh yellow and red peppers with mozzarella and Kraft parmesan and our special tomato sauce. Contains: milk, wheat", price: 210, size: "", extraToppings: [], imageUrl: "../assets/images/beefandpepper.webp" },
    { pizzaName: "Beef and Ham", type: "italian", category: "pizza", description: "Wagyu beef, prosciutto ham, fresh mozzarella, Kraft parmesan, and our special tomato sauce. Contains: milk, wheat", price: 250, size: "", extraToppings: [], imageUrl: "../assets/images/hamandbeef.webp" },
    { pizzaName: "Fresh Veggies", type: "italian", category: "pizza", description: "With the chef's fresh vegetable selection, the chef's secret cheese selection, and our special tomato sauce.", price: 250, size: "", extraToppings: [], imageUrl: "../assets/images/veggies.webp" },
  
 // Chicago
    { pizzaName: "Margherita", type: "chicago", category: "pizza", description: "With delicious buffalo mozzarella, fresh tomatoes, and basil from our garden and our special tomato sauce. Gluten Free. Contains: milk", price: 150, size: "", extraToppings: [], imageUrl: "../assets/images/margherita.webp" },
    { pizzaName: "Ham And Mushroom", type: "chicago", category: "pizza", description: "With traditional prosciutto ham, fresh mushrooms, the chef's secret cheese selection, and our special tomato sauce. Gluten free. Contains: milk", price: 200, size: "", extraToppings: [], imageUrl: "../assets/images/hamandmushrooms.webp" },
    { pizzaName: "Chicken and Fresh Veggies", type: "chicago", category: "pizza", description: "Chicken breast fillet from ecological fresh feed farm chicken. With the chef's fresh vegetable selection and buffalo mozzarella with our special tomato sauce. Contains: milk, wheat", price: 210, size: "", extraToppings: [], imageUrl: "../assets/images/chickenveggies.webp" },
    { pizzaName: "Beef and Pepper", type: "chicago", category: "pizza", description: "Wagyu beef, fresh yellow and red peppers with mozzarella and Kraft parmesan and our special tomato sauce. Contains: milk, wheat", price: 210, size: "", extraToppings: [], imageUrl: "../assets/images/beefandpepper.webp" },
    { pizzaName: "Beef and Ham", type: "chicago", category: "pizza", description: "Wagyu beef, prosciutto ham, fresh mozzarella, Kraft parmesan, and our special tomato sauce. Contains: milk, wheat", price: 250, size: "", extraToppings: [], imageUrl: "../assets/images/hamandbeef.webp" },
    { pizzaName: "Fresh Veggies", type: "chicago", category: "pizza", description: "With the chef's fresh vegetable selection, the chef's secret cheese selection, and our special tomato sauce.", price: 250, size: "", extraToppings: [], imageUrl: "../assets/images/veggies.webp" },
 
 // Gluten free
 { pizzaName: "Ham And Mushroom", type: "gluten-free", category: "pizza", description: "With traditional prosciutto ham, fresh mushrooms, the chef's secret cheese selection, and our special tomato sauce. Gluten free. Contains: milk", price: 300, size: "", extraToppings: [], imageUrl: "../assets/images/hamandmushrooms.webp" },
 // Lactose free
 { pizzaName: "Ham And Mushroom", type: "lactose-free", category: "pizza", description: "With traditional prosciutto ham, fresh mushrooms, the chef's secret cheese selection, and our special tomato sauce. Gluten free. Contains: milk", price: 300, size: "", extraToppings: [], imageUrl: "../assets/images/hamandmushrooms.webp" },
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
     * Sorts the items in the shopping cart by category.
     * Moves 'pizza' items to the beginning of the array.
     */
    sortItemsByCategory: function() {
        this.items.sort((a, b) => {
            if (a.category === 'pizza' && b.category !== 'pizza') return -1;
            if (a.category !== 'pizza' && b.category === 'pizza') return 1;
            return 0;
        });
    }
};
