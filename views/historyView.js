// historyView.js
export class historyView {
    constructor() {
        this.purchaseListContainer = document.querySelector('.purchase-history-list');
        this.sortDropdown = document.getElementById('sortby');
    }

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

    renderPurchases(purchases) {
        this.purchaseListContainer.innerHTML = '';
        Object.keys(purchases).forEach(key => {
            const purchase = purchases[key];
            const formattedDate = this.formatDate(purchase.orderDate); // Use orderDate instead of purchaseDate
            const row = document.createElement('tr');
            row.className = 'purchase-history-item';
            row.innerHTML = `
                <td>${formattedDate}</td>
                <td>${purchase.items.map(item => `${item.name} ${item.size ? `(${item.size})` : ''}`).join(", ")}</td>
                <td>$${purchase.totalPrice}</td>
                <td><button class="expand-btn">Expand</button></td>
            `;
            const detailsRow = document.createElement('tr');
            detailsRow.className = 'purchase-details';
            detailsRow.style.display = 'none'; // Initially hide the details row
            detailsRow.innerHTML = `
                <td colspan="4">
                    <div class="details-box">
                        <p>Pizza Type: ${purchase.items.filter(item => item.category === 'pizza').map(item => `${item.name} (${item.size})`).join(", ")}</p>
                        <p>Drinks: ${purchase.items.filter(item => item.category === 'drinks').map(item => item.name).join(", ")}</p>
                        <p>Accessories: ${purchase.items.filter(item => item.category === 'accessory').map(item => item.name).join(", ")}</p>
                        <p>Items:</p>
                        <ul>
                            ${purchase.items.map(item => `
                                <li>
                                    <input type="checkbox" class="item-checkbox" data-name="${item.name}" data-price="${item.price}" data-category="${item.category}" data-size="${item.size || ''}" data-toppings="${item.extraToppings ? item.extraToppings.join(',') : ''}">
                                    ${item.name} ${item.size ? `(${item.size})` : ''} - $${item.price}
                                </li>
                            `).join('')}
                        </ul>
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
                    extraToppings: checkbox.dataset.toppings ? checkbox.dataset.toppings.split(',').filter(topping => topping) : [] // Check if extraToppings is defined before calling .join()
                }));
                this.addToCart(selectedItems);
            });
        });
    }

    addToCart(items) {
        // Retrieve existing cart items from local storage
        let shoppingCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    
        // Adjust price based on extra toppings and size
        items = items.map(item => {
            if (item.extraToppings && item.extraToppings.length > 0) {
                item.price -= 20 * item.extraToppings.length;
            }
            // Adjust price based on size
            if (item.size === 'medium') {
                item.price -= 30;
            } else if (item.size === 'large') {
                item.price -= 60;
            }
            return item;
        });
    
        // Add new items to the cart
        shoppingCart = shoppingCart.concat(items);
    
        // Save updated cart back to local storage
        localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
    
        // Provide user feedback
        alert('Items added to cart');
    }

    bindSortChange(handler) {
        this.sortDropdown.addEventListener('change', (event) => {
            const sortBy = event.target.value;
            handler(sortBy);
        });
    }
}
