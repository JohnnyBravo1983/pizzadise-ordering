class StoreLocationView {
    constructor() {
        this.addressList = document.getElementById('address-list');
    }

    renderLocations(locations) {
        locations.forEach(location => {
            const option = document.createElement('option');
            option.value = location.value;
            option.textContent = location.name;
            this.addressList.appendChild(option);
        });
    }
}