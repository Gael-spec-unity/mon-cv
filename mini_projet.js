let bouton = document.getElementById("btn");

bouton.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
    bouton.classList.toggle("btn-dark");
    bouton.classList.toggle("btn-light");

    if(document.body.classList.contains("dark")){
        bouton.innerHTML= "DARK ►► LIGHT";
    } else {
        bouton.innerHTML= "LIGHT ►► DARK";
    }
})