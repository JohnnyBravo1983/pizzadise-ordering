window.addEventListener('load', function() {
    // Load saved items from localStorage
    ShoppingCartModel.loadCart();
    
    // Update the view with loaded items
    ShoppingCartView.renderCart(ShoppingCartModel.items);

    // Function to attach event listeners to select buttons
    function attachEventListeners() {
        document.querySelectorAll('.select-pizza-button').forEach(function(button, index) {
            button.addEventListener('click', function() {
                let item = {
                    name: button.parentNode.querySelector('h3').innerText,
                };
                ShoppingCartModel.addItem(item);
                ShoppingCartView.renderCart(ShoppingCartModel.items); // Update the view
                console.log('Item added to cart:', item);
            });
        });
    }

    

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
            console.log('Item removed from c    art at index:', index);
        }
    });
});
