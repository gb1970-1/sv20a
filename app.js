
function show(id){
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'))
document.getElementById(id).classList.add('active')
}

const messages=[
"someone guessed your vibe",
"someone tried to guess your vibe",
"someone thinks they know your vibe"
]

document.getElementById("mysteryText").innerText=messages[Math.floor(Math.random()*messages.length)]

document.getElementById("tapReveal").onclick=()=>show("screen-hold")
document.getElementById("sendBack").onclick=()=>show("screen-guess")
document.getElementById("openDaily").onclick=()=>show("screen-daily")

document.querySelectorAll(".back").forEach(b=>{
b.onclick=()=>show(b.dataset.back)
})

let holdBtn=document.getElementById("holdButton")
let holdFill=document.getElementById("holdFill")
let timer
let progress=0

function startHold(){
progress=0
timer=setInterval(()=>{
progress+=5
holdFill.style.height=progress+"%"
if(progress>=100){
clearInterval(timer)
show("screen-result")
}
},40)
}

function stopHold(){
clearInterval(timer)
holdFill.style.height="0%"
}

holdBtn.addEventListener("pointerdown",startHold)
holdBtn.addEventListener("pointerup",stopHold)
holdBtn.addEventListener("pointerleave",stopHold)
