class StoreLocationModel {
    constructor() {
        this.locations = [
            { value: 'volvo', name: 'Stolenbergs gate 6' },
            { value: 'saab', name: 'Strandprominaden 3' },
            { value: 'mercedes', name: 'Revetalgata 2' }
        ];
    }

    getLocations() {
        return this.locations;
    }
}