// Function to filter and display pizzas based on category
window.filterSelection = function(category) {
    console.log("Category selected:", category); // Log the category parameter
    window.clearPizza(); // Clear the pizza container
    const pizzas = window.pizzas; // Get pizzas data
    console.log("Pizzas data:", pizzas); // Log the pizzas data to ensure it's accessible

    // Check if the category is "all" or specific category
    if (category === "all") {
        // If "all", display all pizzas
        pizzas.forEach(pizza => window.showPizza(pizza));
    } else {
        // If specific category, filter pizzas by category and display
        pizzas.filter(pizza => pizza.category === category)
              .forEach(pizza => window.showPizza(pizza));
    }

    // Reattach event listeners after displaying pizzas
    attachEventListeners();
};

// Add event listeners to category buttons
document.querySelectorAll('.button').forEach(item => {
    item.addEventListener('click', event => {
        const category = event.target.getAttribute('data-category');
        window.filterSelection(category);
    });
});

// Attach event listeners function
function attachEventListeners() {
    document.querySelectorAll('.select-pizza-button').forEach(function(button, index) {
        button.addEventListener('click', function() {
            const pizzaNameElement = button.parentNode.querySelector('h3');
            //console.log('Pizza name element:', pizzaNameElement);
            if (pizzaNameElement) {
                const pizzaName = pizzaNameElement.innerText.trim(); // Trim whitespace
                const pizza = window.pizzas.find(pizza => pizza.pizzaName === pizzaName);
                if (pizza) {
                    const item = {
                        name: pizza.pizzaName,
                        category: pizza.category,
                        price: pizza.price,
                        size: pizza.size,
                        extraToppings:pizza.extraToppings
                        // Add more properties as needed
                    };
                    ShoppingCartModel.addItem(item);
                    ShoppingCartView.renderCart(ShoppingCartModel.items);
                } else {
                    console.error('Could not find pizza with name:', pizzaName);
                }
            } else {
                console.error('Could not find pizza name element');
            }
        });
    });
}

// Call filterSelection function with "all" category when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    window.filterSelection("all");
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
        //console.log('Item removed from cart at index:', index);
    }
});
