function openMessage(){

let msg=document.getElementById("message")
msg.classList.add("show")

let fill=document.getElementById("loveFill")

let value=0

let interval=setInterval(()=>{

value++

fill.style.width=value+"%"

if(value>=100){
clearInterval(interval)
}

},20)

}

/* typing effect */

function typeWriter(element,text){

element.innerHTML=""

let i=0

function typing(){

if(i<text.length){

element.innerHTML+=text.charAt(i)

i++

setTimeout(typing,25)

}

}

typing()

}

/* story */

function showStory(type){

let title=document.getElementById("storyTitle")
let text=document.getElementById("storyText")
let photo=document.getElementById("photo")

photo.classList.remove("show")

setTimeout(()=>{

if(type==="kenal"){

title.innerText="Pertama Kenal"

typeWriter(text,
"Hari pertama aku kenal Aira, aku tidak menyangka orang yang awalnya hanya kenal biasa bisa menjadi seseorang yang sangat berarti."
)

photo.src="kenal.jpg"

}

if(type==="dekat"){

title.innerText="Mulai Dekat"

typeWriter(text,
"Kita mulai sering ngobrol, bercanda, dan aku merasa nyaman setiap berbicara dengan kamu."
)

photo.src="dekat.jpg"

}

if(type==="hari"){

title.innerText="Hari Ini"

typeWriter(text,
"Sekarang aku hanya ingin kita terus berjalan bersama. Terima kasih sudah hadir di hidupku."
)

photo.src="today.jpg"

}

photo.classList.add("show")

},200)

}