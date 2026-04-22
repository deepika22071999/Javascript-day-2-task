//Task 6: Add New Student

console.log("Task 6: Add New Student");

students.push({id:5, name:"Rahul", mark:88, course:"Node JS"});

for(let student of students){
    console.log(student.id, student.name, student.mark, student.course);
}