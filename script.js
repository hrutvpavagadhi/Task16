let students = [
    {name: "abc", marks: 80, class: "5th", address: "India"},
    {name: "def", marks: 90, class: "8th", address: "USA"},
    {name: "xyz", marks: 70, class: "6th", address: "Mumbai"},
    {name: "hp", marks: 95, class: "5th", address: "Vapi"},
    {name: "om", marks: 55, class: "5th", address: "Bangalore"},
    {name: "og", marks: 99, class: "9th", address: "Chennai"}
];

let search = document.getElementById("find");
let container = document.getElementById("container");

function render(arr) {
    let display = arr.map(s => `
        <div class="card">
            <ul>
                <li>Student Name: ${s.name}</li>
                <li>Marks: ${s.marks}</li>
                <li>Class: ${s.class}</li>
                <li>Address: ${s.address}</li>
            </ul>
        </div>
    `);

    container.innerHTML = display.join("");
}

render(students);

search.addEventListener("input", () => {
    let filtered = students
        .filter(s => s.name.includes(search.value));

    render(filtered);
});
