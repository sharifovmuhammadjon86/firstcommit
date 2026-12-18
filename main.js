let data = [
{
id: 1,
name: "Ali",
status: true
},
{
id: 2,
name: "Vali",
status: false
},
{
id: 3,
name: "Hasan",
status: true
}
];

let box = document.querySelector(".box");

let addNewUser = document.querySelector(".addNewUser");
let addDialog = document.querySelector(".addDialog");

let addName = document.querySelector(".addName");
let addStatus = document.querySelector(".addStatus");

let addClose = document.querySelector(".addClose");
let addUser = document.querySelector(".addUser");

function getUsers(data) {

box.innerHTML = "";

data.forEach((e) => {

    let div = document.createElement("div");
    div.classList.add("div");

    let pname = document.createElement("p");
    pname.innerHTML = e.name;

    let pstatus = document.createElement("p");
    pstatus.innerHTML = e.status ? "Active" : "Inactive";

    e.status
        ? (pstatus.style.color = "green")
        : (pstatus.style.color = "red");

    let btnDelete = document.createElement("button");

    btnDelete.innerHTML = "Delete";

    btnDelete.onclick = () => {
        delUser(e.id);
    };

    div.append(pname, pstatus, btnDelete);

    box.append(div);

});
}

getUsers(data);

function delUser(id) {

data = data.filter((e) => e.id !== id);

getUsers(data);
}

addNewUser.onclick = () => {

addDialog.showModal();
};

addClose.onclick = () => {

addDialog.close();
};

addUser.onclick = () => {

let newUser = {
    id: Date.now(),
    name: addName.value,
    status: addStatus.value === "true"
};

if (addName.value.trim() === "") {
    return;
}

data.push(newUser);

getUsers(data);

addName.value = "";

addDialog.close();
};
addUser.onclick = () => {
    let newUser = {
        id: Date.now(),
        name: addName.value,
        status: addStatus.value === "true"
    };
    data.push(newUser);
    console.log(data);
    addName.value = "";
    addDialog.close();
    getUsers(data);
};