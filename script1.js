let app = document.querySelector("#app");

app.classList.add("bg-white", "min-h-screen", "text-gray-900");// ---------------------------


// HEADER

let header = document.createElement("div");
header.classList.add("max-w-[1050px]", "mx-auto", "px-6", "py-10");//--------------------------

app.append(header);


let logo = document.createElement("p");
logo.textContent = "darsho · онлайн-школа";
logo.classList.add("text-purple-800", "font-bold", "text-sm", "mb-2");

header.append(logo);


let title = document.createElement("h1");
title.textContent = "Курсы для начинающих";
title.classList.add("text-4xl", "font-bold", "mb-2");

header.append(title);


let count = document.createElement("p");
count.classList.add("text-gray-500", "mb-8");

header.append(count);


// LOCAL ARRAY

let courses = [
    {
        name: "JavaScript с нуля",
        author: "Фаррух Назаров",
        rating: "4.9",
        lessons: "72 уроков",
        price: "450 сомони",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600"
    },
    {
        name: "Вёрстка сайтов: HTML и CSS",
        author: "Мадина Каримова",
        rating: "4.8",
        lessons: "48 уроков",
        price: "350 сомони",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
        name: "Python для школьников",
        author: "Зарина Охунова",
        rating: "4.7",
        lessons: "60 уроков",
        price: "400 сомони",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
    },
    {
        name: "Дизайн в Figma",
        author: "Сабрина Юсупова",
        rating: "4.9",
        lessons: "32 уроков",
        price: "300 сомони",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600"
    },
    {
        name: "Английский для IT",
        author: "Далер Расулов",
        rating: "4.6",
        lessons: "40 уроков",
        price: "250 сомони",
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600"
    },
    {
        name: "Компьютер: первые шаги",
        author: "Нигина Саидова",
        rating: "4.5",
        lessons: "16 уроков",
        price: "150 сомони",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    }
];


// GRID

let grid = document.createElement("div");

grid.classList.add(
    "grid",
    "grid-cols-1",
    "sm:grid-cols-2", // -------------------------------------------------
    "lg:grid-cols-3",
    "gap-6"
);

header.append(grid);


// FUNCTION GET

function get(data) {

    grid.innerHTML = "";

    count.textContent = "Курсов в каталоге: " + data.length;

    data.forEach(course => {

        let card = document.createElement("div");

        card.classList.add(
            "bg-white",
            "border",
            "border-gray-200",
            "rounded-lg",
            "overflow-hidden",
            "shadow-sm",
            "hover:shadow-md",
            "transition"//-------------------------------------------------------
        );


        // IMAGE

        let img = document.createElement("img");

        img.src = course.image;

        img.classList.add(
            "w-full",
            "h-[160px]",
            "object-cover"//-----
        );

        card.append(img);


        // CONTENT

        let content = document.createElement("div");

        content.classList.add("p-4");


        // NAME

        let name = document.createElement("h2");

        name.textContent = course.name;

        name.classList.add(
            "text-lg",
            "font-bold",
            "mb-1"
        );

        content.append(name);


        // AUTHOR

        let author = document.createElement("p");

        author.textContent = course.author;

        author.classList.add(
            "text-gray-500",
            "text-sm",
            "mb-1"
        );

        content.append(author);


        // RATING

        let rating = document.createElement("p");

        rating.innerHTML = `
            <span class="text-yellow-700 font-semibold">${course.rating}</span>
            · ${course.lessons}
        `;

        rating.classList.add(
            "text-gray-500",
            "text-sm",
            "mb-3"
        );

        content.append(rating);


        // PRICE

        let price = document.createElement("h3");

        price.textContent = course.price;

        price.classList.add(
            "text-lg",
            "font-bold"
        );

        content.append(price);


        card.append(content);

        grid.append(card);

    });

}


// FILTER ARRAY

let local = courses.filter(course => course.rating >= 4.5);


// SHOW COURSES

get(local);
