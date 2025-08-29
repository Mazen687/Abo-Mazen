
let cardCount = 0;
let currentRow = null;

function appendCard(item) {
    const container = document.getElementById("menu-container");

    if (cardCount % 3 === 0) {
        currentRow = document.createElement("div");
        currentRow.className = "row mt-3";
        container.appendChild(currentRow);
    }

    const col = document.createElement("div");
    col.className = "col-md-4 col-sm-12 p-3";

    const card = document.createElement("div");
    card.className = "card";
    card.style.width = "18rem";

    const img = document.createElement("img");
    img.src = item.img;
    img.className = "card-img-top";
    img.alt = item.title;

    const cardBody = document.createElement("div");
    cardBody.className = "card-body text-center";

  
    const Title = document.createElement("div");
    Title.className = "d-flex justify-content-center align-items-center gap-2";

    const cardTitle = document.createElement("h5");
    cardTitle.className = "card-title m-0";
    cardTitle.textContent = item.title;

    // Heart icon
    const heart = document.createElement("i");
    heart.style.cursor = "pointer";
    heart.style.fontSize = "20px";

   
    let saved = localStorage.getItem("savedCards");
    let savedCards = saved ? saved.split(",") : [];

    // check if card already in favorites
    let isFav = savedCards.includes(item.title);

    if (isFav) {
        heart.className = "fa-solid fa-heart";
        heart.style.color = "red";
    } else {
        heart.className = "fa-regular fa-heart";
        heart.style.color = "gray";
    }

    // toggle favorite
    heart.addEventListener("click", () => {
        let saved = localStorage.getItem("savedCards");
        let savedCards = saved ? saved.split(",") : [];

        if (!savedCards.includes(item.title)) {
           
            heart.className = "fa-solid fa-heart";
            heart.style.color = "red";
            savedCards.push(item.title);
        } else {
            
            heart.className = "fa-regular fa-heart";
            heart.style.color = "gray";
            savedCards = savedCards.filter(c => c !== item.title);
        }

       
        localStorage.setItem("savedCards", savedCards.join(","));
    });

    Title.appendChild(cardTitle);
    Title.appendChild(heart);

    const cardText = document.createElement("p");
    cardText.className = "card-text";
    cardText.textContent = item.text;

    cardBody.appendChild(Title);
    cardBody.appendChild(cardText);

    card.appendChild(img);
    card.appendChild(cardBody);
    col.appendChild(card);
    currentRow.appendChild(col);
    cardCount++;
}

let items = [
    { title: "Pepperoni",     text: "200$", img: "Pepperoni.png" },
    { title: "Salami",        text: "220$", img: "salami.png" },
    { title: "Prosciutoo",    text: "270$", img: "PROSCIUTTO.png" },
    { title: "Mixed Veggies", text: "250$", img: "MIXED VEGGIES.png" },
    { title: "Truffle Lover", text: "280$", img: "Truffle lover.png" },
    { title: "Chicken Pesto", text: "260$", img: "Chicken Pesto.png" },
    { title: "House Special", text: "320$", img: "House special.png" },
    { title: "Emma's Choice", text: "350$", img: "Emma choice.png" },
    { title: "Wiseguy",       text: "270$", img: "Wiseguy.png" },
    { title: "Chiken Terkiy", text: "190$", img: "chiken terkiy.png" },
    { title: "V Cola", text: "30$", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQru2Yrcaf36aaHFbcoAGHM8DT-wZz9pmLlNg&s" },
    { title: "Cabbage Salad", text: "35$", img: "https://media.gemini.media/img/large/2019/12/3/2019_12_3_14_9_14_556.jpg" },
];

items.forEach(item => appendCard(item));

 document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    window.location.href = "log.html"; // أو اسم صفحة تسجيل الدخول عندك
});
