// controller/controller.js
import { collectFormData, assignTable } from 'models/reservationModel.js';
import { populateTimeSlots } from '../view/view.js';

const attachFormSubmitListener = () => {
  const form = document.getElementById('reservation-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const reservationData = collectFormData(form);
    console.log('Reservation Data:', reservationData);
    const tableNumber = assignTable(reservationData.partySize);
    alert(`Reservation made for ${reservationData.firstName} ${reservationData.lastName}. Your table number is ${tableNumber}.`);
  });
};

document.addEventListener('DOMContentLoaded', () => {
  populateTimeSlots();
  attachFormSubmitListener();
});
