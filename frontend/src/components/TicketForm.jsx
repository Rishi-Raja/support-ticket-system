import {useState} from "react";
import API from "../api/axios";

function TicketForm({reload}){
const [form,setForm]=useState({
title:"",
description:"",
priority:"Low",
assignedTo:""
});
const createTicket=async()=>{
try{
await API.post(
"/tickets",
form,
{
headers:{
Authorization:
`Bearer ${localStorage.getItem("token")}`
}
}
);
alert("Ticket Created");
reload();
}
catch(error){
alert(
"Error creating ticket"
);
}
}
return (
<div className="login-container">
<h3>Create Ticket</h3>
<input
placeholder="Title"
onChange={
e=>setForm({...form,title:e.target.value})
}
/>
<textarea
placeholder="Description"
onChange={
e=>setForm({
...form,
description:e.target.value
})
}
/>

<select
onChange={
e=>setForm({
...form,
priority:e.target.value
})
}
>
<option>Low</option>
<option>Medium</option>
<option>High</option>
</select>
<input
placeholder="Assigned To"
onChange={
e=>setForm({
...form,
assignedTo:e.target.value
})
}
/>
<button onClick={createTicket}>
Create
</button>
</div>
)
}
export default TicketForm;