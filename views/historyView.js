export class historyView {
    constructor() {
        this.purchaseListContainer = document.querySelector('.purchase-history-list');
    
    }

renderPurchases(purchases) {
    this.purchaseListContainer.innerHTML = ''; // Clear current content
    for (const id in purchases) {
        const purchase = purchases[id];
        const purchaseItem = document.createElement('div');
        purchaseItem.className = 'purchase-history-item';
        purchaseItem.innerHTML = `
        <div class="purchase-date">${purchase.date}</div>
        <div class="pizza-type">${purchase.pizzaType}</div>
        <div class="price">${purchase.price}</div>
        <div class="reorder-action">Expand To Reorder</div>
    `;
        this.purchaseListContainer.appendChild(purchaseItem);

    }
}



}