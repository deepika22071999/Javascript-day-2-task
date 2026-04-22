//  Task 2: Pass / Fail

console.log("Task 2: Pass / Fail");

for( let student of students){
    if(student.mark >= 50){
        console.log(student.name + " - Pass");
    } else {
        console.log(student.name + " - Fail");
    }
}
