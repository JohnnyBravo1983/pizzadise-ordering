// model/model.js

export const collectFormData = (form) => ({
    firstName: form['first_name'].value,
    lastName: form['last_name'].value,
    phoneNumber: form['phone_number'].value,
    storeLocation: form['store_location'].value,
    date: form['date'].value,
    time: form['time-slots'].value,
    partySize: form['party_size'].value,
  });
  
  export const assignTable = (partySize) => {
    const maxTables = 20;
    return Math.ceil(Math.random() * maxTables);
  };
  