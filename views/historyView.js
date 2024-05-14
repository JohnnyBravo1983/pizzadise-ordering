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
                            ${purchase.items.map(item => `<li>${item.name} - $${item.price}</li>`).join('')}
                        </ul>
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
        });
    }

    bindSortChange(handler) {
        this.sortDropdown.addEventListener('change', (event) => {
            const sortBy = event.target.value;
            handler(sortBy);
        });
    }
}
