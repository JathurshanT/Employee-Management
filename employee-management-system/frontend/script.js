const API =
"http://localhost:5000/api/employees";

const form =
document.getElementById(
"employeeForm"
);

async function loadEmployees(){

const response =
await fetch(API);

const employees =
await response.json();

const list =
document.getElementById(
"employeeList"
);

list.innerHTML = "";

employees.forEach(emp => {

list.innerHTML += `
<div class="employee">

<h3>${emp.name}</h3>

<p>${emp.email}</p>

<p>${emp.department}</p>

<p>${emp.salary}</p>

<button
onclick="deleteEmployee(
'${emp._id}'
)">
Delete
</button>

</div>
`;

});

}

form.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const employee = {

name:
document.getElementById(
"name"
).value,

email:
document.getElementById(
"email"
).value,

department:
document.getElementById(
"department"
).value,

salary:
document.getElementById(
"salary"
).value
};

await fetch(API,{

method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify(employee)

});

form.reset();

loadEmployees();

});

async function deleteEmployee(id){

await fetch(
`${API}/${id}`,
{
method:"DELETE"
}
);

loadEmployees();

}

loadEmployees();