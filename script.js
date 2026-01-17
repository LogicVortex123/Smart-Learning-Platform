const API_URL = "http://localhost:5000/api/students";

// Save student progress
function saveData() {
    const name = document.getElementById("name").value;
    const subject = document.getElementById("subject").value;
    const score = document.getElementById("score").value;

    if (!name || !subject || !score) {
        alert("Please fill all fields");
        return;
    }

    fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            subject,
            score
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Progress saved successfully");
        document.getElementById("name").value = "";
        document.getElementById("subject").value = "";
        document.getElementById("score").value = "";
    })
    .catch(() => alert("Error saving data"));
}

// Load dashboard data
function loadData() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("data");
            container.innerHTML = "";

            let labels = [];
            let scores = [];

            data.forEach(student => {
                labels.push(student.subject);
                scores.push(student.score);

                const status =
                    student.score < 40
                        ? `<span class="weak">Weak Topic ⚠️</span>`
                        : `<span class="good">Good Progress ✅</span>`;

                container.innerHTML += `
                    <div class="card">
                        <h3>${student.name}</h3>
                        <p>Subject: ${student.subject}</p>
                        <p>Score: ${student.score}</p>
                        <p>${status}</p>
                    </div>
                `;
            });

            drawChart(labels, scores);
        });
}



function drawChart(labels, scores) {
    const ctx = document.getElementById("progressChart").getContext("2d");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Student Scores",
                data: scores,
                backgroundColor: "#667eea"
            }]
        }
    });
}
