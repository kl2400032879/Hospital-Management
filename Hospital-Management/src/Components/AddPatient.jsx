import React, {useState} from "react";

function AddPatient(){

const [patients,setPatients]=useState([]);
const [name,setName]=useState("");
const [age,setAge]=useState("");
const [disease,setDisease]=useState("");

const addPatient=()=>{
const newPatient={name,age,disease}
setPatients([...patients,newPatient])
}

return(
<div style={{margin:"20px"}}>

<h3>Add Patient</h3>

<input placeholder="Name"
onChange={(e)=>setName(e.target.value)}/>

<br/><br/>

<input placeholder="Age"
onChange={(e)=>setAge(e.target.value)}/>

<br/><br/>

<input placeholder="Disease"
onChange={(e)=>setDisease(e.target.value)}/>

<br/><br/>

<button onClick={addPatient}>Add</button>

</div>
)
}

export default AddPatient;