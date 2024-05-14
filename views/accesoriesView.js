let ShoppingCartViewAccesories = {
    renderCart: function(items) {
        const cartList = document.querySelector('.shopping-cart');
        // Clear previous content
        cartList.innerHTML = '';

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
                ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items); // Update the view after removing item
            });

            // Append remove button to cart item
            cartItem.appendChild(removeButton);

            cartList.appendChild(cartItem);
        });

        // Update total price element
        const totalPriceElement = document.querySelector('.total-price');
        totalPriceElement.textContent = `Total Price: $${totalPrice.toFixed(2)}`;
    }
};