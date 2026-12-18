let app = document.querySelector("#app");

// NAVBAR

let nav = document.createElement("nav");
nav.classList.add("bg-white", "px-12", "py-4", "flex", "justify-between", "items-center", "border-b");

let logo = document.createElement("h1");
logo.textContent = "dust";
logo.classList.add("text-2xl", "font-bold", "text-orange-600");

nav.append(logo);

let links = document.createElement("div");
links.classList.add("hidden", "md:flex", "gap-8", "text-gray-600", "font-semibold");//----------------

["Питомцы", "Как забрать", "Помочь приюту", "Контакты"].forEach(item => {
    let a = document.createElement("a");
    a.textContent = item;
    links.append(a);
});

nav.append(links);

let donate = document.createElement("button");
donate.textContent = "Пожертвовать";
donate.classList.add("bg-orange-600", "text-white", "px-5", "py-2", "rounded-full");

nav.append(donate);
app.append(nav);


// MAIN

let main = document.createElement("main");
main.classList.add("max-w-[1200px]", "mx-auto", "px-6", "py-10");

app.append(main);


let title = document.createElement("h1");
title.textContent = "Они ищут дом";
title.classList.add("text-4xl", "font-bold", "mb-2");

main.append(title);


let subtitle = document.createElement("p");
subtitle.textContent = "Все питомцы осмотрены ветеринаром. Забрать можно бесплатно после знакомства.";
subtitle.classList.add("text-gray-500", "mb-7");

main.append(subtitle);


// LOCAL ARRAY

let animals = [
    {
        name: "Мурка",
        gender: "девочка",
        age: "2 года",
        type: "cat",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500"
    },
    {
        name: "Барс",
        gender: "мальчик",
        age: "4 года",
        type: "dog",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500"
    },
    {
        name: "Рыжик",
        gender: "мальчик",
        age: "5 лет",
        type: "cat",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500"
    },
    {
        name: "Тузик",
        gender: "мальчик",
        age: "3 года",
        type: "dog",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500"
    },
    {
        name: "Луна",
        gender: "девочка",
        age: "1 год",
        type: "dog",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500"
    },
    {
        name: "Симба",
        gender: "мальчик",
        age: "6 лет",
        type: "cat",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=500"
    },
    {
        name: "Белка",
        gender: "девочка",
        age: "2 года",
        type: "dog",
        image: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=500"
    },
    {
        name: "Пушок",
        gender: "мальчик",
        age: "1 год",
        type: "cat",
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=500"
    }
];


// FILTER BUTTONS

let filter = document.createElement("div");
filter.classList.add("flex", "items-center", "justify-between", "flex-wrap", "gap-4", "mb-6");

let btns = document.createElement("div");
btns.classList.add("flex", "gap-3");

filter.append(btns);

let found = document.createElement("p");
found.classList.add("text-gray-500");

filter.append(found);

main.append(filter);


// GRID

let grid = document.createElement("div");

grid.classList.add(
    "grid",
    "grid-cols-1",
    "sm:grid-cols-2",
    "lg:grid-cols-4",
    "gap-6"
);

main.append(grid);


// FUNCTION GET

function get(data) {

    grid.innerHTML = "";

    found.textContent = "Найдено питомцев: " + data.length;

    data.forEach(animal => {

        let card = document.createElement("div");

        card.classList.add(
            "bg-white",
            "rounded-2xl",
            "overflow-hidden",
            "shadow-sm",
            "hover:shadow-lg",
            "transition"
        );


        let img = document.createElement("img");

        img.src = animal.image;

        img.classList.add(
            "w-full",
            "h-[260px]",
            "object-cover"
        );

        card.append(img);


        let content = document.createElement("div");

        content.classList.add("p-4");


        let name = document.createElement("h2");

        name.textContent = animal.name;

        name.classList.add("text-xl", "font-bold");

        content.append(name);


        let info = document.createElement("p");

        info.textContent = animal.gender + ", " + animal.age;

        info.classList.add("text-gray-500", "text-sm", "mb-4");

        content.append(info);


        let button = document.createElement("button");

        button.textContent = "Познакомиться";

        button.classList.add(
            "w-full",
            "bg-orange-600",
            "text-white",
            "font-bold",
            "py-2.5",
            "rounded-full",
            "hover:bg-orange-700"
        );

        button.addEventListener("click", () => {
            alert("Вы выбрали: " + animal.name);
        });

        content.append(button);

        card.append(content);

        grid.append(card);

    });

}


// FILTER

let types = [
    {name: "Все", type: "all"},
    {name: "Кошки", type: "cat"},
    {name: "Собаки", type: "dog"}
];

types.forEach(item => {

    let button = document.createElement("button");

    button.textContent = item.name;

    button.classList.add(
        "px-6",
        "py-2.5",
        "rounded-full",
        "font-semibold",
        "border",
        "border-gray-200",
        "bg-white"
    );

    btns.append(button);

    button.addEventListener("click", () => {

        let data = animals.filter(animal => {
            return item.type === "all" || animal.type === item.type;
        });

        get(data);

        btns.querySelectorAll("button").forEach(btn => {
            btn.classList.remove("bg-[#292724]", "text-white");
        });

        button.classList.add("bg-[#292724]", "text-white");

    });

});


// FIRST RENDER

btns.children[0].classList.add("bg-[#292724]", "text-white");

get(animals);