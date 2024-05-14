let ShoppingCartViewAccesories = {
    renderCart: function(items) {
        console.log("Rendering shopping cart with items:", items); // Log the items being rendered

        const cartList = document.querySelector('.shopping-cart');
        console.log("Cart list element:", cartList); // Log the cart list element
        
        // Clear previous content
        cartList.innerHTML = '';
        console.log("Cleared previous content");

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
                console.log("Remove button clicked for item at index:", index);
                ShoppingCartViewAccesories.renderCart(ShoppingCartModelAccesories.items); // Update the view after removing item
            });

            // Append remove button to cart item
            cartItem.appendChild(removeButton);

            cartList.appendChild(cartItem);
        });

        // Update total price element
        const totalPriceElement = document.querySelector('.total-price');
        console.log("Total price element:", totalPriceElement); // Log the total price element
        totalPriceElement.textContent = `Total Price: $${totalPrice.toFixed(2)}`;
        console.log("Updated total price:", totalPrice.toFixed(2)); // Log the updated total price
    }
};
