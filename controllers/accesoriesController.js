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

// Render the view after loading items
ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);

// Attach event listener to detect when a drink is added
const addDrinkButton = document.getElementById('addDrink');
addDrinkButton.addEventListener('click', function() {
    const selectedDrink = document.getElementById('drink-dropdown').value;
    //const quantity = parseInt(document.querySelector('.quantity-input').value) || 1;
    const drinkItem = {
        name: selectedDrink,
        category: "drinks",
        price: calculatePrice(selectedDrink) //* quantity
    };
    ShoppingCartModelAccesories.addItem(drinkItem);
    ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);
});

// Attach event listener to detect when a sauce is added
const addSauceButton = document.getElementById('addSauce');
addSauceButton.addEventListener('click', function() {
    const selectedSauce = document.getElementById('sauce-dropdown').value;
    //const quantity = parseInt(document.querySelector('.quantity-input').value) || 1;
    const sauceItem = {
        name: selectedSauce,
        category: "sauce",
        price: calculatePrice(selectedSauce) //* quantity
    };
    ShoppingCartModelAccesories.addItem(sauceItem);
    ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);
});

// Function to calculate the price of a drink or sauce
function calculatePrice(itemName) {
    // Add your price calculation logic here based on the itemName
    // For demonstration, let's assume all items have the same price

}