class StoreLocationModel {
    // Constructor to initialize the locations array with store locations
    constructor() {
        this.locations = [
            { value: 'Stolenbergs', name: 'Stolenbergs gate 6' },
            { value: 'Strandprominaden', name: 'Strandprominaden 3' },
            { value: 'Revetalgata', name: 'Revetalgata 2' }
        ];
    }

    // Method to get the store locations
    getLocations() {
        return this.locations;
    }
}

window.accesories = [
    { storeLocation: "Stolenbergs gate 6"},
    { storeLocation: "Strandprominaden 3"},
    { storeLocation: "Revetalgata 2"},
    
    { takeAwayOption: "Take away"},
    { takeAwayOption: "Dine-in"},
    { takeAwayOption: "Order home"},
];