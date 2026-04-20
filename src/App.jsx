import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";

import Login from "./pages/Login";

import Register from "./pages/Register";

import UserDashboard from "./pages/UserDashboard";

import AdminDashboard from "./pages/AdminDashboard";

import ReportProblem from "./pages/ReportProblem";

import MyComplaints from "./pages/MyComplaints";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Landing />} />

<Route path="/login" element={<Login />} />

<Route path="/register" element={<Register />} />

<Route path="/user" element={<UserDashboard />} />

<Route path="/admin" element={<AdminDashboard />} />

<Route path="/report" element={<ReportProblem />} />

<Route path="/complaints" element={<MyComplaints />} />

</Routes>

</BrowserRouter>

);

}

export default App;