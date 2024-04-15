class StoreLocationView {
    // Constructor to initialize the addressList element
    constructor() {
        this.addressList = document.getElementById('address-list');
    }

    // Method to render store locations as dropdown options
    renderLocations(locations) {
        // Clear existing options from the addressList
        this.addressList.innerHTML = '';
        
        // Loop through each location and create an option element for it
        locations.forEach(location => {
            // Create a new option element
            const option = document.createElement('option');
            
            // Set the value and text content of the option
            option.value = location.value;
            option.textContent = location.name;
            
            // Append the option to the addressList
            this.addressList.appendChild(option);
        });
    }
}
