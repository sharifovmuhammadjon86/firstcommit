// ARRAY
let members = [

    {
        id: 1,
        name: "Мадина Каримова",
        email: "madina@pamir.tj",
        role: "Администратор"
    },

    {
        id: 2,
        name: "Фаррух Назаров",
        email: "farrukh@pamir.tj",
        role: "Участник"
    },

    {
        id: 3,
        name: "Зарина Охунова",
        email: "zarina@pamir.tj",
        role: "Участник"
    }

];


// SELECTORS
let memberList = document.querySelector("#memberList");

let total = document.querySelector("#total");

let admins = document.querySelector("#admins");

let modal = document.querySelector("#modal");

let nameInput = document.querySelector("#name");

let emailInput = document.querySelector("#email");

let roleInput = document.querySelector("#role");

let search = document.querySelector("#search");

let roleFilter = document.querySelector("#roleFilter");

let error = document.querySelector("#error");

let empty = document.querySelector("#empty");


// NAVIGATION
let navigation = document.querySelector("#navigation");

let pages = ["Обзор", "Проекты", "Участники", "Настройки"];

pages.forEach(page => {

    let button = document.createElement("button");

    button.textContent = page;

    button.classList.add(
        "text-left",
        "p-3",
        "rounded-lg",
        "text-gray-600",
        "hover:bg-gray-100",
        "transition"
    );

    if (page === "Участники") {

        button.classList.add(
            "bg-indigo-50",
            "text-indigo-700",
            "font-semibold"
        );

    }

    button.onclick = function() {

        document.querySelector("#pageTitle").textContent = page;

        navigation.innerHTML = "";

        pages.forEach(item => {

            let btn = document.createElement("button");

            btn.textContent = item;

            btn.classList.add(
                "text-left",
                "p-3",
                "rounded-lg",
                "text-gray-600",
                "hover:bg-gray-100"
            );

            if (item === page) {

                btn.classList.add(
                    "bg-indigo-50",
                    "text-indigo-700",
                    "font-semibold"
                );

            }

            btn.onclick = function() {

                document.querySelector("#pageTitle").textContent = item;

                navigation.querySelectorAll("button").forEach(b => {

                    b.classList.remove(
                        "bg-indigo-50",
                        "text-indigo-700",
                        "font-semibold"
                    );

                });

                btn.classList.add(
                    "bg-indigo-50",
                    "text-indigo-700",
                    "font-semibold"
                );

            };

            navigation.append(btn);

        });

    };

    navigation.append(button);

});


// SHOW MEMBERS
function get(data) {

    memberList.innerHTML = "";

    total.textContent = members.length;

    admins.textContent = members.filter(member => {

        return member.role === "Администратор";

    }).length;


    if (data.length === 0) {

        empty.classList.remove("hidden");

    } else {

        empty.classList.add("hidden");

    }


    data.forEach(member => {

        let row = document.createElement("tr");

        row.classList.add(
            "border-t",
            "hover:bg-gray-50",
            "transition"
        );


        // NAME
        let name = document.createElement("td");

        name.textContent = member.name;

        name.classList.add(
            "p-5",
            "font-medium",
            "text-gray-800",
            "whitespace-nowrap"
        );


        // ROLE
        let role = document.createElement("td");

        role.textContent = member.role;

        role.classList.add(
            "p-5",
            "text-gray-600",
            "text-sm",
            "whitespace-nowrap"
        );


        // EMAIL
        let email = document.createElement("td");

        email.textContent = member.email;

        email.classList.add(
            "p-5",
            "text-gray-500",
            "text-sm"
        );


        // DELETE
        let action = document.createElement("td");

        action.classList.add("p-5");


        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Удалить";

        deleteBtn.classList.add(
            "text-red-500",
            "hover:text-red-700",
            "text-sm"
        );


        deleteBtn.onclick = function() {

            members = members.filter(item => {

                return item.id !== member.id;

            });

            showMembers();

        };


        action.append(deleteBtn);


        // APPEND
        row.append(name);

        row.append(role);

        row.append(email);

        row.append(action);

        memberList.append(row);

    });

}


// SEARCH AND FILTER
function showMembers() {

    let result = members.filter(member => {

        let name = member.name.toLowerCase().includes(
            search.value.toLowerCase()
        );

        let email = member.email.toLowerCase().includes(
            search.value.toLowerCase()
        );

        let role = roleFilter.value === "Все" ||
            member.role === roleFilter.value;

        return (name || email) && role;

    });

    get(result);

}


// SEARCH
search.oninput = function() {

    showMembers();

};


// ROLE FILTER
roleFilter.onchange = function() {

    showMembers();

};


// OPEN MODAL
document.querySelector("#openModal").onclick = function() {

    modal.style.display = "flex";

    error.textContent = "";

};


// CLOSE MODAL
document.querySelector("#cancel").onclick = function() {

    modal.style.display = "none";

};


// CLOSE WHEN CLICK OUTSIDE
modal.onclick = function(event) {

    if (event.target === modal) {

        modal.style.display = "none";

    }

};


// INVITE
document.querySelector("#invite").onclick = function() {

    let name = nameInput.value.trim();

    let email = emailInput.value.trim();

    let role = roleInput.value;


    // CHECK
    if (name === "" || email === "") {

        error.textContent = "Заполните все поля!";

        return;

    }


    // EMAIL CHECK
    if (!email.includes("@") || !email.includes(".")) {

        error.textContent = "Введите правильный Email!";

        return;

    }


    // DUPLICATE CHECK
    let exists = members.filter(member => {

        return member.email.toLowerCase() === email.toLowerCase();

    });


    if (exists.length > 0) {

        error.textContent = "Этот Email уже существует!";

        return;

    }


    // ADD MEMBER
    members.push({

        id: Date.now(),

        name: name,

        email: email,

        role: role

    });


    // CLEAR INPUTS
    nameInput.value = "";

    emailInput.value = "";

    roleInput.value = "Участник";


    // CLOSE
    modal.style.display = "none";

    error.textContent = "";


    // UPDATE
    search.value = "";

    roleFilter.value = "Все";

    showMembers();

};


// START
showMembers();