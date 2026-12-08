function manupulation(){
    let greetName=document.getElementById("greet");
    let input=document.querySelector(".search-container input")
    greetName.textContent=input.value;
}
let greetButton=document.getElementById("greetButton")
greetButton.addEventListener("click",manupulation);


let redBox=document.querySelector(".red");
redBox.addEventListener("click",()=>{redBox.style.backgroundColor="red"})

let blueBox=document.querySelector(".blue");
blueBox.addEventListener("click",function(){
    blueBox.style.backgroundColor="blue"
})

let greenBox=document.querySelector(".green");
greenBox.addEventListener("click",function green(){
    greenBox.style.backgroundColor="green"
})
let yelloBox=document.querySelector(".yellow")
yelloBox.addEventListener("click",yellow);

function yellow(){
    yelloBox.style.backgroundColor="yellow";
}