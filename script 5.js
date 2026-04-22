
// Task 5: Course search

console.log("Task 5: Course Search");

let searchCourse = "React";

for (let i = 0; i < students.length; i++) {

    if (students[i].course === searchCourse) {

        console.log(
            "ID:", students[i].id,
            "Name:", students[i].name,
            "Mark:", students[i].mark,
            "Course:", students[i].course
        );

    }

}

