// 1
const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userMessage");
const typing = document.getElementById("typing");


function addMessage(text,type){

    const message=document.createElement("div");

    message.className="message "+type;

    message.textContent=text;

    chatBox.appendChild(message);

    chatBox.scrollTop=chatBox.scrollHeight;

}



function sendMessage(){

    const text=input.value.trim();

    if(text==="") return;


    addMessage(text,"user");

    input.value="";


    typing.style.display="block";


    setTimeout(()=>{

        typing.style.display="none";

        specialistReply(text.toLowerCase());


    },1200);


}



function specialistReply(message){


let reply="";


if(message.includes("water")){

reply=
"💧 Most houseplants prefer watering when the top soil layer feels dry. Avoid letting roots sit in standing water.";

}


else if(message.includes("light") || message.includes("sun")){

reply=
"☀️ Many indoor plants love bright indirect light. Avoid harsh afternoon sun unless it is a sun-loving plant like aloe.";

}


else if(message.includes("yellow")){

reply=
"🍃 Yellow leaves can come from overwatering, poor drainage, or low light. Check the soil before watering again.";

}


else if(message.includes("monstera")){

reply=
"🌿 Monsteras enjoy bright indirect light, weekly watering checks, and occasional leaf cleaning to stay healthy.";

}


else if(message.includes("pest") || message.includes("bug")){

reply=
"🐛 Try wiping leaves with a damp cloth and inspect underneath leaves regularly for pests.";

}


else if(message.includes("repot")){

reply=
"🪴 Repot when roots circle the pot, drainage slows, or growth becomes limited. Spring is usually a great time.";

}


else{

reply=
"🌱 Tell me your plant name, sunlight conditions, and watering routine so I can suggest better care steps.";

}


addMessage(reply,"specialist");


}


input.addEventListener("keypress",function(e){

if(e.key==="Enter"){

sendMessage();

}

});
// 1
// 2
const form = document.getElementById("contactForm");

const success = document.getElementById("success");


form.addEventListener("submit", function(event){

event.preventDefault();


const name =
document.getElementById("name").value;


const email =
document.getElementById("email").value;


const message =
document.getElementById("message").value;



if(name && email && message){

success.style.display="block";


form.reset();


setTimeout(()=>{

success.style.display="none";

},5000);


}

});

// 2
// 3
function likePost(button){

let count =
button.querySelector("span");


count.textContent =
Number(count.textContent)+1;


button.style.background="#40916c";

}



function subscribe(){

const email =
document.getElementById("email").value;


const message =
document.getElementById("message");


if(email.includes("@")){


message.textContent =
"🌿 Thanks for joining our plant community!";


document.getElementById("email").value="";


}

else{


message.textContent =
"Please enter a valid email address.";

}

}
// 3
// footer
function updateDateTime(){

    const now = new Date();


    const date = now.toLocaleDateString(
        "en-US",
        {
            weekday:"long",
            year:"numeric",
            month:"long",
            day:"numeric"
        }
    );


    const time = now.toLocaleTimeString(
        "en-US"
    );


    document.getElementById("date").textContent = date;

    document.getElementById("time").textContent = time;

}


updateDateTime();


setInterval(updateDateTime,1000);


// footer