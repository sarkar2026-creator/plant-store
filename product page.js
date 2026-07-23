const plants = {

snake:{
name:"Snake Plant",
image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900",
size:"2–4 ft (60–120 cm)",
light:"Low to bright indirect light",
water:"Every 2–4 weeks; allow soil to dry completely",
toxicity:"Toxic to cats and dogs",
safe:false,
repot:"Repot every 2–3 years or when root-bound."
},

monstera:{
name:"Monstera Deliciosa",
image:"https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=900",
size:"6–10 ft indoors",
light:"Bright indirect light",
water:"Water when the top 2–3 cm (1 inch) of soil is dry",
toxicity:"Toxic to pets",
safe:false,
repot:"Repot every 1–2 years during spring."
},

spider:{
name:"Spider Plant",
image:"https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=900",
size:"12–24 inches",
light:"Bright indirect light",
water:"Once per week",
toxicity:"Pet-safe",
safe:true,
repot:"Repot every 1–2 years when roots outgrow the pot."
},

peace:{
name:"Peace Lily",
image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900",
size:"2–4 ft",
light:"Medium to low indirect light",
water:"Keep soil slightly moist",
toxicity:"Toxic to cats and dogs",
safe:false,
repot:"Repot every 1–2 years."
},

aloe:{
name:"Aloe Vera",
image:"https://images.unsplash.com/photo-1519336056116-bc0f1771dec8?w=900",
size:"1–2 ft",
light:"Bright direct sunlight",
water:"Every 2–3 weeks",
toxicity:"Mildly toxic to pets",
safe:false,
repot:"Repot every 2 years using well-draining cactus soil."
}

};

const select = document.getElementById("plantSelect");
const card = document.getElementById("plantCard");

select.addEventListener("change", function(){

const plant = plants[this.value];

if(!plant){

card.style.display="none";
return;

}

document.getElementById("plantImage").src = plant.image;
document.getElementById("plantImage").alt = plant.name;
document.getElementById("plantName").textContent = plant.name;
document.getElementById("size").textContent = plant.size;
document.getElementById("light").textContent = plant.light;
document.getElementById("water").textContent = plant.water;

const toxicity = document.getElementById("toxicity");
toxicity.textContent = plant.toxicity;
toxicity.className = plant.safe ? "safe" : "toxic";

document.getElementById("repot").textContent = plant.repot;

card.style.display = "block";

});
// 3
const form = document.getElementById("tipForm");
const posts = document.getElementById("posts");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const plant = document.getElementById("plant").value;
    const tip = document.getElementById("tip").value;
    const photo = document.getElementById("photo").files[0];

    const reader = new FileReader();

    reader.onload = function(){

        addPost(reader.result);

    };

    if(photo){

        reader.readAsDataURL(photo);

    }else{

        addPost("https://picsum.photos/600/400?random=" + Math.floor(Math.random()*1000));

    }

    function addPost(image){

        const card = document.createElement("div");

        card.className = "post";

        card.innerHTML = `

            <img src="${image}" alt="${plant}">

            <div class="content">

                <h3>${name}</h3>

                <h4>🌿 ${plant}</h4>

                <p>${tip}</p>

                <div class="date">
                    Shared on ${new Date().toLocaleDateString()}
                </div>

                <button class="delete">
                    Delete
                </button>

            </div>

        `;

        card.querySelector(".delete").onclick = function(){

            card.remove();

        };

        posts.prepend(card);

        form.reset();

    }

});
// 3
// 4
const basePrice = 35;
const potPrice = 15;
const standPrice = 25;

let cart = 0;

const price = document.getElementById("price");

function updatePrice(){

let total = basePrice;

if(document.getElementById("pot").checked)
total += potPrice;

if(document.getElementById("stand").checked)
total += standPrice;

price.textContent = "$" + total.toFixed(2);

}

document.getElementById("pot").addEventListener("change",updatePrice);
document.getElementById("stand").addEventListener("change",updatePrice);

document.getElementById("addCart").addEventListener("click",()=>{

let total = basePrice;

let addons = [];

if(document.getElementById("pot").checked){

total += potPrice;
addons.push("Ceramic Pot");

}

if(document.getElementById("stand").checked){

total += standPrice;
addons.push("Wooden Stand");

}

cart++;

document.getElementById("cartCount").textContent = cart;

const item = document.createElement("div");

item.className = "item";

item.innerHTML = `
<strong>🌿 Monstera Deliciosa</strong><br>
Add-ons: ${addons.length ? addons.join(", ") : "None"}<br>
Total: <strong>$${total.toFixed(2)}</strong>
`;

document.getElementById("cartItems").appendChild(item);

document.getElementById("pot").checked = false;
document.getElementById("stand").checked = false;

updatePrice();

alert("Added to cart!");

});

updatePrice();
// 4