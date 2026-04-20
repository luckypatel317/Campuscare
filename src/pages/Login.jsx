import { useState } from "react";

import { auth, db } from "../firebase/config";

import { signInWithEmailAndPassword } from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";

import { useNavigate } from "react-router-dom";

function Login(){

const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleLogin = async ()=>{

if(!email || !password){

alert("Enter email and password");

return;

}

try{

const userCredential =
await signInWithEmailAndPassword(
auth,
email,
password
);

const user = userCredential.user;

const docRef = doc(db,"users",user.uid);

const docSnap = await getDoc(docRef);

if(docSnap.exists()){

const role = docSnap.data().role;

if(role==="student" || role==="faculty"){

navigate("/user");

}

if(role==="admin"){

navigate("/admin");

}

}

}catch(error){

alert(error.message);

}

};

return(

<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-700 to-[#0B1F1A]">

<div className="bg-[#FDFBF7] p-8 rounded-2xl shadow-2xl w-96">

<h1 className="text-3xl font-bold text-center mb-2 text-gray-800">

CampusCare

</h1>

<p className="text-center text-gray-500 mb-6">

Login to your account

</p>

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
onClick={handleLogin}
className="bg-[#0F766E] text-white w-full py-3 rounded-lg hover:bg-[#0B5E58] transition font-semibold"
>

Login

</button>

<p className="text-center mt-4 text-sm text-gray-600">

Don't have an account?

<span
onClick={()=>navigate("/register")}
className="text-[#0F766E] cursor-pointer ml-1 font-semibold hover:text-[#F59E0B]"
>

Register

</span>

</p>

</div>

</div>

);

}

export default Login;