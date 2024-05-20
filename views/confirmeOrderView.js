// Author: Henrik Paus Torgersen
// Date: 2024-05-19

/**
 * ShoppingCartView is a module responsible for rendering the shopping cart view.
 * @module ShoppingCartView
 */


  // confirmeOrderView.js
// Author: Henrik Paus Torgersen
// Date: 2024-05-19
const ShoppingCartView = {
    renderPizza: function(pizzaItems) {
        const pizzaTableBody = document.querySelector('.confirmation .order tbody.pizzas');
        pizzaTableBody.innerHTML = '';

        pizzaItems.forEach(item => {
            pizzaTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="pizza-name">${item.name}</td>
                    <td scope="row" class="extraToppings"><b> Type: </b> ${item.type ? item.type : 'No type'}, <b> Extra toppings: </b>${item.extraToppings ? item.extraToppings.join(", ") : ''}</td>
                    <td scope="row" class="price">${item.price} NOK</td>
                </tr>
            `;
        });
    },

    renderSauceAndDrinks: function(sauceAndDrinkItems) {
        const sauceAndDrinksTableBody = document.querySelector('.confirmation .order tbody.sauceAndDrinks');
        sauceAndDrinksTableBody.innerHTML = '';

        sauceAndDrinkItems.forEach(item => {
            sauceAndDrinksTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="accessories-name">${item.name}</td>
                    <td scope="row" class="price">${item.price} NOK</td>
                </tr>
            `;
        });
    },

    renderTotalPrice: function(totalPrice) {
        const totalPriceElement = document.querySelector('.confirmation .total-price');
        if (totalPriceElement) {
            totalPriceElement.innerText = `${totalPrice} NOK`;
        } else {
            console.error("Total price element not found.");
        }
    },

    renderDeliveryOption: function(deliveryAddress) {
        const deliveryOptionElement = document.querySelector('.delivery-option');
        const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
        const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');

        deliveryOptionElement.innerText = deliveryAddressString + (deliveryLocationString ? `, ${deliveryLocationString}` : '');
    },

    render: function(pizzaItems, sauceAndDrinkItems) {
        this.renderPizza(pizzaItems);
        this.renderSauceAndDrinks(sauceAndDrinkItems);
        const totalPrice = this.calculateTotalPrice(pizzaItems, sauceAndDrinkItems);
        this.renderTotalPrice(totalPrice);
    },

    calculateTotalPrice: function(pizzaItems, sauceAndDrinkItems) {
        let totalPrice = 0;
        pizzaItems.forEach(item => {
            totalPrice += item.price;
        });
        sauceAndDrinkItems.forEach(item => {
            totalPrice += item.price;
        });
        return totalPrice;
    }
};

export { ShoppingCartView };
