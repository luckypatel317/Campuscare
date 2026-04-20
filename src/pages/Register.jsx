import { useState } from "react";

import { auth, db } from "../firebase/config";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";

import { useNavigate } from "react-router-dom";

function Register(){

const [name,setName] = useState("");

const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const [role,setRole] = useState("student");

const navigate = useNavigate();

const handleRegister = async ()=>{

if(!name || !email || !password){

alert("Please fill all fields");

return;

}

try{

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const user = userCredential.user;

await setDoc(doc(db,"users",user.uid),{

name:name,

email:email,

role:role,

createdAt:new Date()

});

alert("User Registered Successfully");

navigate("/");

}catch(error){

alert(error.message);

}

};

return(

<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0F766E] to-[#0B1F1A]">

<div className="bg-[#FDFBF7] p-8 rounded-2xl shadow-xl w-96">

<h1 className="text-3xl font-bold text-center mb-2 text-gray-800">

CampusCare

</h1>

<p className="text-center text-gray-500 mb-6">

Create your account

</p>

<input
placeholder="Full Name"
className="border w-full p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setName(e.target.value)}
/>

<select
className="border w-full p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setRole(e.target.value)}
>

<option value="student">
Student
</option>

<option value="faculty">
Faculty
</option>

</select>

<input
placeholder="College Email"
className="border w-full p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border w-full p-3 rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={handleRegister}
className="bg-[#0F766E] text-white w-full py-3 rounded-lg hover:bg-[#0B5E58] transition font-semibold"
>

Create Account

</button>

<p className="text-center mt-4 text-sm text-gray-600">

Already have an account?

<span
onClick={()=>navigate("/login")}
className="text-[#0F766E] cursor-pointer ml-1 font-semibold"
>

Login

</span>

</p>

</div>

</div>

);

}

export default Register;