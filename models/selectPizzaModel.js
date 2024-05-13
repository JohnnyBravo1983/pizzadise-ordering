

// Modell for pizzaene
window.pizzas = [
    { pizzaName: "Ham", category: "gluten-free", description: "Ham og oregano. Contains: milk, wheat", price: 150, size: "", extraToppings: [] },
    { pizzaName: "Pepperoni", category: "italian", description: "Pepperoni and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []  },
    { pizzaName: "Ham and Pepperoni", category: "lactose-free" , description: "Ham, pepperoni and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Tropical", category: "american", description: "Pepperoni, pineapple and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Ham and mushroom", category: "american" , description: "Ham, marinated mushrooms and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Pepper steak", category: "american", description: "Marinated beef, paprika and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []  },
    { pizzaName: "Chicken dinner", category: "chicago", description: "Marinated chicken, corn, leek and red pepper. Contains: milk, wheat, soya", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Beef'n ham", category: "chicago", description: "Marinated beef, ham and oregano. Contains: milk, wheat", price: 160, size: "", extraToppings: []   },
    { pizzaName: "The green", category: "chicago", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato, kale, mozzarella and Peppes cheese mixture. Topped with freshly ground pepper and lime zest. Contains: milk, wheat. Olives may contain olive stones", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Garden", category: "chicago", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato and kale. The cheese has been replaced with one tasty vegan aioli. Topped with freshly ground pepper and lime zest. Contains: wheat, mustard. Olives may contain olive stones", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Thai chicken", category: "italian", description: "Satay-marinated chicken, paprika, red onion, pineapple, satay sauce and peanuts. Topped with fresh coriander and lime zest. Contains: milk, wheat, soya, peanut", price: 160, size: "", extraToppings: []   },
    { pizzaName: "Rio grande", category: "italian", description: "Taco-seasoned minced meat with salsa, jalapeños, paprika and nachips. Topped with lime zest. Contains: milk, wheat", price: 160, size: "", extraToppings: []     }
];


let ShoppingCartModel = {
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
        } else {
            console.log('No saved cart found in local storage');
        }
    }
};





