// Dark Mode

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

// Courses

const courses=[

{
name:"Java Programming",
duration:"3 Months"
},

{
name:"Web Development",
duration:"4 Months"
},

{
name:"Python Development",
duration:"3 Months"
},

{
name:"Data Structures",
duration:"2 Months"
}

];

displayCourses(courses);

function displayCourses(data){

const container =
document.getElementById(
"courseContainer"
);

container.innerHTML="";

data.forEach(course=>{

container.innerHTML+=`

<div class="course">

<h3>${course.name}</h3>

<p>
Duration:
${course.duration}
</p>

</div>

`;

});

}

// Search

function searchCourses(){

const text =
document.getElementById("search")
.value.toLowerCase();

const filtered =
courses.filter(course=>

course.name
.toLowerCase()
.includes(text)

);

displayCourses(filtered);

}

// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit",

function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let message =
document.getElementById("message").value;

let output =
document.getElementById("output");

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name===""){

output.innerHTML=
"Enter Name";

return;

}

if(!emailPattern.test(email)){

output.innerHTML=
"Invalid Email";

return;

}

if(message===""){

output.innerHTML=
"Enter Message";

return;

}

output.innerHTML=
"Submitted Successfully";

});

// Todo + Local Storage

loadTasks();

function addTask(){

let task =
document.getElementById("taskInput")
.value;

if(task==="") return;

let tasks =
JSON.parse(
localStorage.getItem("tasks")
)||[];

tasks.push(task);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

document
.getElementById("taskInput")
.value="";

loadTasks();

}

function loadTasks(){

let tasks =
JSON.parse(
localStorage.getItem("tasks")
)||[];

let list =
document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

let li =
document.createElement("li");

li.innerHTML=`

${task}

<button
onclick="deleteTask(${index})">

Delete

</button>

`;

list.appendChild(li);

});

}

function deleteTask(index){

let tasks =
JSON.parse(
localStorage.getItem("tasks")
);

tasks.splice(index,1);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

loadTasks();

}