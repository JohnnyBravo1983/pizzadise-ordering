// Wait for the DOM content to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    // Create an instance of SelectPizzaModel and SelectPizzaView
    const model = new SelectPizzaModel();
    const view = new SelectPizzaView();

    // Oppdater handlekurven med informasjon ved lasting av siden
    view.updateCartUI(model.cartItems);

    // Get all the select buttons for individual pizzas
    const selectButtons = document.querySelectorAll('.individual-pizza .button');

    // Add click event listeners to each select button
    selectButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Get the pizza name from the button's parent node
            const pizzaName = button.parentNode.querySelector('h3').innerText;
            
            // Add the selected pizza to the cart in the model
            model.addToCart(pizzaName);
            
            // Update the cart UI in the view
            view.updateCartUI(model.cartItems);
        });
    });

    // Add click event listener to the document to handle remove button clicks
    document.addEventListener('click', event => {
        // Check if the clicked element has the 'remove' class
        if (event.target.classList.contains('remove')) {
            // Get the pizza name from the clicked element's parent node
            const pizzaName = event.target.parentNode.querySelector('p').dataset.name;
            
            // Remove the selected pizza from the cart in the model
            model.removeFromCart(pizzaName);
            
            // Update the cart UI in the view
            view.updateCartUI(model.cartItems);
        }
    });
});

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
};

// Call filterSelection function with "all" category when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    window.filterSelection("all");
});

// Add click event listener to all buttons with class "button"
document.querySelectorAll(".button").forEach(button => {
    button.addEventListener("click", function(event) {
        const category = this.dataset.category; // Get category from data-category attribute of the clicked button
        console.log("Button clicked with category:", category); // Log the category
        window.filterSelection(category); // Call filterSelection function with the clicked category
       
        // Remove "selected" class from all buttons
        document.querySelectorAll(".button").forEach(btn => {
            btn.classList.remove("selected");
        });
        
        // Add "selected" class to the clicked button
        this.classList.add("selected");
    });
});
