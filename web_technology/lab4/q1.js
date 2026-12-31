// let name = prompt("Enter your name: ")
// let roll = prompt("Enter your roll no: ")
// let dept = prompt("Enter your department: ")
// let project_title = prompt("Enter your project title:")

// let student = {
//     Name: name,
//     Roll: roll,
//     Department: dept,
//     Project_Title: project_title
// }

// document.write(`
//     <p> <b> Student Name:</b> ${student.Name}  </p>
//     <p> <b> Roll Number:</b> ${student.Roll}    </p>
//     <p> <b> Department:</b> ${student.Department}   </p>
//     <p> <b> Project Title:</b> ${student.Project_Title} </p> 
//     `)

//-------------------

// let number = 12
// let i 
// for( i = 1; i <=10; i++){
//     document.write(`
//         <p> ${number} x ${i} = ${(number * i)}</p>
//     `)
// }

// ---------------------------


// for (let i = 1; i <= 3; i++) {

//     let pattern = "";

//     for (let j = 1; j <= 3 - i; j++) {
//         pattern += " ";
//     }

//     for (let k = 1; k <= (2 * i - 1); k++) {
//         pattern += "*";
//     }
//     console.log(pattern);
// }

// ---------------

// let n = 10;

// let a = 0;
// let b = 1;

// for (let i = 1; i <= n; i++) {

//     document.write(a + " ");

//     let c = a + b;

//     a = b;
//     b = c;
// }

// --------------

let students = [];
function addStudents() {

    do {
        let name = prompt("Enter Student Name:");
        let roll = prompt("Enter Roll Number:");
        let department = prompt("Enter Department:");
        let project = prompt("Enter Project Title:");

        let student = {
            name: name,
            rollNumber: roll,
            department: department,
            projectTitle: project
        };

        students.push(student);

    } while (confirm("Do you want to enter another student?"));

}

addStudents();

for (let i = 0; i < students.length; i++) {

    document.write(`
        <h3>Student ${i + 1}</h3>
        <p>Student Name: ${students[i].name}</p>
        <p>Roll Number: ${students[i].rollNumber}</p>
        <p>Department: ${students[i].department}</p>
        <p>Project Title: ${students[i].projectTitle}</p>
        <hr>
    `);

}
