function navigate(pageId) {
    document.querySelectorAll(".page").forEach(page =>
        page.classList.remove("active")
    );
    document.getElementById(pageId).classList.add("active");
}

/* Chart */
let weights = JSON.parse(localStorage.getItem("weights")) || [];
const ctx = document.getElementById("weightChart").getContext("2d");
const chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: weights.map((_, i) => `Entry ${i + 1}`),
        datasets: [{
            label: "Weight Progress",
            data: weights,
            borderColor: "#2563eb",
            borderWidth: 3,
            fill: false
        }]
    }
});

function addWeight() {
    const weight = document.getElementById("weightInput").value;
    weights.push(weight);
    localStorage.setItem("weights", JSON.stringify(weights));
    location.reload();
}

/* AI Meal Planner (UAE-based) */
function generateMealPlan() {
    const meals = [
        "Talbina with Dates",
        "Grilled Chicken with Salad",
        "Paneer Wrap",
        "Lentil Soup with Brown Bread",
        "Sprout Bhel with Paneer",
        "Oats with Milk and Banana"
    ];
    document.getElementById("mealResults").innerHTML =
        meals.map(m => `<div class="card">${m}</div>`).join("");
}

/* AI Workout */
function generateWorkout() {
    const workouts = [
        "Chest & Triceps",
        "Back & Biceps",
        "Leg Day",
        "Cardio & Core",
        "Physiotherapy & Mobility"
    ];
    document.getElementById("workoutResults").innerHTML =
        workouts.map(w => `<div class="card">${w}</div>`).join("");
}

/* Fasting */
function saveFasting() {
    const fast = {
        date: fastDate.value,
        start: fastStart.value,
        end: fastEnd.value
    };
    localStorage.setItem("fast", JSON.stringify(fast));
    alert("Fasting Saved!");
}

/* Prayer Tracker */
const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Tahajjud"];
document.getElementById("prayerList").innerHTML =
    prayers.map(p => `<label><input type="checkbox"> ${p}</label><br>`).join("");

const duas = [
    "Astaghfirullah",
    "SubhanAllahi wa bihamdihi",
    "La ilaha illa anta"
];
document.getElementById("dailyDua").innerText =
    duas[new Date().getDate() % duas.length];

/* BMI */
function calculateBMI() {
    const h = height.value / 100;
    const w = weight.value;
    const bmi = (w / (h * h)).toFixed(2);
    bmiResult.innerText = `BMI: ${bmi}`;
}

/* AI Chatbot */
function chatbot() {
    const input = document.getElementById("chatInput").value.toLowerCase();
    let response = "Stay consistent and trust the process!";
    if (input.includes("diet")) response = "Focus on high-protein meals.";
    if (input.includes("workout")) response = "Train at least 5 days a week.";
    if (input.includes("fasting")) response = "Follow the 14:10 fasting plan.";
    document.getElementById("chatOutput").innerText = response;
}

/* Profile */
function saveProfile() {
    const profile = {
        name: name.value,
        age: age.value,
        target: targetWeight.value
    };
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile Saved!");
}