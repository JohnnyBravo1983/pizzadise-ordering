// view/view.js

export const populateTimeSlots = () => {
    const timeSlotsSelect = document.getElementById('time-slots');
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
  };
  