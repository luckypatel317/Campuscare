import { useState } from "react";
import { db, auth } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function ReportProblem(){

const [title,setTitle] = useState("");
const [category,setCategory] = useState("");
const [location,setLocation] = useState("");
const [description,setDescription] = useState("");

const navigate = useNavigate();

const handleSubmit = async ()=>{

if(!title || !category || !location || !description){

alert("Please fill all fields");
return;

}

try{

await addDoc(collection(db,"complaints"),{

title,
category,
location,
description,

status:"Pending",

createdAt:new Date(),
inProgressAt:null,
resolvedAt:null,

userId:auth.currentUser.uid

});

alert("Complaint Submitted Successfully");

navigate("/user");

}catch(error){

alert(error.message);

}

};

return(

<div className="min-h-screen bg-[radial-gradient(circle_at_top,#0F766E,#0B1F1A)] flex justify-center items-center relative">

{/* Glow Effects */}

<div className="absolute top-0 left-0 w-72 h-72 bg-[#F59E0B]/20 blur-3xl rounded-full"></div>

<div className="absolute bottom-0 right-0 w-72 h-72 bg-[#0F766E]/20 blur-3xl rounded-full"></div>


{/* Card */}

<div className="bg-white/95 backdrop-blur-md w-[450px] p-9 rounded-2xl shadow-2xl relative">

{/* Close */}

<button
onClick={()=>navigate("/user")}
className="absolute right-5 top-5 text-gray-400 hover:text-black text-lg"
>
✕
</button>


{/* Heading */}

<h2 className="text-2xl font-bold mb-1 text-[#0F766E]">

Report a Problem

</h2>

<p className="text-gray-500 mb-6 text-sm">

Submit campus issues for quick resolution

</p>


{/* Title */}

<label className="block text-sm font-semibold mb-1">

Problem Title

</label>

<input
placeholder="Brief title of issue"
className="border w-full p-3 rounded-lg mb-4 focus:ring-2 focus:ring-[#0F766E] outline-none transition"
onChange={(e)=>setTitle(e.target.value)}
/>


{/* Category */}

<label className="block text-sm font-semibold mb-1">

Category

</label>

<select
className="border w-full p-3 rounded-lg mb-4 focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setCategory(e.target.value)}
>

<option value="">
Select category
</option>

<option>
⚡ Electricity
</option>

<option>
💧 Water
</option>

<option>
🌐 Network
</option>

<option>
🏫 Classroom
</option>

<option>
📌 Other
</option>

</select>


{/* Location */}

<label className="block text-sm font-semibold mb-1">

Location

</label>

<input
placeholder="Building, Room or Area"
className="border w-full p-3 rounded-lg mb-4 focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setLocation(e.target.value)}
/>


{/* Description */}

<label className="block text-sm font-semibold mb-1">

Description

</label>

<textarea
placeholder="Describe the problem..."
className="border w-full p-3 rounded-lg mb-5 h-24 focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setDescription(e.target.value)}
/>


{/* Submit */}

<button
onClick={handleSubmit}
className="bg-gradient-to-r from-[#F59E0B] to-[#0F766E] text-white w-full py-3 rounded-lg hover:scale-105 transition font-semibold shadow-lg"
>

Submit Complaint

</button>

</div>

</div>

);

}

export default ReportProblem;