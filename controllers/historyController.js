import {historyModel} from '../models/historyModel';
import { historyView } from '../views/historyView';

class historyController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.init();
    }

    init() {
        this.model.getPurchases((purchases) => {
            this.view.renderPurchases(purchases);
        });
    }

}

const model = new historyModel();
const view = new historyView();
new historyController(model, view);