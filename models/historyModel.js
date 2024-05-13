import { database } from "./firebaseConfig.js";
import {ref, onValue} from 'https://cdn.skypack.dev/firebase/database';

export class historyModel {
    constructor() {
        this.dbRef = ref(database, 'history/');
    }

getPurchases(callback) {
    onValue(this.dbRef, (snapshot) => {
        const data = snapshot.val();
        callback(data);
    });
}


}