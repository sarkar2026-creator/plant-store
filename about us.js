function animateValue(id, target){
    let value = 0;
    const element = document.getElementById(id);

    const timer = setInterval(() => {
        value += Math.ceil(target / 40);

        if(value >= target){
            value = target;
            clearInterval(timer);
        }

        element.textContent = value + "+";
    },40);
}

animateValue("plants",150);
animateValue("customers",5000);
animateValue("guides",80);

const button = document.getElementById("storyBtn");
const story = document.getElementById("story");

button.addEventListener("click",()=>{

    if(story.style.display==="block"){
        story.style.display="none";
        button.textContent="Read More";
    }else{
        story.style.display="block";
        button.textContent="Show Less";
    }

});
// 2
function animate(id,target){

let value=0;
const element=document.getElementById(id);

const timer=setInterval(()=>{

value+=Math.ceil(target/40);

if(value>=target){

value=target;
clearInterval(timer);

}

element.textContent=value+"+";

},40);

}

animate("growers",35);
animate("packing",18);
animate("customers",12000);
animate("plants",25000);

const button=document.getElementById("learnBtn");
const info=document.getElementById("extraInfo");

button.onclick=function(){

if(info.style.display==="block"){

info.style.display="none";
button.textContent="Learn More";

}else{

info.style.display="block";
button.textContent="Show Less";

}

}
// 2
// 3
function showBio(id){

const bio=document.getElementById(id);


if(bio.style.display==="block"){

    bio.style.display="none";

}

else{

    bio.style.display="block";

}

}

// 3
// 4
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

// 4