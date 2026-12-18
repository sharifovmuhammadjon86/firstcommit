let app = document.querySelector("#app");

app.innerHTML = `
<div class="bg-[#f2f2f5] min-h-screen">

    <header class="bg-white p-4 flex items-center justify-between gap-5">

        <h1 class="text-3xl font-bold text-yellow-400">☺</h1>

        <input id="search" placeholder="Search for restaurants and dishes"
        class="border p-3 rounded-lg w-72 outline-none">

        <button class="bg-yellow-400 px-8 py-3 rounded-lg">Search</button>

        <button class="border p-3 rounded-lg">📍 Выберите адрес</button>

        <h1 class="text-2xl font-bold">☎ 9900</h1>

        <h1>🌐 English</h1>

        <h1 class="text-2xl">🛒</h1>

        <h1 class="text-2xl">♡</h1>

    </header>

    <div class="flex gap-6 p-4">

        <div class="w-48 shrink-0">
            <h1 class="text-2xl mb-4">Menu</h1>
            <div id="menu"></div>
        </div>

        <div class="flex-1">

            <h1 class="text-2xl mb-8">Dishes</h1>

            <div id="cards" class="grid grid-cols-3 gap-3"></div>

        </div>

        <div class="bg-white rounded-3xl w-72 p-5 min-h-[700px] shrink-0">

            <h1 class="text-2xl">Cart</h1>

            <div id="cart"></div>

        </div>

    </div>

</div>
`;


let menu = [
    "Dishes",
    "Doners",
    "Kebabs",
    "Pizza",
    "Burgers",
    "Soup",
    "Salads",
    "Drinks"
];


let foods = [

    {
        name: "Doner",
        category: "Doners",
        price: 35,
        img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
    },

    {
        name: "Kebab",
        category: "Kebabs",
        price: 57,
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
    },

    {
        name: "Pizza",
        category: "Pizza",
        price: 63,
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },

    {
        name: "Burger",
        category: "Burgers",
        price: 50,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },

    {
        name: "Soup",
        category: "Soup",
        price: 45,
        img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    },

    {
        name: "Salad",
        category: "Salads",
        price: 40,
        img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500"
    },

    {
        name: "Pizza",
        category: "Pizza",
        price: 80,
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
    },

    {
        name: "Kebab",
        category: "Kebabs",
        price: 75,
        img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500"
    },

    {
        name: "Doner",
        category: "Doners",
        price: 55,
        img: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=500"
    }

];


// MENU

function get(data) {

    let box = document.querySelector("#menu");

    data.forEach(item => {

        let btn = document.createElement("button");

        btn.textContent = item;

        btn.classList.add(
            "block",
            "w-full",
            "text-left",
            "p-3",
            "rounded-xl",
            "hover:bg-white"
        );

        btn.onclick = function() {

            selected = item;

            showFoods();

        };

        box.append(btn);

    });

}

get(menu);


// FILTER

let selected = "Dishes";

let search = document.querySelector("#search");

function showFoods() {

    let result = foods.filter(food => {

        let category = selected === "Dishes" || food.category === selected;

        let name = food.name.toLowerCase().includes(search.value.toLowerCase());

        return category && name;

    });

    let cards = document.querySelector("#cards");

    cards.innerHTML = "";

    result.forEach(food => {

        let card = document.createElement("div");

        card.classList.add(
            "bg-white",
            "rounded-2xl",
            "p-2",
            "overflow-hidden"
        );

        let img = document.createElement("img");

        img.src = food.img;

        img.classList.add(
            "w-full",
            "h-48",
            "object-cover",
            "rounded-xl"
        );

        let price = document.createElement("h2");

        price.textContent = food.price.toFixed(2) + " som";

        price.classList.add(
            "text-xl",
            "font-semibold",
            "mt-12",
            "mb-3"
        );

        let btn = document.createElement("button");

        btn.textContent = "Add";

        btn.classList.add(
            "w-full",
            "bg-[#f5f5f6]",
            "border",
            "rounded-xl",
            "p-3",
            "hover:bg-yellow-400"
        );

        btn.onclick = function() {

            cart.push(food);

            showCart();

        };

        card.append(img, price, btn);

        cards.append(card);

    });

}

search.oninput = function() {

    showFoods();

};

showFoods();


// CART

let cart = [];

function showCart() {

    let box = document.querySelector("#cart");

    box.innerHTML = "";

    if (cart.length === 0) {

        box.innerHTML = `
            <div class="text-center mt-64">

                <h1 class="text-5xl">☹</h1>

                <h2 class="text-xl font-bold mt-5">
                    Nothing found
                </h2>

                <p class="text-gray-500 mt-3">
                    Add items to cart
                </p>

            </div>
        `;

    }

    cart.forEach((food, index) => {

        let item = document.createElement("div");

        item.classList.add(
            "flex",
            "justify-between",
            "items-center",
            "border-b",
            "py-4"
        );

        item.innerHTML = `
            <div>
                <h2 class="font-semibold">${food.name}</h2>
                <p>${food.price}.00 som</p>
            </div>

            <button class="text-red-500">✕</button>
        `;

        item.querySelector("button").onclick = function() {

            cart.splice(index, 1);

            showCart();

        };

        box.append(item);

    });


    if (cart.length > 0) {

        let total = cart.reduce((sum, food) => sum + food.price, 0);

        box.innerHTML += `
            <div class="mt-6">

                <h2 class="text-xl font-bold">
                    Total: ${total}.00 som
                </h2>

                <button class="bg-yellow-400 w-full p-3 rounded-xl mt-4">
                    Order
                </button>

            </div>
        `;

    }

}

showCart();