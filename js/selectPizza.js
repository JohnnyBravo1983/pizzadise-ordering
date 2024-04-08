document.addEventListener("DOMContentLoaded", function() {
    // Get all the select buttons
    var selectButtons = document.querySelectorAll('.individual-pizza .button');

    // Add event listener to each select button
    selectButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Get the pizza details
            var pizzaName = this.parentNode.querySelector('h3').innerText;
            var pizzaDescription = this.parentNode.querySelector('p').innerText;

            // Create a new cart item element
            var cartItem = document.createElement('div');
            cartItem.innerHTML = '<p>1x ' + pizzaName + '</p><button class="button remove">Remove</button>';

            // Append the cart item to the shopping cart
            var shoppingCart = document.querySelector('.shopping-cart');
            shoppingCart.appendChild(cartItem);

            // Add event listener to the remove button of the newly added cart item
            var removeButton = cartItem.querySelector('.remove');
            removeButton.addEventListener('click', function() {
                cartItem.remove();
            });
        });
    });
});