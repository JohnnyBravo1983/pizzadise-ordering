document.addEventListener("DOMContentLoaded", () => {
    const selectButtons = document.querySelectorAll('.individual-pizza .button');

    selectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pizzaName = button.parentNode.querySelector('h3').innerText;
            const existingCartItem = document.querySelector(`.shopping-cart p[data-name="${pizzaName}"]`);

            if (existingCartItem) {
                const quantityElement = existingCartItem.querySelector('.quantity');
                let quantity = parseInt(quantityElement.textContent);
                quantity++;
                quantityElement.textContent = quantity;
            } else {
                const pizzaDescription = button.parentNode.querySelector('p').innerText;
                const cartItem = document.createElement('div');
                cartItem.innerHTML = `<p data-name="${pizzaName}"><span class="quantity">1</span>x ${pizzaName}</p><button class="button remove">Remove</button> <br><br> <hr>`;
                document.querySelector('.shopping-cart').appendChild(cartItem);

                const removeButton = cartItem.querySelector('.remove');
                removeButton.addEventListener('click', () => {
                    const quantityElement = cartItem.querySelector('.quantity');
                    let quantity = parseInt(quantityElement.textContent);
                    if (quantity > 1) {
                        quantity--;
                        quantityElement.textContent = quantity;
                    } else {
                        cartItem.remove();
                    }
                });
            }
        });
    });
});