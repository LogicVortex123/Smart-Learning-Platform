const quiz = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Tool"],
        answer: 0
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "Java"],
        answer: 1
    },
    {
        question: "Which runs the backend?",
        options: ["Node.js", "CSS", "Browser"],
        answer: 0
    },
    {
        question: "Which of these is a JavaScript framework?",
        options: ["React", "Django", "Flask"],
        answer: 0
    },
    {
        question: "Which database is used in this project?",
        options: ["MySQL", "MongoDB", "PostgreSQL"],
        answer: 1
    },
    {
        question: "Which command initializes a Node.js project?",
        options: ["node start", "npm init", "npm install"],
        answer: 1
    },
    {
        question: "Which file contains project dependencies?",
        options: ["index.html", "package.json", "server.js"],
        answer: 1
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style System",
            "Creative Styling Sheet"
        ],
        answer: 0
    },
    {
        question: "Which HTTP method is used to fetch data?",
        options: ["POST", "GET", "DELETE"],
        answer: 1
    },
    {
        question: "Which tool is used to run JavaScript outside the browser?",
        options: ["Chrome", "Node.js", "VS Code"],
        answer: 1
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = quiz[current].question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    quiz[current].options.forEach((opt, index) => {
        optionsDiv.innerHTML += `
            <p>
                <input type="radio" name="option" value="${index}">
                ${opt}
            </p>
        `;
    });
}

function nextQuestion() {
    const selected = document.querySelector('input[name="option"]:checked');

    if (!selected) {
        alert("Select an option");
        return;
    }

    if (parseInt(selected.value) === quiz[current].answer) {
        score++;
    }

    current++;

    if (current < quiz.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerText = "Quiz Completed 🎉";
        document.getElementById("options").innerHTML = "";
        document.getElementById("result").innerText =
            `Your Score: ${score}/${quiz.length}`;
    }
}

loadQuestion();
