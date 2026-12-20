const STORAGE_KEY = "ems_employees";
const defaultEmployees = [
  {
    id: "EMP-101",
    name: "Arun Kumar",
    email: "arun.kumar@company.com",
    dept: "Engineering",
    role: "Full-Stack Developer",
    salary: 950
  },
  {
    id: "EMP-102",
    name: "Rekha Menon",
    email: "rekha.menon@company.com",
    dept: "Human Resources",
    role: "HR Specialist",
    salary: 750
  },
  {
    id: "EMP-103",
    name: "Tariq Al-Sabah",
    email: "tariq.sabah@company.com",
    dept: "Finance",
    role: "Financial Analyst",
    salary: 880
  }
];
let employees = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultEmployees;
let editIndex = -1;
const form = document.getElementById("employee-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const idInput = document.getElementById("emp-id");
const nameInput = document.getElementById("emp-name");
const emailInput = document.getElementById("emp-email");
const deptInput = document.getElementById("emp-dept");
const roleInput = document.getElementById("emp-role");
const salaryInput = document.getElementById("emp-salary");

const tbody = document.getElementById("employee-tbody");
const emptyMsg = document.getElementById("empty-msg");
const totalCountEl = document.getElementById("total-count");
const searchInput = document.getElementById("search-input");
const deptFilter = document.getElementById("dept-filter");
function saveEmployees() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}
function resetFormMode() {
  editIndex = -1;
  form.reset();
  formTitle.textContent = "Add New Employee";
  submitBtn.textContent = "Add Employee";
  cancelEditBtn.classList.add("hidden");
}
function startEdit(index) {
  const emp = employees[index];
  editIndex = index;
  idInput.value = emp.id;
  nameInput.value = emp.name;
  emailInput.value = emp.email;
  deptInput.value = emp.dept;
  roleInput.value = emp.role;
  salaryInput.value = emp.salary;
  formTitle.textContent = "Update Employee (" + emp.id + ")";
  submitBtn.textContent = "Save Changes";
  cancelEditBtn.classList.remove("hidden");
}
function deleteEmployee(index) {
  employees.splice(index, 1);
  saveEmployees();
  if (editIndex === index) {
    resetFormMode();
  }
  renderTable();
}
function renderTable() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedDept = deptFilter.value;
  tbody.innerHTML = "";
  let visibleCount = 0;
  for (let i = 0; i < employees.length; i++) {
    const emp = employees[i];
    const matchesSearch =
      query === "" ||
      emp.id.toLowerCase().includes(query) ||
      emp.name.toLowerCase().includes(query) ||
      emp.role.toLowerCase().includes(query);
    const matchesDept = selectedDept === "All" || emp.dept === selectedDept;
    if (!matchesSearch || !matchesDept) {
      continue;
    }
    visibleCount++;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${emp.id}</strong></td>
      <td>
        <strong>${emp.name}</strong>
        <span class="emp-sub">${emp.email}</span>
      </td>
      <td><span class="dept-badge">${emp.dept}</span></td>
      <td>${emp.role}</td>
      <td>${Number(emp.salary).toFixed(2)} rupees</td>
      <td>
        <div class="action-group">
          <button type="button" class="edit-btn">Edit</button>
          <button type="button" class="del-btn">Delete</button>
        </div>
      </td> `;
    tr.querySelector(".edit-btn").addEventListener("click", function () {
      startEdit(i);
    });
    tr.querySelector(".del-btn").addEventListener("click", function () {
      deleteEmployee(i);
    });
    tbody.appendChild(tr);
  }
  totalCountEl.textContent = employees.length;
  if (visibleCount === 0) {
    emptyMsg.classList.remove("hidden");
  }else {
    emptyMsg.classList.add("hidden");
  }
}
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const employeeRecord = {
    id: idInput.value.trim(),
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    dept: deptInput.value,
    role: roleInput.value.trim(),
    salary: Number(salaryInput.value)
  };
  if (editIndex === -1) {
    employees.push(employeeRecord);
  } else {
    employees[editIndex] = employeeRecord;
  }
  saveEmployees();
  resetFormMode();
  renderTable();
});
cancelEditBtn.addEventListener("click", resetFormMode);
searchInput.addEventListener("input", renderTable);
deptFilter.addEventListener("change", renderTable);
renderTable();
