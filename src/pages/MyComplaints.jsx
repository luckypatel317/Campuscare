import { useEffect, useState } from "react";

import { db, auth } from "../firebase/config";

import { collection, query, where, getDocs } from "firebase/firestore";

import { useNavigate } from "react-router-dom";

function MyComplaints(){

const [complaints,setComplaints] = useState([]);

const navigate = useNavigate();

useEffect(()=>{

fetchComplaints();

},[]);

const fetchComplaints = async ()=>{

const q = query(
collection(db,"complaints"),
where("userId","==",auth.currentUser.uid)
);

const querySnapshot = await getDocs(q);

let data=[];

querySnapshot.forEach((doc)=>{

data.push({
id:doc.id,
...doc.data()
});

});

setComplaints(data);

};

const getStatusColor = (status)=>{

if(status==="Pending") return "bg-yellow-500";

if(status==="In Progress") return "bg-[#0F766E]";

if(status==="Resolved") return "bg-green-600";

return "bg-gray-400";

};

return(

<div className="min-h-screen bg-[radial-gradient(circle_at_top,#0F766E,#0B1F1A)] text-white">

{/* HEADER */}

<div className="bg-white/90 backdrop-blur-md shadow-lg px-8 py-5 flex justify-between items-center">

<h1 className="text-xl font-bold text-[#0F766E]">
CampusCare
</h1>

<button
onClick={()=>navigate("/user")}
className="bg-[#0F766E] text-white px-4 py-2 rounded-lg hover:bg-[#0b5f59] transition"
>

Back

</button>

</div>


{/* CONTENT */}

<div className="p-10">

<h2 className="text-2xl font-bold mb-8 text-white/90">

My Complaints

</h2>


{complaints.length===0 ?(

<div className="bg-white/90 text-gray-700 p-8 rounded-xl text-center shadow-lg">

<p className="font-semibold">
No complaints submitted yet.
</p>

<p className="text-sm text-gray-500 mt-2">
Report a problem to see it here.
</p>

</div>

):( 

<div className="grid gap-6">

{complaints.map((item)=>(

<div
key={item.id}
className="bg-white/95 text-gray-800 p-7 rounded-2xl shadow-lg transition hover:shadow-2xl hover:scale-[1.02]"
>

<div className="flex justify-between mb-3">

<h3 className="text-lg font-bold text-[#0F766E]">

{item.title}

</h3>

<span
className={`text-white px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(item.status)}`}
>

{item.status}

</span>

</div>


<p className="text-gray-600 mb-1">

<b>Category:</b> {item.category}

</p>

<p className="text-gray-600 mb-1">

<b>Location:</b> {item.location}

</p>

<p className="text-gray-600 mb-3">

{item.description}

</p>


<p className="text-xs text-gray-400">

Submitted:
{" "}
{new Date(
item.createdAt.seconds*1000
).toLocaleString()}

</p>

</div>

))}

</div>

)}

</div>


{/* Glow */}

<div className="fixed top-0 left-0 w-72 h-72 bg-[#F59E0B]/20 blur-3xl rounded-full"></div>

<div className="fixed bottom-0 right-0 w-72 h-72 bg-[#0F766E]/20 blur-3xl rounded-full"></div>

</div>

);

}

export default MyComplaints;