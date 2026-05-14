const form = document.getElementById("form");
const result = document.getElementById("result");

form.addEventListener("submit", function(event){

    event.preventDefault();

    result.textContent = "Спасибо! Ваша заявка отправлена.";

    form.reset();

});