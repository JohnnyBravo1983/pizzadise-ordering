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
    
    /**
     * Renders pizza items in the shopping cart view.
     * @param {Array} pizzaItems - An array of pizza items to be rendered.
     */
    renderPizza: function(pizzaItems) {
        const pizzaTableBody = document.querySelector('.confirmation .order tbody');
        pizzaTableBody.innerHTML = '';
        pizzaItems.forEach(item => {
            pizzaTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="pizza-name">${item.name}</td>
                    <td scope="row" class="extraToppings"> <b> Type: </b> ${item.type ? item.type : 'No type'}, <b> Extra toppings: </b>${item.extraToppings}, <b>Size:</b> ${item.size}</td>
                    <td scope="row" class="price">${item.price} NOK</td>
                </tr>
            `;
        });
        this.renderMobilePizza(pizzaItems);
    },

        /**
     * Renders pizza items in the mobile shopping cart view.
     * @param {Array} pizzaItems - An array of pizza items to be rendered.
     */
        renderMobilePizza: function(pizzaItems) {
            const mobileOrderContainer = document.querySelector('.confirmation .mobile-order');
            mobileOrderContainer.innerHTML = '';
            pizzaItems.forEach(item => {
                mobileOrderContainer.innerHTML += `
                    <div class="mobile-order-item">
                        <div class="label">Pizza:</div>
                        <div class="pizza-name">${item.name}</div>
                        <div class="label">Customize:</div>
                        <div class="extraToppings"><b>Type:</b> ${item.type ? item.type : 'No type'}, <b>Extra toppings:</b> ${item.extraToppings}, <b>Size:</b> ${item.size}</div>
                        <div class="label">Price:</div>
                        <div class="price">${item.price} NOK</div>
                    </div>
                `;
            });
        },

    /**
     * Renders sauce and drink items in the shopping cart view.
     * @param {Array} sauceAndDrinkItems - An array of sauce and drink items to be rendered.
     */
    renderSauceAndDrinks: function(sauceAndDrinkItems) {
        const sauceAndDrinksTableBody = document.querySelector('.confirmation .order tbody:nth-of-type(2)');
        if (!sauceAndDrinksTableBody) {
            console.error("Could not find tbody element for sauce and drinks.");
            return;
        }
        sauceAndDrinksTableBody.innerHTML = '';
        sauceAndDrinkItems.forEach(item => {
            sauceAndDrinksTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="accessories-name">${item.name}</td>
                    <td scope="row"></td>
                    <td scope="row" class="price">${item.price} NOK</td>
                </tr>
            `;
        });
        this.renderMobileSauceAndDrinks(sauceAndDrinkItems);
    },
    /**
     * Renders sauce and drink items in the mobile shopping cart view.
     * @param {Array} sauceAndDrinkItems - An array of sauce and drink items to be rendered.
     */
    renderMobileSauceAndDrinks: function(sauceAndDrinkItems) {
        const mobileOrderContainer = document.querySelector('.confirmation .mobile-order');
        sauceAndDrinkItems.forEach(item => {
            mobileOrderContainer.innerHTML += `
                <div class="mobile-order-item">
                    <div class="label">Accessories:</div>
                    <div class="accessories-name">${item.name}</div>
                    <div class="label">Price:</div>
                    <div class="price">${item.price} NOK</div>
                </div>
            `;
        });
    },

    /**
     * Renders the total price in the shopping cart view.
     * @param {number} totalPrice - The total price to be rendered.
     */
    renderTotalPrice: function(totalPrice) {
        const totalPriceElement = document.querySelector('.confirmation .total-price');
        const mobileTotalPriceElement = document.querySelector('.confirmation .mobile-total-price');
        if (totalPriceElement) {
            totalPriceElement.innerText = `${totalPrice} NOK`;
        } else {
            console.error("Total price element not found.");
        }
        if (mobileTotalPriceElement) {
            mobileTotalPriceElement.innerText = `Total price: ${totalPrice} NOK`;
        } else {
            console.error("Mobile total price element not found.");
        }
    },

    /**
     * Calculates the total price of pizza and sauce and drink items.
     * @param {Array} pizzaItems - An array of pizza items.
     * @param {Array} sauceAndDrinkItems - An array of sauce and drink items.
     * @returns {number} The total price of all items.
     */
    calculateTotalPrice: function(pizzaItems, sauceAndDrinkItems) {
        let totalPrice = 0;
        pizzaItems.forEach(item => {
            totalPrice += item.price;
        });
        sauceAndDrinkItems.forEach(item => {
            totalPrice += item.price;
        });
        return totalPrice;
    },
    /**
     * Renders the delivery option in the shopping cart view.
     * @param {Object} deliveryAddress - The delivery address object.
     */
    renderDeliveryOption: function(deliveryAddress) {
        const deliveryOptionElement = document.querySelector('.delivery-option');
        const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
        const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');
        deliveryOptionElement.innerText = deliveryAddressString + (deliveryLocationString ? `, ${deliveryLocationString}` : '');
    },
    /**
     * Renders the shopping cart view with pizza and sauce and drink items.
     * @param {Array} pizzaItems - An array of pizza items.
     * @param {Array} sauceAndDrinkItems - An array of sauce and drink items.
     */
    render: function(pizzaItems, sauceAndDrinkItems) {
        this.renderPizza(pizzaItems);
        this.renderSauceAndDrinks(sauceAndDrinkItems);
        const totalPrice = this.calculateTotalPrice(pizzaItems, sauceAndDrinkItems);
        this.renderTotalPrice(totalPrice);
    }
};
export { ShoppingCartView };
