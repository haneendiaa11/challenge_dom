//  Data & Logic
const product = {
  name: "JS Course",
  description: "Learn JavaScript fundamentals",
  price: 499,
  features: ["Basics", "DOM", "Events"]
};

function formatPrice(price) {
  return price + " EGP";
}


const app = document.getElementById("app");

// creating title
const title = document.createElement("h1");
title.textContent = product.name;

const description = document.createElement("p");
description.textContent = product.description;

const priceText = document.createElement("p");
priceText.textContent = formatPrice(product.price);

const ul = document.createElement("ul");
product.features.forEach(feature => {
  const li = document.createElement("li");
  li.textContent = feature;

  
  li.addEventListener("mouseenter", () => {
    li.style.color = "blue";
  });
  li.addEventListener("mouseleave", () => {
    li.style.color = "black";
  });

  ul.appendChild(li);
});

const button = document.createElement("button");
button.textContent = "Enroll Now";


if (product.price > 300) {
  button.style.backgroundColor = "red";
} else {
  button.style.backgroundColor = "green";
}


button.addEventListener("click", () => {
  alert(product.name);
});

//style the click
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.backgroundColor = "#ffffffff";

//styling app font
app.style.textAlign = "center";
app.style.fontFamily = "Arial";
//style title 
title.style.fontSize = "30px";
description.style.fontSize = "18px";
priceText.style.fontSize = "20px";

//styling the bot

button.style.padding = "10px 20px";
button.style.fontSize = "16px";
button.style.color = "white";
button.style.border = "none";
button.style.cursor = "pointer";

button.addEventListener("mouseenter", () => { button.style.opacity = "0.5";
});
button.addEventListener("mouseleave", () => {
  button.style.opacity = "1";
});

// Append to app
app.appendChild(title);
app.appendChild(description);
app.appendChild(priceText);
app.appendChild(ul);
app.appendChild(button);
