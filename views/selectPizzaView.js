class SelectPizzaView {
    constructor() {
        this.cartContainer = document.querySelector('.shopping-cart-item');
    }

    updateCartUI(cartItems) {
        this.cartContainer.innerHTML = '';
        cartItems.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.innerHTML = `<p data-name="${item.name}"><span class="quantity">${item.quantity}</span>x ${item.name}</p><button class="button remove">Remove</button> <br><br> <hr>`;
            this.cartContainer.appendChild(cartItem);
        });
    }
}
