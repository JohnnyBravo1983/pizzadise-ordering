/**
 * Author: Henrik Paus Torgersen
 * Date: 2024-05-19
 * 
 * This script provides functionality for filtering and displaying pizzas based on type, handling pizza selection, managing a shopping cart, and updating the view accordingly.
 * 
 * @param {string} type - The type of pizza to filter by.
 */
window.filterSelection = function(type) {
    console.log("type selected:", type); // Log the type parameter
    window.clearPizza(); // Clear the pizza container
    const pizzas = window.pizzas; // Get pizzas data
    console.log("Pizzas data:", pizzas); // Log the pizzas data to ensure it's accessible

    // Remove active class from all buttons
    document.querySelectorAll('.filtering-button').forEach(item => {
        item.classList.remove('active');
    });

    // Filter pizzas by type and display
    pizzas.filter(pizza => pizza.type === type)
          .forEach(pizza => window.showPizza(pizza));

    // Add active class to the clicked button
    document.querySelector(`.filtering-button[data-type="${type}"]`).classList.add('active');

    // Reattach event listeners after displaying pizzas
    attachEventListeners();
};

// Add event listeners to type buttons
document.querySelectorAll('.filtering-button').forEach(item => {
    item.addEventListener('click', event => {
        const type = event.target.getAttribute('data-type');
        window.filterSelection(type);
    });
});

/**
 * Function to attach event listeners to pizza selection buttons.
 * This function is responsible for adding a click event listener to each pizza selection button.
 * When a button is clicked, it retrieves the pizza name and type from the button's parent element and the active filtering button.
 * It then finds the corresponding pizza object in the pizzas array using the pizza name and type.
 * If the pizza is found, it creates a new item object with the pizza's properties and adds it to the shopping cart model.
 * Finally, it re-renders the shopping cart view to reflect the changes.
 */
function attachEventListeners() {
    document.querySelectorAll('.select-pizza-button').forEach(function(button, index) {
        button.addEventListener('click', function() {
            const pizzaNameElement = button.parentNode.querySelector('h3');
            if (pizzaNameElement) {
                const pizzaName = pizzaNameElement.innerText.trim(); // Trim whitespace
                const filteredType = document.querySelector('.filtering-button.active').getAttribute('data-type');
                const pizza = window.pizzas.find(pizza => pizza.pizzaName === pizzaName && pizza.type === filteredType);
                if (pizza) {
                    const item = {
                        name: pizza.pizzaName,
                        category: pizza.category,
                        type: pizza.type,
                        price: pizza.price,
                        size: pizza.size,
                        extraToppings: pizza.extraToppings
                        // Add more properties as needed
                    };
                    ShoppingCartModel.addItem(item);
                    ShoppingCartView.renderCart(ShoppingCartModel.items);
                } else {
                    console.error('Could not find pizza with name and type:', pizzaName, filteredType);
                }
            } else {
                console.error('Could not find pizza name element');
            }
        });
    });
}

/**
 * This function is called when the DOM is fully loaded.
 * It filters the pizzas by the "american" type and sets the "american" button as active.
 */
document.addEventListener("DOMContentLoaded", () => {
    // Call the filterSelection function with "american" type
    window.filterSelection("american");
    
    // Set active class for the default "american" button
    document.querySelector('.filtering-button[data-type="american"]').classList.add('active');
});

// Load saved items from localStorage
ShoppingCartModel.loadCart();
    
// Update the view with loaded items
ShoppingCartView.renderCart(ShoppingCartModel.items);

// Attach event listener to the parent element of remove buttons
const cartContainer = document.querySelector('.shopping-cart');
cartContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('remove-button')) {
        // Get the index of the item to remove from the data-index attribute
        let index = parseInt(event.target.dataset.index);
        // Remove the item from the shopping cart model
        ShoppingCartModel.removeItem(index);
        // Re-render the shopping cart view to reflect the changes
        ShoppingCartView.renderCart(ShoppingCartModel.items);
        console.log('Item removed from cart at index:', index);
    }
});
