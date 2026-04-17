const form = document.getElementById('booking-form');
const confirmation = document.getElementById('confirmation');
const appointmentsList = document.getElementById('appointments-list');

// Cargar citas desde LocalStorage
function loadAppointments() {
  const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
  appointmentsList.innerHTML = '';
  appointments.forEach((appt, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${appt.name}</strong> - ${appt.date} a las ${appt.time}<br>${appt.service}`;
    appointmentsList.appendChild(li);
  });
}

// Guardar cita en LocalStorage
function saveAppointment(appointment) {
  const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
  appointments.push(appointment);
  localStorage.setItem('appointments', JSON.stringify(appointments));
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const service = document.getElementById('service').value.trim();

  if (!name || !email || !phone || !date || !time || !service) {
    return;
  }

  const appointment = { name, email, phone, date, time, service };
  saveAppointment(appointment);

  confirmation.textContent = `Cita registrada: ${name} - ${date} a las ${time}. Nos pondremos en contacto pronto.`;
  confirmation.style.display = 'block';
  form.reset();
  loadAppointments();
});

// Cargar citas al iniciar
loadAppointments();
