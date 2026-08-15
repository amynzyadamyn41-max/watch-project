const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".image-content img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".text-content h1", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:500,
});
ScrollReveal().reveal(".text-content p", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:1000,
});
ScrollReveal().reveal(".text-content span", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:1500,
});
ScrollReveal().reveal(".text-content a", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:2000,
});
let featurecard1=document.querySelector(".feature__card1");
let buttoncard1=document.querySelector(".btn1");
featurecard1.addEventListener("mouseover",function()
{
    buttoncard1.style.display="block";
})
featurecard1.addEventListener("mouseout",function()
{
    buttoncard1.style.display="none";
})

let featurecard2=document.querySelector(".feature__card2");
let buttoncard2=document.querySelector(".btn2");
featurecard2.addEventListener("mouseover",function()
{
    buttoncard2.style.display="block";
})
featurecard2.addEventListener("mouseout",function()
{
    buttoncard2.style.display="none";
})

let featurecard3=document.querySelector(".feature__card3");
let buttoncard3=document.querySelector(".btn3");
featurecard3.addEventListener("mouseover",function()
{
    buttoncard3.style.display="block";
})
featurecard3.addEventListener("mouseout",function()
{
    buttoncard3.style.display="none";
})
ScrollReveal().reveal(".bg-shape img", {
  ...scrollRevealOption,
  origin: "left",
  delay:200,
});
ScrollReveal().reveal(".text-store h2", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:500,
});
ScrollReveal().reveal(".text-store h1", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:1000,
});
ScrollReveal().reveal(".text-store p", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:1500,
});
ScrollReveal().reveal(".text-store button", {
  ...scrollRevealOption,
  origin: "bottom",
  delay:2000,
});
ScrollReveal().reveal(".client-image img", {
  ...scrollRevealOption,
  origin: "right",
  delay:200,
});

const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});
let menu=document.querySelector(".menu");
let bars=document.getElementById("bars");
let xmenu=document.getElementById("xmenu");
let hambgrer=document.querySelector(".hambrger");
hambgrer.addEventListener("click",function()
{
    bars.classList.toggle("active");
    xmenu.classList.toggle("active");
    menu.classList.toggle("active")
})

