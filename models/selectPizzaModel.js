class SelectPizzaModel {
    constructor() {
        this.cartItems = [];
    }

    addToCart(pizzaName) {
        const existingCartItem = this.cartItems.find(item => item.name === pizzaName);
        if (existingCartItem) {
            existingCartItem.quantity++;
        } else {
            this.cartItems.push({ name: pizzaName, quantity: 1 });
        }
    }

    removeFromCart(pizzaName) {
        const index = this.cartItems.findIndex(item => item.name === pizzaName);
        if (index !== -1) {
            const item = this.cartItems[index];
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                this.cartItems.splice(index, 1);
            }
        }
    }
}