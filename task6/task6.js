// task6.js
// Create a 'cards1' div element
let cardsDiv = document.createElement('div');
cardsDiv.setAttribute('class', 'card');

let h2 = document.createElement('h2');
let p = document.createElement('p');
let img = document.createElement('img');

h2.textContent = "Ahmed";
p.textContent = "this is my first card";
img.src = "1000032577.jpg";

cardsDiv.appendChild(h2);
cardsDiv.appendChild(p);
cardsDiv.appendChild(img);


// Create a 'cards2' div element
let cardsDiv2 = document.createElement('div');
cardsDiv2.setAttribute('class', 'card');


let h2_2 = document.createElement('h2');
let p_2 = document.createElement('p');
let img_2 = document.createElement('img');

h2_2.textContent = "Ali";
p_2.textContent = "this is my second card";
img_2.src = "1000027444.jpg";

cardsDiv2.appendChild(h2_2);
cardsDiv2.appendChild(p_2);
cardsDiv2.appendChild(img_2);


// Create a 'cards3' div element
let cardsDiv3 = document.createElement('div');
cardsDiv3.setAttribute('class', 'card');

let h2_3 = document.createElement('h2');
let p_3 = document.createElement('p');
let img_3 = document.createElement('img');

h2_3.textContent = "Mohamed";
p_3.textContent= "this is my third card";
img_3.src = "1000021074.jpg";

cardsDiv3.appendChild(h2_3);
cardsDiv3.appendChild(p_3);
cardsDiv3.appendChild(img_3);


// Append the cards to the container div in the HTML
document.getElementById('cards').appendChild(cardsDiv);
document.getElementById('cards').appendChild(cardsDiv2);
document.getElementById('cards').appendChild(cardsDiv3);


let allCards = document.querySelectorAll(".card");


for (let card of allCards) {
  card.style.backgroundColor = "#f2f2f2";

}
