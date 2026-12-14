
let cards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes web pages interactive."
    }
];

let currentIndex = 0;

function displayCard() {
    document.getElementById("question").innerText =
        cards[currentIndex].question;

    document.getElementById("answer").style.display = "none";

    document.getElementById("counter").innerText =
        (currentIndex + 1) + " / " + cards.length;
}

function showAnswer() {
    document.getElementById("answer").innerText =
        cards[currentIndex].answer;

    document.getElementById("answer").style.display = "block";
}

function nextCard() {
    if (currentIndex < cards.length - 1) {
        currentIndex++;
        displayCard();
    }
}

function previousCard() {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
}

function addCard() {
    let q = document.getElementById("newQuestion").value;
    let a = document.getElementById("newAnswer").value;

    if (q.trim() === "" || a.trim() === "") {
        alert("Please enter question and answer");
        return;
    }

    cards.push({ question: q, answer: a });

    currentIndex = cards.length - 1;
    clearInputs();
    displayCard();
}

function editCard() {
    let q = document.getElementById("newQuestion").value;
    let a = document.getElementById("newAnswer").value;

    if (q.trim() === "" || a.trim() === "") {
        alert("Enter new question and answer");
        return;
    }

    cards[currentIndex] = {
        question: q,
        answer: a
    };

    clearInputs();
    displayCard();
}

function deleteCard() {
    if (cards.length === 0) return;

    cards.splice(currentIndex, 1);

    if (cards.length === 0) {
        currentIndex = 0;
        document.getElementById("question").innerText =
            "No flashcards available";
        document.getElementById("answer").style.display = "none";
        document.getElementById("counter").innerText = "0 / 0";
        return;
    }

    if (currentIndex >= cards.length) {
        currentIndex = cards.length - 1;
    }

    displayCard();
}

function clearInputs() {
    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";
}

displayCard();
