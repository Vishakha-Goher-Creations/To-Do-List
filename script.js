
const form = document.getElementById("student-form");
const submitBtn = document.getElementById("submitBtn");
const tbody = document.getElementById("studentsBody");
const emptyState = document.getElementById("emptyState");

const inputName = document.getElementById("studentName");
const inputId = document.getElementById("studentId");
const inputEmail = document.getElementById("email");
const inputContact = document.getElementById("contact");

const errorName = document.getElementById("errorName");
const errorId = document.getElementById("errorId");
const errorEmail = document.getElementById("errorEmail");
const errorContact = document.getElementById("errorContact");

const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

let editIndex = null;

const getStudents = () => JSON.parse(localStorage.getItem("students") || "[]");
const setStudents = (list) => localStorage.setItem("students", JSON.stringify(list));

const clearErrors = () => {
  errorName.textContent = "";
  errorId.textContent = "";
  errorEmail.textContent = "";
  errorContact.textContent = "";
};

const validate = (values) => {
  let errors = {};
  if (values.studentName.trim().length < 2) {
    errors.studentName = "Name must be at least 2 characters";
  }
  if (values.studentId.trim() === "" || isNaN(values.studentId)) {
    errors.studentId = "Student ID must be a number";
  }
  if (!values.email.includes("@") || !values.email.includes(".")) {
    errors.email = "Enter a valid email";
  }
  if (values.contact.trim().length !== 10 || isNaN(values.contact)) {
    errors.contact = "Contact must be 10 digits";
  }
  return errors;
};

const render = () => {
  const students = getStudents();
  tbody.innerHTML = "";
  if (students.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
  students.forEach((s, idx) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${idx + 1}</td>
      <td>${s.studentName}</td>
      <td>${s.studentId}</td>
      <td>${s.email}</td>
      <td>${s.contact}</td>
      <td class="actions">
        <button onclick="editStudent(${idx})">Edit</button>
        <button onclick="deleteStudent(${idx})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  const values = {
    studentName: inputName.value,
    studentId: inputId.value,
    email: inputEmail.value,
    contact: inputContact.value,
  };
  const errors = validate(values);
  if (Object.keys(errors).length > 0) {
    if (errors.studentName) errorName.textContent = errors.studentName;
    if (errors.studentId) errorId.textContent = errors.studentId;
    if (errors.email) errorEmail.textContent = errors.email;
    if (errors.contact) errorContact.textContent = errors.contact;
    return;
  }
  const students = getStudents();
  if (editIndex === null) {
    students.push(values);
  } else {
    students[editIndex] = values;
  }
  setStudents(students);
  render();
  form.reset();
  submitBtn.textContent = "Add Student";
  editIndex = null;
});

const editStudent = (index) => {
  const students = getStudents();
  const s = students[index];
  inputName.value = s.studentName;
  inputId.value = s.studentId;
  inputEmail.value = s.email;
  inputContact.value = s.contact;
  submitBtn.textContent = "Update Student";
  editIndex = index;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const deleteStudent = (index) => {
  const students = getStudents();
  if (confirm("Delete this record?")) {
    students.splice(index, 1);
    setStudents(students);
    render();
  }
};

document.addEventListener("DOMContentLoaded", render);
