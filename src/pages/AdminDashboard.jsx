import { useEffect, useState } from "react";
import { db, auth } from "../firebase/config";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function AdminDashboard(){

const [complaints,setComplaints] = useState([]);
const [search,setSearch] = useState("");

const navigate = useNavigate();

useEffect(()=>{

fetchComplaints();

},[]);

const fetchComplaints = async ()=>{

const querySnapshot = await getDocs(
collection(db,"complaints")
);

let data=[];

querySnapshot.forEach((doc)=>{

data.push({
id:doc.id,
...doc.data()
});

});

setComplaints(data);

};

const updateStatus = async(id,status)=>{

let updateData={status};

if(status==="In Progress")
updateData.inProgressAt=new Date();

if(status==="Resolved")
updateData.resolvedAt=new Date();

await updateDoc(
doc(db,"complaints",id),
updateData
);

fetchComplaints();

};

const handleLogout = async ()=>{

await signOut(auth);

navigate("/login");

};

const formatDate=(time)=>{

if(!time) return "Not yet";

return new Date(
time.seconds*1000
).toLocaleDateString();

};

const getStatusColor=(status)=>{

if(status==="Pending")
return "bg-amber-100 text-amber-700";

if(status==="In Progress")
return "bg-teal-100 text-teal-700";

if(status==="Resolved")
return "bg-emerald-100 text-emerald-700";

return "bg-gray-100";

};

const total = complaints.length;

const pending =
complaints.filter(c=>c.status==="Pending").length;

const progress =
complaints.filter(c=>c.status==="In Progress").length;

const resolved =
complaints.filter(c=>c.status==="Resolved").length;

return(

<div className="min-h-screen bg-[#F0FDFA]">

{/* HEADER */}

<div className="bg-white border-b border-[#D1FAE5] px-10 py-5 flex justify-between items-center">

<div>

<h1 className="text-2xl font-bold text-[#0F766E]">
CampusCare Admin
</h1>

<p className="text-gray-500 text-sm">
Complaint Management Dashboard
</p>

</div>

<button
onClick={handleLogout}
className="bg-[#0F766E] text-white px-5 py-2 rounded-lg hover:bg-[#0B5F59] transition"
>

Logout

</button>

</div>


{/* CONTENT */}

<div className="p-10">

{/* STATS */}

<div className="grid md:grid-cols-4 gap-6 mb-10">

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-500">
📋 Total Complaints
</p>

<h2 className="text-3xl font-bold text-[#0F766E]">
{total}
</h2>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-500">
⏳ Pending
</p>

<h2 className="text-3xl font-bold text-[#F59E0B]">
{pending}
</h2>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-500">
⚙️ In Progress
</p>

<h2 className="text-3xl font-bold text-[#0F766E]">
{progress}
</h2>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<p className="text-gray-500">
✅ Resolved
</p>

<h2 className="text-3xl font-bold text-emerald-600">
{resolved}
</h2>

</div>

</div>


{/* SEARCH */}

<input
placeholder="Search complaints..."
className="border border-[#D1FAE5] p-3 rounded-lg w-full mb-8 focus:ring-2 focus:ring-[#0F766E] outline-none"
onChange={(e)=>setSearch(e.target.value)}
/>


{/* COMPLAINT LIST */}

<div className="grid gap-6">

{complaints
.filter(c=>
c.title.toLowerCase().includes(
search.toLowerCase()
)
)
.map((item)=>(

<div
key={item.id}
className="bg-white p-7 rounded-xl shadow hover:shadow-lg transition"
>

{/* TITLE */}

<div className="flex justify-between mb-4">

<h3 className="text-lg font-semibold text-[#0F766E]">
{item.title}
</h3>

<span
className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(item.status)}`}
>

{item.status}

</span>

</div>


{/* DETAILS */}

<p className="text-gray-600">
<b>Category:</b> {item.category}
</p>

<p className="text-gray-600">
<b>Location:</b> {item.location}
</p>

<p className="text-gray-600 mb-4">
{item.description}
</p>


{/* TIMELINE */}

<div className="border-t pt-5">

<h4 className="font-semibold mb-4 text-gray-700">

Complaint Progress

</h4>

<div>

{/* Registered */}

<div className="flex items-start mb-6">

<div className="flex flex-col items-center">

<div className="w-4 h-4 bg-[#F59E0B] rounded-full"></div>

<div className="w-[2px] h-14 bg-gray-300"></div>

</div>

<div className="ml-4">

<p className="font-semibold">
Registered
</p>

<p className="text-gray-500 text-sm">
{formatDate(item.createdAt)}
</p>

</div>

</div>


{/* Progress */}

<div className="flex items-start mb-6">

<div className="flex flex-col items-center">

<div className={`w-4 h-4 rounded-full ${
item.inProgressAt ?
"bg-[#0F766E]" :
"bg-gray-300"
}`}></div>

<div className="w-[2px] h-14 bg-gray-300"></div>

</div>

<div className="ml-4">

<p className="font-semibold">
In Progress
</p>

<p className="text-gray-500 text-sm">
{formatDate(item.inProgressAt)}
</p>

</div>

</div>


{/* Resolved */}

<div className="flex items-start">

<div className={`w-4 h-4 rounded-full ${
item.resolvedAt ?
"bg-emerald-500" :
"bg-gray-300"
}`}></div>

<div className="ml-4">

<p className="font-semibold">
Resolved
</p>

<p className="text-gray-500 text-sm">
{formatDate(item.resolvedAt)}
</p>

</div>

</div>

</div>

</div>


{/* ACTION BUTTONS */}

<div className="flex gap-3 mt-6">

<button
onClick={()=>updateStatus(item.id,"Pending")}
className="bg-[#F59E0B] text-white px-3 py-1 rounded hover:opacity-90"
>

Pending

</button>

<button
onClick={()=>updateStatus(item.id,"In Progress")}
className="bg-[#0F766E] text-white px-3 py-1 rounded hover:opacity-90"
>

In Progress

</button>

<button
onClick={()=>updateStatus(item.id,"Resolved")}
className="bg-emerald-600 text-white px-3 py-1 rounded hover:opacity-90"
>

Resolved

</button>

</div>

</div>

))}

</div>

</div>

</div>

);

}

export default AdminDashboard;