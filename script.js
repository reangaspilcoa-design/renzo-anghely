AOS.init();

const enterBtn = document.getElementById("enter");
const intro = document.querySelector(".intro");
const main = document.getElementById("main");

enterBtn.onclick = function() {
    intro.classList.add("hidden");
    main.classList.remove("hidden");
    typeWriter();
};

const text = "Han pasado 2 años y 10 meses... y sigo eligiéndote cada día, Anghely.";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typed").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

function checkAnswer() {
    const answer = document.getElementById("answer").value.toLowerCase();
    const result = document.getElementById("quizResult");

    if(answer.includes("abril")) {
        result.innerHTML = "Correcto 💖";
        document.getElementById("gallery").classList.remove("hidden");
        document.getElementById("finalSection").classList.remove("hidden");
    } else {
        result.innerHTML = "Piensa bien, amor 😘";
    }
}

function finalMessage() {
    alert("Entonces sigamos escribiendo esta historia juntos ❤️");
}
