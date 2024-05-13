
window.showPizza = function(pizza) {
    const pizzaElement = document.createElement("div");
    pizzaElement.className = `individual-pizza ${pizza.category}`;
    
    const pizzaImage = document.createElement("img");
    pizzaImage.src = "../assets/images/Pizza-placeholder-img.jpg"; // Placeholder image
    pizzaImage.alt = "Pizza";

    const pizzaName = document.createElement("h3");
    pizzaName.textContent = pizza.pizzaName; // Display the pizza name

    const pizzaDescription = document.createElement("p");
    pizzaDescription.textContent = pizza.description; // Display the pizza description

    const selectButton = document.createElement("button");
    selectButton.textContent = "Select";
    selectButton.classList.add("select-pizza-button"); // Add a class to the button

    // Append all elements to the pizza container
    pizzaElement.appendChild(pizzaImage);
    pizzaElement.appendChild(pizzaName);
    pizzaElement.appendChild(pizzaDescription);
    pizzaElement.appendChild(selectButton);

    document.querySelector(".pizza-container").appendChild(pizzaElement);
};



window.clearPizza = function() {
    document.querySelector(".pizza-container").innerHTML = "";
};




let ShoppingCartView = {
    renderCart: function(items) {
        const cartContainer = document.querySelector('.shopping-cart');
        // Clear previous content
        cartContainer.innerHTML = '';

        const cartTitle = document.createElement('h1');
        cartTitle.textContent = 'Shopping Cart';
        cartContainer.appendChild(cartTitle);

        const cartList = document.createElement('ul');
        cartContainer.appendChild(cartList);

        items.forEach(function(item, index) {
            const cartItem = document.createElement('li');
            cartItem.textContent = item.name; // Assuming 'name' is the property that holds the pizza name
            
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
        });
    }
};
