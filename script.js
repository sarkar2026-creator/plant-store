// 1
const plants = [
{
    name:"Snake Plant",
    sunlight:"low",
    care:"easy",
    pet:"no",
    image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600",
    description:"Nearly impossible to kill. Great for beginners and low-light rooms."
},

{
    name:"Spider Plant",
    sunlight:"medium",
    care:"easy",
    pet:"yes",
    image:"https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600",
    description:"Pet-safe, air-purifying and incredibly easy to grow."
},

{
    name:"Areca Palm",
    sunlight:"medium",
    care:"moderate",
    pet:"yes",
    image:"https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=600",
    description:"Elegant tropical palm that is safe for cats and dogs."
},

{
    name:"ZZ Plant",
    sunlight:"low",
    care:"easy",
    pet:"no",
    image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    description:"Thrives with neglect and tolerates very little light."
},

{
    name:"Fiddle Leaf Fig",
    sunlight:"high",
    care:"expert",
    pet:"no",
    image:"https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600",
    description:"Beautiful statement plant for experienced plant lovers."
},

{
    name:"Parlor Palm",
    sunlight:"low",
    care:"moderate",
    pet:"yes",
    image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600",
    description:"Classic indoor palm that's pet-safe and loves indirect light."
},

{
    name:"Aloe Vera",
    sunlight:"high",
    care:"easy",
    pet:"no",
    image:"https://images.unsplash.com/photo-1519336056116-bc0f1771dec8?w=600",
    description:"Loves sunshine and stores water in its thick leaves."
}
];

function getAnswer(name){
    const answer=document.querySelector(`input[name="${name}"]:checked`);
    return answer ? answer.value : null;
}

function findPlant(){

    const sunlight=getAnswer("sunlight");
    const care=getAnswer("care");
    const pet=getAnswer("pet");

    if(!sunlight || !care || !pet){
        alert("Please answer every question.");
        return;
    }

    let bestPlant=null;
    let bestScore=-1;

    plants.forEach(plant=>{

        let score=0;

        if(plant.sunlight===sunlight)
            score++;

        if(plant.care===care)
            score++;

        if(plant.pet===pet)
            score++;

        if(score>bestScore){
            bestScore=score;
            bestPlant=plant;
        }

    });

    const result=document.getElementById("result");

    result.style.display="block";

    result.innerHTML=`
        <h2>Your Perfect Match is...</h2>

        <img src="${bestPlant.image}" alt="${bestPlant.name}">

        <h1>${bestPlant.name}</h1>

        <p>${bestPlant.description}</p>

        <h3>Match Score: ${bestScore}/3 ⭐</h3>
    `;

    result.scrollIntoView({
        behavior:"smooth"
    });

}
// 1