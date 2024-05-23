

/**
 * Author: Henrik Paus Torgersen and Kristian Holte Thue
 * Date: 2024-05-19
 * Attach event listener to the parent element of remove buttons
 * @param {HTMLElement} cartContainer - The parent element of remove buttons
 * @param {ShoppingCartModel} ShoppingCartModelAccesories - The shopping cart model
 * @param {ShoppingCartView} ShoppingCartViewAccesories - The shopping cart view
 */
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

/**
 * Render the view after loading items
 * @param {ShoppingCartView} ShoppingCartViewAccesories - The shopping cart view
 * @param {Array} items - The items to render in the shopping cart view
 */
ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);

/**
 * Attach event listener to detect when a drink is added
 * @param {HTMLElement} addDrinkButton - The button to add a drink
 * @param {ShoppingCartModel} ShoppingCartModelAccesories - The shopping cart model
 * @param {ShoppingCartView} ShoppingCartViewAccesories - The shopping cart view
 */
const addDrinkButton = document.getElementById('addDrink');
addDrinkButton.addEventListener('click', function() {
    const selectedDrink = document.getElementById('drink-dropdown').value;
    //const quantity = parseInt(document.querySelector('.quantity-input').value) || 1;

    const price = calculatePrice(selectedDrink, "drinks");

    const drinkItem = {
        name: selectedDrink,
        category: "drinks",
        price: price //* quantity
    };
    ShoppingCartModelAccesories.addItem(drinkItem);
    ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);
});

/**
 * Attach event listener to detect when a sauce is added
 * @param {HTMLElement} addSauceButton - The button to add a sauce
 * @param {ShoppingCartModel} ShoppingCartModelAccesories - The shopping cart model
 * @param {ShoppingCartView} ShoppingCartViewAccesories - The shopping cart view
 */
const addSauceButton = document.getElementById('addSauce');
addSauceButton.addEventListener('click', function() {
    const selectedSauce = document.getElementById('sauce-dropdown').value;
    //const quantity = parseInt(document.querySelector('.quantity-input').value) || 1;
    const price = calculatePrice(selectedSauce, "sauce");
    const sauceItem = {
        name: selectedSauce,
        category: "sauce",  
        price: price //* quantity
    };
    ShoppingCartModelAccesories.addItem(sauceItem);
    ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items);
});

/**
 * Function to calculate the price of a drink or sauce
 * @param {string} itemName - The name of the item
 * @param {string} category - The category of the item
 * @returns {number} The price of the item
 */
function calculatePrice(itemName, category) {
    // Find the item in the accessories array
    const item = window.accesories.find(acc => acc.name === itemName && acc.category === category);
    if (item) {
        return item.price;
    } else {
        console.error("Item not found in the accessories array:", itemName);
        return 0; // Or whatever default price you want to set
    }
}