let ShoppingCartViewAccesories = {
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
            itemInfo.textContent = `${item.name}`;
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
                //ShoppingCartView.renderCart(ShoppingCartModel.items); // Update the view after removing item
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




