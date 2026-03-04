
window.addEventListener("load", function(){
const loader = document.getElementById("preloader");

setTimeout(function(){
loader.classList.add("hide");
}, 1000); 
});


const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.getElementById("navLinks");

if(menuToggle){
menuToggle.addEventListener("click", () => {
navLinks.classList.toggle("active");
menuToggle.classList.toggle("active");
});
}

document.querySelectorAll(".nav-links a").forEach(link=>{
link.addEventListener("click",()=>{
navLinks.classList.remove("active");
menuToggle.classList.remove("active");
});
});


const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const indicatorsContainer = document.querySelector(".indicators");

if(slides.length > 0){

let index = 0;

slides.forEach((_,i)=>{
const dot=document.createElement("span");
if(i===0)dot.classList.add("active");
dot.addEventListener("click",()=>{index=i;showSlide(index);});
indicatorsContainer.appendChild(dot);
});

const dots=document.querySelectorAll(".indicators span");

function showSlide(i){
slides.forEach(s=>s.classList.remove("active"));
dots.forEach(d=>d.classList.remove("active"));
slides[i].classList.add("active");
dots[i].classList.add("active");
}

function nextSlide(){index=(index+1)%slides.length;showSlide(index);}
function prevSlide(){index=(index-1+slides.length)%slides.length;showSlide(index);}

let auto=setInterval(nextSlide,4000);

if(next){next.onclick=()=>{nextSlide();reset();}}
if(prev){prev.onclick=()=>{prevSlide();reset();}}

function reset(){
clearInterval(auto);
auto=setInterval(nextSlide,4000);
}
}

const form = document.querySelector(".contact-form");
if(form){
form.addEventListener("submit", function(){
const btn = document.getElementById("submitBtn");
btn.classList.add("loading");
});
}

const scrollBtn=document.getElementById("scrollTopBtn");
if(scrollBtn){
window.addEventListener("scroll",()=>{
scrollBtn.style.display=window.scrollY>300?"block":"none";
});
scrollBtn.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
}