let students = [
    {name: "Riya", marks: 80, class: "5th", address: "India"},
    {name: "Ravi Gupta", marks: 90, class: "8th", address: "USA"},
    {name: "Ravi Singh", marks: 70, class: "6th", address: "Mumbai"},
    {name: "Harsh", marks: 95, class: "5th", address: "Vapi"},
    {name: "Om", marks: 55, class: "5th", address: "Bangalore"},
    {name: "Akshay", marks: 99, class: "9th", address: "Chennai"}
];
let search = document.getElementById("find")
search.addEventListener("input",()=>{
    let display = students
        .filter(s => s.name.includes(search.value))
        .map(s => s.name)
    for (let i = 0; i < students.length; i++) {

        let student = document.getElementById("s" + (i + 1));

        if (display.includes(students[i].name)) {
            student.style.display = "block";
        }
        else {
            student.style.display = "none";
        }
    }

})
