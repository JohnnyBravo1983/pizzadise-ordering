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
                ShoppingCartController.removeItem(index);
                ShoppingCartView.renderCart(ShoppingCartModel.items); // Update the view after removing item
            });

            // Append remove button to cart item
            cartItem.appendChild(removeButton);

            cartList.appendChild(cartItem);
        });
    }
};