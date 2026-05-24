const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("grade");
const addButton = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");
const averageGradeDisplay = document.getElementById("averageGrade");

let students = JSON.parse(localStorage.getItem("students")) || [];
let studentIdCounter = 0;

addButton.addEventListener("click", () => {
  // Get input values
  const name = nameInput.value.trim();
  const grade = parseFloat(gradeInput.value);

  // Validate name
  if (name === "") {
    alert("Name cannot be empty, please enter a valid name.");
    return;
  }

  // Validate grade
  if (isNaN(grade) || grade < 0 || grade > 100) {
    alert("Grade must be a number between 0 and 100.");
    return;
  }

  // Create student object
  const student = {
    id: Date.now(), 
    name: name,
    grade: grade,
  };


  // Add to array
  students.push(student);

  localStorage.setItem("students", JSON.stringify(students));
  localStorage.setItem("studentIdCounter", studentIdCounter);

  // Update UI
  displayStudents();
  updateAverageGrade();

  // Clear inputs
  nameInput.value = "";
  gradeInput.value = "";
});

// Display Students
function displayStudents() {
  studentList.innerHTML = "";

   let total = 0;

  students.forEach(student => {
    total += student.grade;
  });

  const average = students.length > 0
    ? total / students.length
    : 0;

  students.forEach(function (student, index) {
    const isAboveAverage = student.grade > average;

    const row = `
      <tr class="${isAboveAverage ? 'above-average' : ''}">
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.grade} <span class="grade-label">${isAboveAverage ? '(Above Average)' : ''}</span></td>

        <td>
          <button onclick="deleteStudent(${student.id})">
            Delete
          </button>
        </td>
      </tr>
    `;

    // Add row to table
    studentList.innerHTML += row;
  });
}

// Update Average Grade
function updateAverageGrade() {
  // Prevent division by zero
  if (students.length === 0) {
    averageGradeDisplay.textContent = "0";
    return;
  }

  let total = 0;

  // Add all grades
  students.forEach(function (student) {
    total += student.grade;
  });

  // Calculate average
  const average = total / students.length;

  // Display average
  averageGradeDisplay.textContent = average.toFixed(2);
}

// Delete Student
function deleteStudent(id) {
  students = students.filter(function (student) {
    return student.id !== id;
  });

  localStorage.setItem("students", JSON.stringify(students));

  // Refresh UI
  displayStudents();
  updateAverageGrade();
}

displayStudents();
updateAverageGrade();
