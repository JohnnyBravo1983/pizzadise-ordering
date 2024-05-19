export class historyView {
    constructor() {
        this.purchaseListContainer = document.querySelector('.purchase-history-list');
        this.sortDropdown = document.getElementById('sortby');
    }

    renderPurchases(purchases) {
        this.purchaseListContainer.innerHTML = '';
        Object.keys(purchases).forEach(key => {
            const purchase = purchases[key];
            const row = document.createElement('tr');
            row.className = 'purchase-history-item';
            row.innerHTML = `
                <td>${purchase.purchaseDate}</td>
                <td>${purchase.items.map(item => item.name).join(", ")}</td>
                <td>$${purchase.totalPrice}</td>
                <td><button class="expand-btn">Expand</button></td>
            `;
            const detailsRow = document.createElement('tr');
            detailsRow.className = 'purchase-details';
            detailsRow.innerHTML = `
                <td colspan="4">
                    <div class="details-box">
                        <p>Pizza Type: ${purchase.items.map(item => item.name).join(", ")}</p>
                        <p>Drinks: ${purchase.items.filter(item => item.category === 'drinks').map(item => item.name).join(", ")}</p>
                        <p>Accessories: ${purchase.items.filter(item => item.category === 'accessory').map(item => item.name).join(", ")}</p>
                        <p>Items:</p>
                        <ul>
                            ${purchase.items.map(item => `
                                <li>
                                    <input type="checkbox" class="item-checkbox" data-name="${item.name}" data-price="${item.price}" data-category="${item.category}">
                                    ${item.name} - $${item.price}
                                </li>
                            `).join('')}
                        </ul>
                        <button class="add-to-cart-btn">Add to Cart</button>
                        <button class="collapse-btn">Collapse</button>
                    </div>
                </td>
            `;
            this.purchaseListContainer.appendChild(row);
            this.purchaseListContainer.appendChild(detailsRow);

            row.querySelector('.expand-btn').addEventListener('click', () => {
                detailsRow.style.display = 'table-row';
            });

            detailsRow.querySelector('.collapse-btn').addEventListener('click', () => {
                detailsRow.style.display = 'none';
            });

            detailsRow.querySelector('.add-to-cart-btn').addEventListener('click', () => {
                const selectedItems = Array.from(detailsRow.querySelectorAll('.item-checkbox:checked')).map(checkbox => ({
                    name: checkbox.dataset.name,
                    price: parseFloat(checkbox.dataset.price),
                    category: checkbox.dataset.category
                }));
                this.addToCart(selectedItems);
            });
        });
    }

    addToCart(items) {
        // Retrieve existing cart items from local storage
        let shoppingCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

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
