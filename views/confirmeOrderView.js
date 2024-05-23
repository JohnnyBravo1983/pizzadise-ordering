/**
 * @author Henrik Paus Torgersen
 * @date 2024-05-19
 * 
 * ShoppingCartView is a module responsible for rendering the shopping cart view.
 * @module ShoppingCartView
 */

const ShoppingCartView = {
    /**
     * Renders pizza items in the shopping cart view.
     * @param {Array} pizzaItems - An array of pizza items to be rendered.
     */
    renderPizza: function(pizzaItems) {
        // Get the table body element for pizza items
        const pizzaTableBody = document.querySelector('.confirmation .order tbody');

        // Clear existing pizza items
        pizzaTableBody.innerHTML = '';

        // Iterate over each pizza item and add a new row to the table
        pizzaItems.forEach(item => {
            pizzaTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="pizza-name">${item.name}</td>
                    <td scope="row" class="extraToppings"> <b> Type: </b> ${item.type ? item.type : 'No type'}, <b> Extra toppings: </b>${item.extraToppings}, <b>Size:</b> ${item.size}</td>
                    <td scope="row" class="price">${item.price} NOK</td>
                </tr>
            `;
        });
        // Render mobile view of pizza items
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
        // Get the table body element for sauce and drink items
        const sauceAndDrinksTableBody = document.querySelector('.confirmation .order tbody:nth-of-type(2)');
        
        // Check if the table body element exists
        if (!sauceAndDrinksTableBody) {
            console.error("Could not find tbody element for sauce and drinks.");
            return;
        }
        sauceAndDrinksTableBody.innerHTML = '<th scope="col" id="accessoriesCol">Accessories</th>';
        sauceAndDrinkItems.forEach(item => {
            sauceAndDrinksTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="accessories-name">${item.name}</td>
                    <td scope="row"></td>
                    <td scope="row" class="price">${item.price} NOK</td>
                </tr>
            `;
        });
        // Render mobile view of sauce and drink items
        this.renderMobileSauceAndDrinks(sauceAndDrinkItems);
    },
    
    /**
     * Renders sauce and drink items in the mobile shopping cart view.
     * 
     * @param {Array} sauceAndDrinkItems - An array of sauce and drink items to be rendered.
     * Each item in the array should have properties: name, price.
     * @returns {void} This function does not return any value.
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
     * Renders the delivery option in the shopping cart view.
     * @param {Object} deliveryAddress - The delivery address object.
     * @param {string} deliveryAddress.address - The address of the delivery.
     * @param {string} deliveryAddress.location - The location of the delivery.
     * @param {string} deliveryAddress.userAddress - The user's address if delivery is to home.
     */
    renderDeliveryOption: function(deliveryAddress) {
        // Get the delivery option element
        const deliveryOptionElement = document.querySelector('.delivery-option');
        deliveryOptionElement.innerHTML = '<th scope="col">Delivery</th>';
    
        // Prepare the delivery address and location strings
        const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
        const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');
        const userAddressString = (deliveryAddress.userAddress || '').replace(/"/g, '');
    
        // Set the delivery option text
        const deliveryCostString = deliveryLocationString === 'orderhome' ? '60 NOK' : '0 NOK';
    
        // Append the delivery details as a new row in the table
        deliveryOptionElement.innerHTML += `
            <tr scope="row" colspan="1" class="delivery-details">
                <td>${deliveryAddressString} ${deliveryLocationString === 'orderhome' ? userAddressString : ''}</td>
                <td></td>
                <td scope="row" class="delivery-cost">${deliveryCostString}</td>
            </tr>
        `;
        // Render mobile view of delivery option only if it hasn't been rendered before
        if (!document.querySelector('.confirmation .mobile-order .delivery-address')) {
            this.renderMobileDeliveryOption(deliveryAddress);
        }
    },

    /**
     * Renders the delivery option in the mobile shopping cart view.
     * @param {Object} deliveryAddress - The delivery address object.
     */
    renderMobileDeliveryOption: function(deliveryAddress) {
        const mobileOrderContainer = document.querySelector('.confirmation .mobile-order');
        const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
        const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');
        const userAddressString = (deliveryAddress.userAddress || '').replace(/"/g, '');
        const deliveryCostString = deliveryLocationString === 'orderhome' ? '60 NOK' : '0 NOK';

        mobileOrderContainer.innerHTML += `
            <div class="mobile-order-item">
                <div class="label">Delivery Address:</div>
                <div class="delivery-address">${deliveryAddressString} ${deliveryLocationString === 'orderhome' ? userAddressString : ''}</div>
                <div class="label">Delivery Cost:</div>
                <div class="delivery-cost">${deliveryCostString}</div>
            </div>
        `;
    },


    /**
     * Calculates the total price of pizza and sauce and drink items.
     * @param {number} totalPrice - The total price of all items.
     * @returns {void} This function does not return any value.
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

    renderAllergies: function(allergies) {
        const allergiesElement = document.querySelector('.allergies');
        if (allergiesElement) {
            allergiesElement.innerText = allergies;
        } else {
            console.error("Allergies element not found.");
        }
    },

    /**
     * Renders the shopping cart view with pizza, sauce and drink items, and total price.
     * @param {Array} pizzaItems - An array of pizza items.
     * @param {Array} sauceAndDrinkItems - An array of sauce and drink items.
     */
    render: function(pizzaItems, sauceAndDrinkItems, deliveryAddress) {
        this.renderPizza(pizzaItems);
        this.renderSauceAndDrinks(sauceAndDrinkItems);
        this.renderDeliveryOption(deliveryAddress);
        const totalPrice = this.calculateTotalPrice(pizzaItems, sauceAndDrinkItems);
        this.renderTotalPrice(totalPrice);
    },
};

export { ShoppingCartView };
