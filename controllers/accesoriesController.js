
// Attach event listener to the parent element of remove buttons
const cartContainer = document.querySelector('.shopping-cart');
cartContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('remove-button')) {
        // Get the index of the item to remove from the data-index attribute
        let index = parseInt(event.target.dataset.index);
        // Remove the item from the shopping cart model
        ShoppingCartModelAccesories.removeItem(index);
        // Re-render the shopping cart view to reflect the changes
        ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);
    }
});

// Load saved items from localStorage
ShoppingCartModelAccesories.loadCart();

// Update the view with loaded items
ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);
