document.addEventListener("DOMContentLoaded", () => {
    const model = new SelectPizzaModel();
    const view = new SelectPizzaView();

    const selectButtons = document.querySelectorAll('.individual-pizza .button');

    selectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pizzaName = button.parentNode.querySelector('h3').innerText;
            model.addToCart(pizzaName);
            view.updateCartUI(model.cartItems);
        });
    });

    document.addEventListener('click', event => {
        if (event.target.classList.contains('remove')) {
            const pizzaName = event.target.parentNode.querySelector('p').dataset.name;
            model.removeFromCart(pizzaName);
            view.updateCartUI(model.cartItems);
        }
    });
});
