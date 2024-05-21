// Author: Henrik Paus Torgersen
// Date: 2024-05-19
/**
 * Function to filter and display pizzas based on type
 * @param {string} type - The type of pizza to filter by
 */
/**
 * Function to filter and display pizzas based on type
 * @param {string} type - The type of pizza to filter by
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
 * Attach event listeners function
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

// Call filterSelection function with "american" type when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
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
