// Floating Hearts

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*25)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,400);

// Confetti

const canvas=document.getElementById("confetti");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

let particles=[];

function confetti(){

for(let i=0;i<180;i++){

particles.push({

x:Math.random()*canvas.width,
y:-20,
r:Math.random()*6+3,
dx:(Math.random()-0.5)*4,
dy:Math.random()*5+2

});

}

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{

ctx.beginPath();

ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;

ctx.fill();

p.x+=p.dx;

p.y+=p.dy;

if(p.y>canvas.height){

particles.splice(index,1);

}

});

requestAnimationFrame(draw);

}

draw();

function forgive(){

confetti();

alert("Thank you ❤️\nYou mean the world to me!");

}

window.onresize=function(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

};