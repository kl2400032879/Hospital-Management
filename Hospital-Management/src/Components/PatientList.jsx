import React from "react";

function PatientList(){

const patients=[
{name:"Ravi",age:30,disease:"Fever"},
{name:"Sita",age:25,disease:"Cold"}
]

return(
<div style={{margin:"20px"}}>

<h3>Patient List</h3>

<table border="1">
<tr>
<th>Name</th>
<th>Age</th>
<th>Disease</th>
</tr>

{patients.map((p,index)=>(
<tr key={index}>
<td>{p.name}</td>
<td>{p.age}</td>
<td>{p.disease}</td>
</tr>
))}

</table>

</div>
)
}

export default PatientList;