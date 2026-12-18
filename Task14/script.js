const internships = [
  {
    id: 1,
    title: "Frontend Web Developer Intern",
    company: "TechNova Solutions",
    domain: "Web Development",
    mode: "Remote",
    location: "Remote",
    duration: "3 Months",
    stipend: "₹12,000 / mo",
    skills: "HTML, CSS, JavaScript, React",
    desc: "Build responsive user interfaces, integrate REST APIs, and collaborate with UI designers on live client dashboards."
  },
  {
    id: 2,
    title: "Java Spring Boot Intern",
    company: "CloudScale Systems",
    domain: "Backend / Java",
    mode: "Hybrid",
    location: "Bengaluru / Hybrid",
    duration: "6 Months",
    stipend: "₹18,000 / mo",
    skills: "Java, Spring Boot, MySQL, REST APIs",
    desc: "Develop backend microservices, write JPA repositories, and test API endpoints using Postman."
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    company: "MetricPulse",
    domain: "Data & AI",
    mode: "On-site",
    location: "Chennai",
    duration: "3 Months",
    stipend: "₹180/mo",
    skills: "SQL, Python, Excel, Data Visualization",
    desc: "Clean operational datasets, build weekly KPI reports, and assist product teams with trend insights."
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "PixelCraft Studio",
    domain: "UI/UX Design",
    mode: "Remote",
    location: "Remote",
    duration: "2 Months",
    stipend: "₹10,000 / mo",
    skills: "Figma, Wireframing, Prototyping",
    desc: "Design mobile-first web layouts, create interactive prototypes, and conduct usability reviews."
  },
  {
    id: 5,
    title: "Full-Stack Developer Intern",
    company: "FinBridge Digital",
    domain: "Web Development",
    mode: "On-site",
    location: "Salmiya",
    duration: "4 Months",
    stipend: "200 KWD / mo",
    skills: "HTML, CSS, JavaScript, Node.js / Spring",
    desc: "Work across frontend components and backend database integrations for customer portals."
  },
  {
    id: 6,
    title: "Junior Java Developer Intern",
    company: "CoreLogic Labs",
    domain: "Backend / Java",
    mode: "Remote",
    location: "Remote",
    duration: "3 Months",
    stipend: "₹15,000 / mo",
    skills: "Core Java, JDBC, Git, MySQL",
    desc: "Assist senior engineers with database CRUD modules, bug fixes, and unit testing."
  }
];
const gridEl = document.getElementById("internships-grid");
const searchInput = document.getElementById("search-input");
const domainFilter = document.getElementById("domain-filter");
const modeFilter = document.getElementById("mode-filter");

const modalOverlay = document.getElementById("modal-overlay");
const closeModalBtn = document.getElementById("close-modal");
const applyForm = document.getElementById("apply-form");

const trackerTbody = document.getElementById("tracker-tbody");
const trackerEmpty = document.getElementById("tracker-empty");
const trackerWrapper = document.getElementById("tracker-wrapper");
const appCountEl = document.getElementById("app-count");

let applications = JSON.parse(localStorage.getItem("student_applications")) || [];
let selectedInternship = null;

function hasApplied(internshipId) {
  for (let i = 0; i < applications.length; i++) {
    if (applications[i].internshipId === internshipId) {
      return true;
    }
  }
  return false;
}
function renderInternships() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;
  const mode = modeFilter.value;
  gridEl.innerHTML = "";
  for (let i = 0; i < internships.length; i++) {
    const item = internships[i];
    const matchesSearch =
      query === "" ||
      item.title.toLowerCase().includes(query) ||
      item.company.toLowerCase().includes(query) ||
      item.skills.toLowerCase().includes(query);
    const matchesDomain = domain === "All" || item.domain === domain;
    const matchesMode = mode === "All" || item.mode === mode;
    if (!matchesSearch || !matchesDomain || !matchesMode) {
      continue;
    }
    const applied = hasApplied(item.id);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="badge">${item.domain}</span>
          <span class="mode-tag">${item.mode}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="company-name">${item.company}</p>
        <div class="card-info">
          <p><strong>Duration:</strong> ${item.duration}</p>
          <p><strong>Stipend:</strong> ${item.stipend}</p>
          <p><strong>Skills:</strong> ${item.skills}</p>
        </div>
      </div>
      <button type="button" class="${applied ? "btn-applied" : "btn-primary"}">
        ${applied ? "✓ Applied" : "View Details & Apply"} `;
    if (!applied) {
      card.querySelector("button").addEventListener("click", function () {
        openModal(item);
      });
    }
    gridEl.appendChild(card);
  }
}
function openModal(item) {
  selectedInternship = item;
  document.getElementById("modal-domain").textContent = item.domain + " • " + item.mode;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-company").textContent = item.company;
  document.getElementById("modal-location").textContent = item.location;
  document.getElementById("modal-duration").textContent = item.duration;
  document.getElementById("modal-stipend").textContent = item.stipend;
  document.getElementById("modal-desc").textContent = item.desc;
  document.getElementById("modal-skills").textContent = item.skills;

  modalOverlay.classList.remove("hidden");
}
function closeModal() {
  modalOverlay.classList.add("hidden");
  applyForm.reset();
  selectedInternship = null;
}
function renderTracker() {
  trackerTbody.innerHTML = "";
  appCountEl.textContent = applications.length;
  if (applications.length === 0) {
    trackerEmpty.style.display = "block";
    trackerWrapper.style.display = "none";
    return;
  }
  trackerEmpty.style.display = "none";
  trackerWrapper.style.display = "block";
  for (let i = 0; i < applications.length; i++) {
    const app = applications[i];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${app.role}</strong></td>
      <td>${app.company}</td>
      <td>${app.applicant}</td>
      <td>${app.date}</td>
      <td><span class="status-pill">${app.status}</span></td>
      <td><button type="button" class="withdraw-btn">Withdraw</button></td> `;
    tr.querySelector(".withdraw-btn").addEventListener("click", function () {
      applications.splice(i, 1);
      localStorage.setItem("student_applications", JSON.stringify(applications));
      renderTracker();
      renderInternships();
    });
    trackerTbody.appendChild(tr);
  }
}
applyForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!selectedInternship) return;
  const applicant = document.getElementById("applicant-name").value.trim();
  const email = document.getElementById("applicant-email").value.trim();
  const portfolio = document.getElementById("applicant-portfolio").value.trim();
  if (applicant === "" || email === "") return;
  applications.push({
    internshipId: selectedInternship.id,
    role: selectedInternship.title,
    company: selectedInternship.company,
    applicant: applicant,
    email: email,
    portfolio: portfolio,
    date: new Date().toLocaleDateString(),
    status: "Under Review"
  });
  localStorage.setItem("student_applications", JSON.stringify(applications));
  closeModal();
  renderInternships();
  renderTracker();
});
searchInput.addEventListener("input", renderInternships);
domainFilter.addEventListener("change", renderInternships);
modeFilter.addEventListener("change", renderInternships);
closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", function (event) {
  if (event.target === modalOverlay) {
    closeModal();
  }
});
renderInternships();
renderTracker();
