const roles = [
"AI/ML Enthusiast",
"Full Stack Developer",
"Problem Solver",
"Future Software Engineer",
"Open To Opportunities"
];

let index = 0;
let charIndex = 0;

const typingText =
document.getElementById("typing");

function typeEffect(){

if(charIndex < roles[index].length){

typingText.textContent +=
roles[index].charAt(charIndex);

charIndex++;

setTimeout(typeEffect,100);

}
else{

setTimeout(eraseEffect,1500);

}

}

function eraseEffect(){

if(charIndex > 0){

typingText.textContent =
roles[index].substring(
0,
charIndex - 1
);

charIndex--;

setTimeout(eraseEffect,50);

}
else{

index++;

if(index >= roles.length){
index = 0;
}

setTimeout(typeEffect,300);

}

}

typeEffect();