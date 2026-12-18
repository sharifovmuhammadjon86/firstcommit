let input = document.getElementById("fname");
let text = document.querySelector(".gap");

let maxLength = 10;

input.oninput = () =>{
   let bokimonda = maxLength - input.value.length;

   if(bokimonda <=3){
      text.style.color = "red";
   }
   else{
      text.style.color = "black";
   }

   if(bokimonda == 0){
      input.disabled = true;
   }

   if(bokimonda < 0){
      bokimonda = 0;
   }
   text.textContent = `Ostalos: ${bokimonda}`;
}
