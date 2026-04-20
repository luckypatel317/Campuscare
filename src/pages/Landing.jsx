import { useNavigate } from "react-router-dom";

function Landing(){

const navigate = useNavigate();

return(

<div className="body">

<style>

{`

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
}

html{
scroll-behavior:smooth;
}

.body{
background:radial-gradient(circle at top,#0F766E,#0B1F1A);
color:#F9FAFB;
min-height:100vh;
}

/* NAVBAR */

header{
display:flex;
justify-content:space-between;
align-items:center;
padding:20px 80px;
position:sticky;
top:0;
background:rgba(11,31,26,0.85);
backdrop-filter:blur(10px);
z-index:100;
}

.logo{
font-size:28px;
font-weight:800;
animation:fadeDown 1s ease;
}

.nav{
display:flex;
align-items:center;
}

.nav a{
margin-left:35px;
text-decoration:none;
color:white;
cursor:pointer;
transition:.3s;
font-weight:500;
}

.nav a:hover{
color:#F59E0B;
}

/* HERO */

.hero{
display:flex;
align-items:center;
justify-content:space-between;
padding:100px 80px;
}

.hero-text{
max-width:520px;
}

.hero-text h1{
font-size:58px;
margin-bottom:20px;
font-weight:800;
line-height:1.2;
animation:slideRight 1s ease;
}

.hero-text p{
font-size:18px;
margin-bottom:35px;
opacity:.9;
font-weight:400;
animation:slideLeft 1.2s ease;
}

.btn{
padding:14px 32px;
border-radius:12px;
border:none;
cursor:pointer;
font-weight:600;
margin-right:15px;
transition:.3s;
animation:fadeUp 1.4s ease;
}

.btn-primary{
background:linear-gradient(135deg,#F59E0B,#0F766E);
color:white;
box-shadow:0 10px 25px rgba(0,0,0,0.3);
}

.btn-primary:hover{
transform:translateY(-4px);
}

.btn-outline{
background:transparent;
border:2px solid rgba(255,255,255,0.6);
color:white;
}

.btn-outline:hover{
border-color:#F59E0B;
color:#F59E0B;
}

.hero-img{
width:420px;
animation:float 4s ease-in-out infinite;
}

/* FEATURES */

.features{
background:#FDFBF7;
color:#1F2937;
padding:90px;
border-radius:40px 40px 0 0;
margin-top:60px;
}

.features h2{
text-align:center;
margin-bottom:55px;
font-size:38px;
font-weight:800;
animation:fadeUp 1s ease;
}

.feature-grid{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:35px;
}

.card{
background:white;
padding:35px;
border-radius:22px;
text-align:center;
transition:.4s;
border:1px solid rgba(0,0,0,0.05);
opacity:0;
animation:fadeUp 1s ease forwards;
}

.card:nth-child(1){animation-delay:.2s;}
.card:nth-child(2){animation-delay:.4s;}
.card:nth-child(3){animation-delay:.6s;}

.card:hover{
transform:translateY(-10px);
box-shadow:0 20px 40px rgba(0,0,0,0.15);
}

.card h3{
font-weight:700;
margin-bottom:12px;
font-size:20px;
}

.card p{
font-weight:400;
color:#4B5563;
}

/* STEPS */

.steps{
padding:90px;
text-align:center;
}

.steps h2{
font-size:38px;
margin-bottom:55px;
font-weight:800;
animation:fadeUp 1s ease;
}

.step-grid{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:35px;
}

.step{
background:rgba(255,255,255,0.08);
padding:35px;
border-radius:22px;
transition:.3s;
opacity:0;
animation:fadeUp 1s ease forwards;
}

.step:nth-child(1){animation-delay:.3s;}
.step:nth-child(2){animation-delay:.6s;}
.step:nth-child(3){animation-delay:.9s;}

.step:hover{
transform:translateY(-8px);
background:rgba(255,255,255,0.15);
}

.step-number{
font-size:34px;
font-weight:800;
margin-bottom:10px;
color:#F59E0B;
}

.step h3{
font-weight:700;
margin-bottom:10px;
}

.step p{
font-weight:400;
opacity:.9;
}

/* FOOTER */

footer{
text-align:center;
padding:30px;
background:#020617;
margin-top:40px;
font-weight:500;
}

/* ANIMATIONS */

@keyframes slideRight{

from{
opacity:0;
transform:translateX(-60px);
}

to{
opacity:1;
transform:translateX(0);
}

}

@keyframes slideLeft{

from{
opacity:0;
transform:translateX(60px);
}

to{
opacity:1;
transform:translateX(0);
}

}

@keyframes fadeUp{

from{
opacity:0;
transform:translateY(40px);
}

to{
opacity:1;
transform:translateY(0);
}

}

@keyframes fadeDown{

from{
opacity:0;
transform:translateY(-40px);
}

to{
opacity:1;
transform:translateY(0);
}

}

@keyframes float{

0%{
transform:translateY(0px);
}

50%{
transform:translateY(-15px);
}

100%{
transform:translateY(0px);
}

}

/* RESPONSIVE */

@media(max-width:900px){

.hero{
flex-direction:column;
text-align:center;
padding:60px 20px;
}

.hero-img{
width:300px;
margin-top:30px;
}

.feature-grid{
grid-template-columns:1fr;
}

.step-grid{
grid-template-columns:1fr;
}

header{
padding:20px;
}

}

`}

</style>


<header>

<div className="logo">
CampusCare
</div>

<div className="nav">

<a href="#">
Home
</a>

<a href="#features">
Features
</a>

<a href="#steps">
How it works
</a>

<a onClick={()=>navigate("/login")}>
Login
</a>

</div>

</header>


<section className="hero">

<div className="hero-text">

<h1>
Smart Campus Issue Management
</h1>

<p>
Report campus problems easily, track progress in real time, and improve student life through smart digital management.
</p>

<button 
className="btn btn-primary"
onClick={()=>navigate("/register")}
>
Get Started
</button>

<button 
className="btn btn-outline"
onClick={()=>navigate("/login")}
>
Login
</button>

</div>


<img
className="hero-img"
src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
alt="campus"
/>

</section>


<section className="features" id="features">

<h2>
Why Choose CampusCare?
</h2>

<div className="feature-grid">

<div className="card">
<h3>⚡ Instant Reporting</h3>
<p>Students and faculty can raise issues instantly.</p>
</div>

<div className="card">
<h3>📊 Live Tracking</h3>
<p>Track complaint progress in real-time.</p>
</div>

<div className="card">
<h3>🛠 Efficient Management</h3>
<p>Admins resolve issues quickly and efficiently.</p>
</div>

</div>

</section>


<section className="steps" id="steps">

<h2>
How It Works
</h2>

<div className="step-grid">

<div className="step">

<div className="step-number">
1
</div>

<h3>
Report Issue
</h3>

<p>
Submit your complaint through the portal.
</p>

</div>


<div className="step">

<div className="step-number">
2
</div>

<h3>
Admin Reviews
</h3>

<p>
Admin checks and assigns the issue.
</p>

</div>


<div className="step">

<div className="step-number">
3
</div>

<h3>
Issue Resolved
</h3>

<p>
Problem gets fixed and status updated.
</p>

</div>

</div>

</section>


<footer>

<p>
© 2026 CampusCare • Smart Campus Solutions
</p>

</footer>


</div>

);

}

export default Landing;