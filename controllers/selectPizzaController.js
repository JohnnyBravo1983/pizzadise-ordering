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
