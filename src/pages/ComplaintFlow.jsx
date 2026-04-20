import { useParams,useNavigate } from "react-router-dom";
import { useEffect,useState } from "react";
import { db } from "../firebase/config";
import { doc,getDoc } from "firebase/firestore";

function ComplaintFlow(){

const {id}=useParams();
const navigate=useNavigate();
const [data,setData]=useState(null);

useEffect(()=>{
fetchData();
},[]);

const fetchData=async()=>{

const docRef = doc(db,"complaints",id);
const docSnap = await getDoc(docRef);

if(docSnap.exists()){
setData(docSnap.data());
}

};

if(!data) return <div className="p-10">Loading...</div>;

const format=(time)=>{

if(!time) return "Not yet";

return new Date(time.seconds*1000).toLocaleDateString();

};

return(

<div className="min-h-screen bg-slate-50 flex justify-center items-center">

<div className="bg-white p-8 rounded-xl shadow-lg w-[500px]">

<h2 className="text-2xl font-bold mb-6">
Complaint Timeline
</h2>

<h3 className="font-semibold mb-6">
{data.title}
</h3>

<div className="border-l-4 border-gray-200 pl-6 space-y-8">

{/* Registered */}

<div className="relative">

<div className="absolute -left-[34px] w-5 h-5 bg-yellow-400 rounded-full"></div>

<h4 className="font-semibold">
Complaint Registered
</h4>

<p className="text-gray-500">
{format(data.createdAt)}
</p>

</div>

{/* In Progress */}

<div className="relative">

<div className="absolute -left-[34px] w-5 h-5 bg-blue-500 rounded-full"></div>

<h4 className="font-semibold">
In Progress
</h4>

<p className="text-gray-500">
{format(data.inProgressAt)}
</p>

</div>

{/* Resolved */}

<div className="relative">

<div className="absolute -left-[34px] w-5 h-5 bg-green-500 rounded-full"></div>

<h4 className="font-semibold">
Resolved
</h4>

<p className="text-gray-500">
{format(data.resolvedAt)}
</p>

</div>

</div>

<button
onClick={()=>navigate(-1)}
className="mt-8 bg-gray-500 text-white px-5 py-2 rounded"
>
Back
</button>

</div>

</div>

);

}

export default ComplaintFlow;