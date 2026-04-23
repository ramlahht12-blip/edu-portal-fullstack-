let students = JSON.parse(localStorage.getItem("students")) || [];

function getGrade(marks) {
    if (marks >= 80) return "A";
    else if (marks >= 60) return "B";
    else if (marks >= 40) return "C";
    else return "Fail";
}

function addStudent() {
    let name = document.getElementById("name").value;
    let subject = document.getElementById("subject").value;
    let marks = document.getElementById("marks").value;

    if (!name || !subject || !marks) {
        alert("Please fill all fields");
        return;
    }
     let student = {
        name,
        subject,
        marks,
        grade: getGrade(marks)
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

function displayStudents() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";
     students.forEach(s => {
        let row = `<tr>
            <td>${s.name}</td>
            <td>${s.subject}</td>
            <td>${s.marks}</td>
            <td>${s.grade}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

displayStudents();