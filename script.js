
let students = [];

function calculateAverage(marks) {

  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total += marks[i];   // loop through each mark, keep adding
  }

  // Step 2: divide by the number of marks
  let average = total / marks.length;

  // Step 3: round to 1 decimal place and send it back
  return Math.round(average * 10) / 10;
 
}

//console.log(calculateAverage([88, 92, 95]) )

function getStatus(average) {
  if (average >= 50) {
    return "Pass";
  } else {
    return "Fail";
  }
}
function addStudent() {
  // 1. Read input values from the HTML
  let name  = document.getElementById("nameInput").value.trim();
  let mark1 = Number(document.getElementById("mark1").value);
  let mark2 = Number(document.getElementById("mark2").value);
  let mark3 = Number(document.getElementById("mark3").value);

  // 2. Basic validation — don't add empty/bad data
  if (name === "") {
    alert("Please enter a student name.");
    return;   // stop the function here
  }
  if (mark1 < 0 || mark1 > 100 || mark2 < 0 || mark2 > 100 || mark3 < 0 || mark3 > 100) {
    alert("Marks must be between 0 and 100.");
    return;
  }

  // 3. Build a student object using our two helper functions
  let average = calculateAverage([mark1, mark2, mark3]);
  let status  = getStatus(average);

  let newStudent = {
    name:    name,
    marks:   [mark1, mark2, mark3],
    average: average,
    status:  status
  };

  // 4. Add the new student to our array
  students.push(newStudent);

  // 5. Clear the input boxes ready for the next student
  document.getElementById("nameInput").value = "";
  document.getElementById("mark1").value = "";
  document.getElementById("mark2").value = "";
  document.getElementById("mark3").value = "";

  // 6. Re-draw the results on the page
  displayStudents();
}
function displayStudents() {
  // Grab the div where results go
  let resultsDiv = document.getElementById("results");

  // If no students yet, show a message
  if (students.length === 0) {
    resultsDiv.innerHTML = "<p>No students added yet.</p>";
    return;
  }

  // Find the highest average (for top performer highlight)
  let topAverage = 0;
  for (let i = 0; i < students.length; i++) {
    if (students[i].average > topAverage) {
      topAverage = students[i].average;
    }
  }

  // Build the table HTML as a string
  let html = `
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Marks</th>
          <th>Average</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
  `;

  // Loop through every student and add a row
  for (let i = 0; i < students.length; i++) {
    let s = students[i];
    let isTop = s.average === topAverage;   // boolean: is this the top student?

    html += `
      <tr class="${s.status === 'Pass' ? 'pass' : 'fail'} ${isTop ? 'top' : ''}">
        <td>${isTop ? "★ " : ""}${s.name}</td>
        <td>${s.marks.join(", ")}</td>
        <td>${s.average}</td>
        <td>${s.status}</td>
      </tr>
    `;
  }

  html += `</tbody></table>`;

  // Inject the HTML string into the page
  resultsDiv.innerHTML = html;
}