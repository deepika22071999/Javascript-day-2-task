// Task 3: Grade System

console.log("Task 3: Grade System");

for(let student of students){

    if(student.mark >= 90){
        console.log(student.name + " - A Grade");
    }
    else if(student.mark >= 75){
        console.log(student.name + " - B Grade");
    }
    else if(student.mark >= 50){
        console.log(student.name + " - C Grade");
    }
    else{
        console.log(student.name + " - Fail");
    }
}