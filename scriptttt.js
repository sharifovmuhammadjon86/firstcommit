let text = document.querySelector(".text");
let button1 = document.querySelector(".btn1");
let button2 = document.querySelector(".btn2");
let a = 0;
button1.onclick = function() {
    if(a > 0){
        a--;
    }
    text.textContent = `❤️ likes: ${a}`;
}
button2.onclick = function() {
    a++;
    text.textContent = `❤️ likes: ${a}`;
}
