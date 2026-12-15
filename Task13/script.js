const departments = [
  { name: "Computer Science", hod: "Dr. Meera Nair", seats: 120, desc: "Software engineering, AI, full-stack web, and cloud systems." },
  { name: "Electronics", hod: "Dr. Tariq Al-Mutairi", seats: 90, desc: "Embedded systems, VLSI, telecommunications, and IoT." },
  { name: "Business Administration", hod: "Prof. Kavita Sharma", seats: 100, desc: "Finance, digital marketing, entrepreneurship, and analytics." },
  { name: "Mechanical Engineering", hod: "Dr. Faisal Al-Harbi", seats: 90, desc: "Robotics, thermodynamics, CAD design, and manufacturing." }
];

const courses = [
  { code: "CS101", title: "B.Tech Computer Science", dept: "Computer Science", duration: "4 Years" },
  { code: "CS204", title: "M.Sc. Data Science & AI", dept: "Computer Science", duration: "2 Years" },
  { code: "EC102", title: "B.Tech Electronics & Comm.", dept: "Electronics", duration: "4 Years" },
  { code: "BA105", title: "BBA Digital Business", dept: "Business Administration", duration: "3 Years" },
  { code: "BA301", title: "MBA Finance & Strategy", dept: "Business Administration", duration: "2 Years" },
  { code: "ME103", title: "B.Tech Robotics & Mech.", dept: "Mechanical Engineering", duration: "4 Years" }
];

const faculty = [
  { name: "Dr. Meera Nair", role: "Professor & HOD", dept: "Computer Science", email: "meera.nair@horizon.edu" },
  { name: "Prof. Arun Verma", role: "Associate Professor", dept: "Computer Science", email: "arun.verma@horizon.edu" },
  { name: "Dr. Tariq Al-Mutairi", role: "Professor & HOD", dept: "Electronics", email: "tariq.m@horizon.edu" },
  { name: "Prof. Kavita Sharma", role: "Professor & HOD", dept: "Business Administration", email: "kavita.s@horizon.edu" },
  { name: "Dr. Faisal Al-Harbi", role: "Professor & HOD", dept: "Mechanical Engineering", email: "faisal.h@horizon.edu" },
  { name: "Prof. Rekha Menon", role: "Assistant Professor", dept: "Electronics", email: "rekha.m@horizon.edu" }
];

const events = [
  { date: "Jan 18, 2027", title: "Annual Hackathon — CodeFest", venue: "Main Auditorium", desc: "24-hour full-stack and AI coding challenge open to all years." },
  { date: "Feb 04, 2027", title: "Campus Tech & Career Expo", venue: "Convention Hall", desc: "Meet hiring partners, showcase capstone projects, and attend workshops." },
  { date: "Feb 22, 2027", title: "Inter-College Cultural Fest", venue: "Open Air Arena", desc: "Music, robotics demos, debates, and student club exhibitions." }
];

const defaultStudents = [
  { roll: "CS2026-01", name: "Arun Kumar", dept: "Computer Science", year: "3rd Year" },
  { roll: "EC2026-02", name: "Rekha Das", dept: "Electronics", year: "2nd Year" },
  { roll: "BA2026-03", name: "Noura Al-Salem", dept: "Business Administration", year: "1st Year" }
];

let students = JSON.parse(localStorage.getItem("college_students")) || defaultStudents;
function renderDepartments() {
  const grid = document.getElementById("departments-grid");
  grid.innerHTML = "";
  for (let i = 0; i < departments.length; i++) {
    const d = departments[i];
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="card-badge">Intake: ${d.seats} Seats</span>
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <p><strong>HOD:</strong> ${d.hod}</p>
    `;
    grid.appendChild(card);
  }
}
function renderCourses(deptFilter) {
  const grid = document.getElementById("courses-grid");
  grid.innerHTML = "";
  for (let i = 0; i < courses.length; i++) {
    const c = courses[i];
    if (deptFilter !== "All" && c.dept !== deptFilter) continue;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="card-badge">${c.code} • ${c.duration}</span>
      <h3>${c.title}</h3>
      <p><strong>Department:</strong> ${c.dept}</p>
    `;
    grid.appendChild(card);
  }
}
function renderFaculty(searchText) {
  const grid = document.getElementById("faculty-grid");
  const query = searchText.trim().toLowerCase();
  grid.innerHTML = "";
  for (let i = 0; i < faculty.length; i++) {
    const f = faculty[i];
    if (
      query !== "" &&
      !f.name.toLowerCase().includes(query) &&
      !f.dept.toLowerCase().includes(query)
    ) {
      continue;
    }
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="card-badge">${f.dept}</span>
      <h3>${f.name}</h3>
      <p>${f.role}</p>
      <p><strong>Email:</strong> ${f.email}</p>`;
    grid.appendChild(card);
  }
}
function renderStudents() {
  const tbody = document.getElementById("student-tbody");
  tbody.innerHTML = "";
  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${s.roll}</strong></td>
      <td>${s.name}</td>
      <td>${s.dept}</td>
      <td>${s.year}</td>
      <td><button type="button" class="del-btn">Remove</button></td>`;
    tr.querySelector(".del-btn").addEventListener("click", function () {
      students.splice(i, 1);
      localStorage.setItem("college_students", JSON.stringify(students));
      renderStudents();
    });
    tbody.appendChild(tr);
  }
  document.getElementById("stat-students").textContent = students.length;
}
function renderEvents() {
  const grid = document.getElementById("events-grid");
  grid.innerHTML = "";
  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="card-badge">${ev.date}</span>
      <h3>${ev.title}</h3>
      <p>${ev.desc}</p>
      <p><strong>Venue:</strong> ${ev.venue}</p>
    `;
    grid.appendChild(card);
  }
}
document.getElementById("course-filter").addEventListener("change", function (e) {
  renderCourses(e.target.value);
});
document.getElementById("faculty-search").addEventListener("input", function (e) {
  renderFaculty(e.target.value);
});
document.getElementById("student-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("stu-name").value.trim();
  const roll = document.getElementById("stu-roll").value.trim();
  const dept = document.getElementById("stu-dept").value;
  const year = document.getElementById("stu-year").value;
  if (name === "" || roll === "") return;
  students.push({ roll, name, dept, year });
  localStorage.setItem("college_students", JSON.stringify(students));
  renderStudents();
  e.target.reset();
});
renderDepartments();
renderCourses("All");
renderFaculty("");
renderStudents();
renderEvents();