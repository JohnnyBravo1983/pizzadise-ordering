class StoreLocationModel {
    constructor() {
        this.locations = [
            { value: 'Stolenbergs', name: 'Stolenbergs gate 6' },
            { value: 'Strandprominaden', name: 'Strandprominaden 3' },
            { value: 'Revetalgata', name: 'Revetalgata 2' }
        ];
    }

    getLocations() {
        return this.locations;
    }
}