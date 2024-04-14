class ReservationManager {
  constructor(formId) {
    this.form = document.getElementById(formId);
    this.attachFormSubmitListener();
  }

  attachFormSubmitListener() {
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      const reservationData = this.collectFormData();
      console.log('Reservation Data:', reservationData);
      const tableNumber = this.assignTable(reservationData.partySize);
      alert(`Reservation made for ${reservationData.firstName} ${reservationData.lastName}. Your table number is ${tableNumber}.`);
    });
  }

  collectFormData() {
    return {
      firstName: this.form['first_name'].value,
      lastName: this.form['last_name'].value,
      phoneNumber: this.form['phone_number'].value,
      storeLocation: this.form['store_location'].value,
      date: this.form['date'].value,
      time: this.form['time-slots'].value,
      partySize: this.form['party_size'].value,
    };
  }

  assignTable(partySize) {
    const maxTables = 20;
    return Math.ceil(Math.random() * maxTables);
  }
}

function populateTimeSlots() {
  const timeSlotsSelect = document.getElementById('time-slots'); // Corrected ID
  const openingTime = 10; // 10:00 AM
  const closingTime = 22; // 10:00 PM
  const slotInterval = 30; // 30 minutes

  for (let hour = openingTime; hour < closingTime; hour++) {
    for (let minutes = 0; minutes < 60; minutes += slotInterval) {
      let timeValue = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      let timeOption = document.createElement('option');
      timeOption.value = timeValue;
      timeOption.textContent = timeValue;
      timeSlotsSelect.appendChild(timeOption);
    }
  }
}



window.onload = function() {
  populateTimeSlots();
  new ReservationManager('reservation-form');
};
