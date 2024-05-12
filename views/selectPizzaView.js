class SelectPizzaView {
    // Constructor to initialize the cartContainer element
    constructor() {
        this.cartContainer = document.querySelector('.shopping-cart-item');
        // Call the updateCartUI method immediately after creating an instance
        this.updateCartUI([]);
    }

    // Method to update the cart UI based on the cartItems data
    
    updateCartUI(cartItems) {
        // Clear the cart container
        this.cartContainer.innerHTML = '';
    
        // Convert object values to an array and then loop through each cart item
        Object.values(cartItems).forEach(item => {
            // Create a new div element for each cart item
            const cartItem = document.createElement('div');
    
            // Set inner HTML for the cart item with quantity, name, and remove button
            cartItem.innerHTML = `
                <p data-name="${item.name}">
                    <span class="quantity">${item.quantity}</span>x ${item.name}
                </p>
                <button class="button remove">Remove</button>
                <br>
                <br>
                <hr>
            `;
            
            // Append the cart item to the cart container
            this.cartContainer.appendChild(cartItem);
        });
    }
    




}
