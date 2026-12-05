let students = [];

function addStudent() {

    let id = document.getElementById("studentId").value;
    let average = document.getElementById("average").value;

    if (id === "" || average === "") {
        alert("من فضلك أدخل جميع البيانات");
        return;
    }

    average = Number(average);

    if (!Number.isFinite(average) ||
        average < 0 || average > 100) {
        alert("أدخل متوسطًا صحيحًا من 0 إلى 100");
        return;
    }

    if (students.some(student => student.id === id)) {
        alert("رقم الطالب موجود بالفعل");
        return;
    }

    students.push({
        id: id,
        average: average
    });

    displayStudents();
    displayResults();

    document.getElementById("studentId").value = "";
    document.getElementById("average").value = "";
}

function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.average}</td>
        </tr>
        `;

    });
}

function displayResults() {

    let resultTable = document.getElementById("resultTable");

    resultTable.innerHTML = "";

    let strugglingStudents = students.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    strugglingStudents.forEach(student => {

        let newAverage = Math.min(student.average + 5, 50);

        resultTable.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.average}</td>
            <td class="success">${newAverage}</td>
        </tr>
        `;

    });

    if (strugglingStudents.length === 0) {
        resultTable.innerHTML = `
        <tr>
            <td colspan="3">لا يوجد طلاب متعثرون</td>
        </tr>
        `;
    }
}