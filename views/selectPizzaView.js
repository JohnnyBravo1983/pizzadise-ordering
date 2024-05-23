/**
 * @author Henrik Paus Torgersen
 * @date 2024-05-19
 * 
 * Function to display a pizza in the pizza container.
 * @param {Object} pizza - The pizza object to be displayed.
 * @param {string} pizza.pizzaName - The name of the pizza.
 * @param {string} pizza.description - The description of the pizza.
 * @param {number} pizza.price - The price of the pizza.
 * @param {string} pizza.category - The category of the pizza.
 * @returns {void}
 */
window.showPizza = function(pizza) {
    const pizzaElement = document.createElement("div");
    pizzaElement.className = `individual-pizza ${pizza.category}`; //idk om det skal være category eller type
    
    const pizzaImage = document.createElement("img");
    pizzaImage.src = pizza.imageUrl;
    pizzaImage.alt = pizza.pizzaName;
    const pizzaName = document.createElement("h3");
    pizzaName.textContent = pizza.pizzaName; // Display the pizza name
    const pizzaDescription = document.createElement("p");
    pizzaDescription.textContent = pizza.description; // Display the pizza description
    
    const pizzaPrice = document.createElement("p");
    pizzaPrice.textContent = "Price: " + pizza.price.toFixed(2) + " NOK"; // Display the pizza price
    const selectButton = document.createElement("button");
    selectButton.textContent = "Select";
    selectButton.classList.add("select-pizza-button"); // Add a class to the button
    // Append all elements to the pizza container
    pizzaElement.appendChild(pizzaImage);
    pizzaElement.appendChild(pizzaName);
    pizzaElement.appendChild(pizzaDescription);
    pizzaElement.appendChild(pizzaPrice);
    pizzaElement.appendChild(selectButton);
    document.querySelector(".pizza-container").appendChild(pizzaElement);
};

/**
 * Function to clear all pizzas from the pizza container.
 */
window.clearPizza = function() {
    document.querySelector(".pizza-container").innerHTML = "";
};
/**
 * Object to handle the view of the shopping cart.
 */
let ShoppingCartView = {
    /**
     * Function to render the shopping cart with the given items.
     * @function renderCart
     * @memberof ShoppingCartView
     * @param {Array} items - The items to be displayed in the shopping cart.
     * @param {Object} items[].name - The name of the item.
     * @param {number} items[].price - The price of the item.
     * @returns {void}
     */
    renderCart: function(items) {
        const cartContainer = document.querySelector('.shopping-cart');
        // Clear previous content
        cartContainer.innerHTML = '';
        const cartTitle = document.createElement('h1');
        cartTitle.textContent = 'Shopping Cart';
        cartContainer.appendChild(cartTitle);
        const cartList = document.createElement('ul');
        cartContainer.appendChild(cartList);
        let totalPrice = 0; // Variable to store the total price
        items.forEach(function(item, index) {
            const cartItem = document.createElement('li');
           
            // Display item name
            const itemInfo = document.createElement('span');
            if (item.type === 'american' || item.type === 'italian' || item.type === 'chicago' || item.type === 'gluten-free' || item.type === 'lactose-free') {
                itemInfo.textContent = `${item.name} | ${item.type}`;
            } else if (item.type === 'drink' || item.type === 'sauce') {
                itemInfo.textContent = `${item.name}`;
            } else {
                itemInfo.textContent = item.name;
            }
            cartItem.appendChild(itemInfo);
            
            // Add item price to the total price
            totalPrice += item.price;
            
            // Create remove button
            const removeButton = document.createElement('button');
            removeButton.textContent = 'Remove';
            removeButton.classList.add('remove-button');
            removeButton.dataset.index = index; // Set index as a data attribute
            
            // Attach click event listener to remove button
            removeButton.addEventListener('click', function() {
                //ShoppingCartController.removeItem(index);
                ShoppingCartView.renderCart(ShoppingCartModel.items); // Update the view after removing item
            });
            // Append remove button to cart item
            cartItem.appendChild(removeButton);
            cartList.appendChild(cartItem);
            // Add space between items
            cartItem.appendChild(document.createElement('br'));
            // Add space between items
            cartItem.appendChild(document.createElement('br'));
        });
        // Create element to display total price
        const totalPriceElement = document.createElement('p');
        totalPriceElement.textContent = `Total Price: ${totalPrice.toFixed(2)} NOK`;
        cartContainer.appendChild(totalPriceElement);
    }
};
