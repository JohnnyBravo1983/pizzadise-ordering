/**
 * @author Kristian Holte Thue
 * @date 2024-05-19
 * Represents a view for displaying purchase history.
 */
export class historyView {
    constructor() {
        this.purchaseListContainer = document.querySelector('.purchase-history-list');
        this.sortDropdown = document.getElementById('sortby');
    }

    /**
     * Formats a date string into a 'YYYY-MM-DD' format.
     * @param {string} dateString - The date string to format.
     * @returns {string} The formatted date string.
     */
    formatDate(dateString) {
        const date = new Date(dateString);
        if (isNaN(date)) {
            return 'Invalid Date';
        }
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    /**
     * Renders purchase history in the view.
     * @param {Object[]} purchases - An array of purchase objects.
     */
    renderPurchases(purchases) {
        this.purchaseListContainer.innerHTML = '';
        Object.keys(purchases).forEach(key => {
            const purchase = purchases[key];
            const formattedDate = this.formatDate(purchase.orderDate);
            const row = document.createElement('tr');
            row.className = 'purchase-history-item';
            row.innerHTML = `
                <td>${formattedDate}</td>
                <td>${purchase.items.map(item => `${item.name} ${item.size ? `(${item.size})` : ''}`).join(", ")}</td>
                <td>${purchase.totalPrice},- NOK</td>
                <td><button class="expand-btn">Expand</button></td>
            `;
            const detailsRow = document.createElement('tr');
            detailsRow.className = 'purchase-details';
            detailsRow.style.display = 'none'; // Initially hide the details row
            detailsRow.innerHTML = `
                <td colspan="4">
                    <div class="details-box">
                        <p>Pizza Type: ${purchase.items.filter(item => item.category === 'pizza').map(item => {
                            let extraToppings = item.extraToppings ? ` (Extra toppings: ${item.extraToppings.join(', ')})` : '';
                            return `${item.name} (${item.size})${extraToppings}`;
                        }).join(", ")}</p>
                        <p>Drinks: ${purchase.items.filter(item => item.category === 'drinks').map(item => item.name).join(", ")}</p>
                        <p>Accessories: ${purchase.items.filter(item => item.category === 'accessory' || item.category === 'sauce').map(item => item.name).join(", ")}</p>
                        <p>Items:</p>
                        <ul>
                            ${purchase.items.map(item => `
                                <li>
                                    <input type="checkbox" class="item-checkbox" data-name="${item.name}" data-price="${item.price}" data-category="${item.category}" data-size="${item.size || ''}" data-toppings="${item.extraToppings ? item.extraToppings.join(',') : ''}">
                                    ${item.name} ${item.size ? `(${item.size})` : ''} - ${item.price},- NOK${item.extraToppings ? ` (Extra toppings: ${item.extraToppings.join(', ')})` : ''}
                                </li>
                            `).join('')}
                        </ul>
                        <p>Allergies/Comments: ${this.formatAllergies(purchase.allergies)}</p>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </td>
            `;
            this.purchaseListContainer.appendChild(row);
            this.purchaseListContainer.appendChild(detailsRow);

            const expandButton = row.querySelector('.expand-btn');
            expandButton.addEventListener('click', () => {
                const isExpanded = detailsRow.style.display === 'table-row';
                detailsRow.style.display = isExpanded ? 'none' : 'table-row';
                expandButton.textContent = isExpanded ? 'Expand' : 'Collapse';
            });

            detailsRow.querySelector('.add-to-cart-btn').addEventListener('click', () => {
                const selectedItems = Array.from(detailsRow.querySelectorAll('.item-checkbox:checked')).map(checkbox => ({
                    name: checkbox.dataset.name,
                    price: parseFloat(checkbox.dataset.price),
                    category: checkbox.dataset.category,
                    size: checkbox.dataset.size || '',
                    extraToppings: checkbox.dataset.toppings ? checkbox.dataset.toppings.split(',').filter(topping => topping) : []
                }));
                this.addToCart(selectedItems);
            });
        });
    }

    /**
     * Formats allergies data into a readable string.
     * @param {string|object} allergies - The allergies data to format.
     * @returns {string} The formatted allergies string.
     */
    formatAllergies(allergies) {
        if (!allergies) {
            return 'None';
        }
        if (typeof allergies === 'object') {
            return JSON.stringify(allergies);
        }
        return allergies;
    }

    /**
     * Adds items to the shopping cart.
     * @param {Object[]} items - An array of item objects to add to the shopping cart.
     * @param {string} items[].name - The name of the item.
     * @param {number} items[].price - The price of the item.
     * @param {string} items[].category - The category of the item.
     * @param {string} items[].size - The size of the item.
     * @param {string[]} items[].extraToppings - The extra toppings of the item.
     */
    addToCart(items) {
        let shoppingCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        items = items.map(item => {
            if (item.extraToppings && item.extraToppings.length > 0) {
                item.price -= 20 * item.extraToppings.length;
            }
            if (item.size === 'medium') {
                item.price -= 30;
            } else if (item.size === 'large') {
                item.price -= 60;
            }
            return item;
        });
        shoppingCart = shoppingCart.concat(items);
        localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
        alert('Items added to cart');
    }

    /**
     * Binds a change event listener to the sort dropdown.
     * @param {Function} handler - The function to call when the sort dropdown value changes.
     */
    bindSortChange(handler) {
        this.sortDropdown.addEventListener('change', (event) => {
            const sortBy = event.target.value;
            handler(sortBy);
        });
    }
}
