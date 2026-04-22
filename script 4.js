// Task 4: Topper Student

console.log("Task 4: Topper");

let topper = students[0];

for(let student of students){
    if(student.mark > topper.mark){
        topper = student;
    }
}

console.log("Topper is " + topper.name + " - " + topper.mark);

