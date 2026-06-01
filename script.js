AOS.init();

new Typed("#typing", {
strings: [
"Computer Science Student",
"Web Developer",
"Problem Solver",
"Tech Enthusiast"
],
typeSpeed: 60,
backSpeed: 40,
loop: true
});

const filterButtons =
document.querySelectorAll(".filter");

const projects =
document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

document
.querySelector(".active")
.classList.remove("active");

button.classList.add("active");

const filter =
button.getAttribute("data-filter");

projects.forEach(project => {

if(filter === "all"){
project.style.display = "block";
}
else if(
project.classList.contains(filter)
){
project.style.display = "block";
}
else{
project.style.display = "none";
}

});

});

});