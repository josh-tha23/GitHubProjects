const doctors = [
  { id: 1, name: "Dr. Amina Sam", specialty: "Cardiology", experience: "12 yrs exp • Available Sun–Thu" },
  { id: 2, name: "Dr. Rajesh Nair", specialty: "General Medicine", experience: "9 yrs exp • Available Daily" },
  { id: 3, name: "Dr. Sara Haddad", specialty: "Dental Care", experience: "7 yrs exp • Available Mon–Sat" },
  { id: 4, name: "Dr. Omar Al-Kandari", specialty: "Orthopedics", experience: "15 yrs exp • Available Sun–Wed" },
  { id: 5, name: "Dr. Priya Menon", specialty: "Cardiology", experience: "10 yrs exp • Available Tue–Sat" },
  { id: 6, name: "Dr. Tariq Mansour", specialty: "General Medicine", experience: "8 yrs exp • Available Sun–Thu" }
];

const doctorsGrid = document.getElementById("doctors-grid");
const specialtyFilter = document.getElementById("specialty-filter");
const doctorSelect = document.getElementById("doctor-select");
const apptForm = document.getElementById("appointment-form");
const apptDateInput = document.getElementById("appt-date");
const confirmMsg = document.getElementById("confirm-msg");
const appointmentsList = document.getElementById("appointments-list");
const noApptsMsg = document.getElementById("no-appts");

let appointments = JSON.parse(localStorage.getItem("hospital_appointments")) || [];

// Prevent picking past dates
const today = new Date().toISOString().split("T")[0];
apptDateInput.min = today;
apptDateInput.value = today;

// Populate doctor dropdown in the booking form
function populateDoctorDropdown() {
  doctorSelect.innerHTML = "";
  for (let i = 0; i < doctors.length; i++) {
    const doc = doctors[i];
    const option = document.createElement("option");
    option.value = doc.name + " (" + doc.specialty + ")";
    option.textContent = doc.name + " — " + doc.specialty;
    doctorSelect.appendChild(option);
  }
}

function renderDoctors(filter) {
  doctorsGrid.innerHTML = "";
  for (let i = 0; i < doctors.length; i++) {
    const doc = doctors[i];
    if (filter !== "All" && doc.specialty !== filter) {
      continue;
    }
    const card = document.createElement("div");
    card.className = "doctor-card";
    card.innerHTML = `
      <div>
        <span class="doctor-badge">${doc.specialty}</span>
        <h3>${doc.name}</h3>
        <p class="doctor-meta">${doc.experience}</p>
      </div>
      <button type="button" class="book-doc-btn">Book Now</button>`;
    card.querySelector(".book-doc-btn").addEventListener("click", function () {
      doctorSelect.value = doc.name + " (" + doc.specialty + ")";
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });

    doctorsGrid.appendChild(card);
  }
}
// Render booked appointments list
function renderAppointments() {
  appointmentsList.innerHTML = "";

  if (appointments.length === 0) {
    noApptsMsg.style.display = "block";
  } else {
    noApptsMsg.style.display = "none";
  }
  for (let i = 0; i < appointments.length; i++) {
    const item = appointments[i];
    const li = document.createElement("li");
    li.className = "appt-item";
    const info = document.createElement("div");
    info.className = "appt-info";
    info.innerHTML = `<strong>${item.doctor}</strong>
                      <span>Patient: ${item.patient} • ${item.date} at ${item.time}</span>`;
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "cancel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", function () {
      appointments.splice(i, 1);
      localStorage.setItem("hospital_appointments", JSON.stringify(appointments));
      renderAppointments();
    });
    li.append(info, cancelBtn);
    appointmentsList.appendChild(li);
  }
}
specialtyFilter.addEventListener("change", function () {
  renderDoctors(specialtyFilter.value);
});
apptForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const patient = document.getElementById("patient-name").value.trim();
  const phone = document.getElementById("patient-phone").value.trim();
  const doctor = doctorSelect.value;
  const date = apptDateInput.value;
  const time = document.getElementById("appt-time").value;
  if (patient === "" || phone === "") {
    return;
  }
  appointments.push({ patient, phone, doctor, date, time });
  localStorage.setItem("hospital_appointments", JSON.stringify(appointments));
  renderAppointments();
  apptForm.reset();
  apptDateInput.value = today;
  confirmMsg.textContent = "Appointment booked with " + doctor + " on " + date + "!";
  setTimeout(function () {
    confirmMsg.textContent = "";
  }, 3500);
});
populateDoctorDropdown();
renderDoctors("All");
renderAppointments();
