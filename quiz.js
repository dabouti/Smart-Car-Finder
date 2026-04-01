const start = document.getElementById("start");
const content = document.getElementById("content");
const question1 = document.getElementById("question1");
const question2 = document.getElementById("question2");
const question3 = document.getElementById("question3");
const question4 = document.getElementById("question4");
const question5 = document.getElementById("question5");
const recommendation = document.getElementById("recommendation");
const q1option = question1.querySelectorAll(".option");
const q2option = question2.querySelectorAll(".option");
const q3option = question3.querySelectorAll(".option");
const q4option = question4.querySelectorAll(".option");
const q5option = question5.querySelectorAll(".option");
const next = document.querySelectorAll(".next");
const finish = document.querySelector(".finish");
let selectedPrice = "";
const type = {
    sedan: 0,
    suv: 0,
    minivan: 0,
    sports: 0
}

const fuel = {
    gas: 0,
    hybrid: 0,
    electric: 0,
}

const scoreMap = {
    question1: {
        "Daily Commute": { sedan: 2 },
        "Off-Road": { suv: 3 },
        "Family Trips": { suv: 1, minivan: 2 },
        "Sport": { sports: 3 }
    },
    question3: {
        "Gas": { gas: 3 },
        "Hybrid": { hybrid: 3 },
        "Electric": { electric: 3 },
        "No Preference": {}
    },
    question4: {
        "Under 20 miles": { electric: 2, hybrid: 1 },
        "20 - 50 miles": { hybrid: 2, electric: 1 },
        "50 - 100 miles": { hybrid: 2, gas: 1 },
        "100+ miles": { gas: 3 }
    },
    question5: {
        "Myself": { sedan: 2, sports: 1 },
        "2": { sedan: 1, sports: 1 },
        "3-4": { suv: 2, sedan: 1 },
        "5+": { minivan: 3, suv: 1 }
    },
}

const recommendations = {
    sedan: {
        gas: { "Under 20k": "Used Honda Civic", "20k - 30k": "Toyota Camry", "30k - 50k": "Honda Accord", "Above 50k": "BMW 5 Series" },
        hybrid: { "Under 20k": "Used Toyota Prius", "20k - 30k": "Toyota Prius", "30k - 50k": "Toyota Camry Hybrid", "Above 50k": "Lexus ES Hybrid" },
        electric: { "Under 20k": "Used Nissan Leaf", "20k - 30k": "Chevy Bolt", "30k - 50k": "Tesla Model 3", "Above 50k": "Tesla Model S" }
    },
    suv: {
        gas: { "Under 20k": "Used Ford Escape", "20k - 30k": "Honda CR-V", "30k - 50k": "Ford Explorer", "Above 50k": "Land Cruiser" },
        hybrid: { "Under 20k": "Used Toyota RAV4 Hybrid", "20k - 30k": "Toyota RAV4 Hybrid", "30k - 50k": "Ford Explorer Hybrid", "Above 50k": "Lexus RX Hybrid" },
        electric: { "Under 20k": "Used Chevy Bolt EUV", "20k - 30k": "Chevy Bolt EUV", "30k - 50k": "Tesla Model Y", "Above 50k": "Rivian R1S" }
    },
    minivan: {
        gas: { "Under 20k": "Used Dodge Grand Caravan", "20k - 30k": "Used Kia Carnival", "30k - 50k": "Honda Odyssey", "Above 50k": "Toyota Sienna" },
        hybrid: { "Under 20k": "Used Toyota Sienna", "20k - 30k": "Used Toyota Sienna", "30k - 50k": "Toyota Sienna", "Above 50k": "Toyota Sienna" },
        electric: { "Under 20k": "Not Available", "20k - 30k": "Not Available", "30k - 50k": "Not Available", "Above 50k": "Mercedes-Benz EQV" }
    },
    sports: {
        gas: { "Under 20k": "Used Mazda MX-5", "20k - 30k": "Ford Mustang", "30k - 50k": "Dodge Charger", "Above 50k": "Chevrolet Corvette" },
        hybrid: { "Under 20k": "Not Available", "20k - 30k": "Not Available", "30k - 50k": "Not Available", "Above 50k": "Chevrolet Corvette E-Ray" },
        electric: { "Under 20k": "Not Available", "20k - 30k": "Not Available", "30k - 50k": " Hyundai Ioniq 5 N", "Above 50k": "Porsche Taycan" }
    }
}


function scoreCounter(scores) {
    for (const [k, v] of Object.entries(scores)) {
        if (k in type) {
            type[k] += v;
        }
        if (k in fuel) {
            fuel[k] += v;
        }
    }
}


q1option.forEach(function (option) {
    option.addEventListener("click", function (e) {
        q1option.forEach(function (o) {
            o.classList.remove("selected");
        })
        e.target.classList.add("selected");
    })
})
q2option.forEach(function (option) {
    option.addEventListener("click", function (e) {
        q2option.forEach(function (o) {
            o.classList.remove("selected");
        })
        e.target.classList.add("selected");
    })
})
q3option.forEach(function (option) {
    option.addEventListener("click", function (e) {
        q3option.forEach(function (o) {
            o.classList.remove("selected");
        })
        e.target.classList.add("selected");
    })
})
q4option.forEach(function (option) {
    option.addEventListener("click", function (e) {
        q4option.forEach(function (o) {
            o.classList.remove("selected");
        })
        e.target.classList.add("selected");
    })
})
q5option.forEach(function (option) {
    option.addEventListener("click", function (e) {
        q5option.forEach(function (o) {
            o.classList.remove("selected");
        })
        e.target.classList.add("selected");
    })
})

start.addEventListener("click", function (e) {
    content.style.display = "none";
    question1.style.display = "block";
})
next[0].addEventListener("click", function (e) {
    const selected = question1.querySelector(".option.selected")
    if (selected) {
        const selectedHtml = selected.textContent;
        scoreCounter(scoreMap["question1"][selectedHtml]);
        question1.style.display = "none";
        question2.style.display = "block";
    }
})
next[1].addEventListener("click", function (e) {
    const selected = question2.querySelector(".option.selected")
    if (selected) {
        selectedPrice = selected.textContent;
        question2.style.display = "none";
        question3.style.display = "block";
    }
})
next[2].addEventListener("click", function (e) {
    const selected = question3.querySelector(".option.selected")
    if (selected) {
        const selectedHtml = selected.textContent;
        scoreCounter(scoreMap["question3"][selectedHtml]);
        question3.style.display = "none";
        question4.style.display = "block";
    }
})
next[3].addEventListener("click", function (e) {
    const selected = question4.querySelector(".option.selected")
    if (selected) {
        const selectedHtml = selected.textContent;
        scoreCounter(scoreMap["question4"][selectedHtml]);
        question4.style.display = "none";
        question5.style.display = "block";
    }
})
finish.addEventListener("click", function (e) {
    const selected = question5.querySelector(".option.selected")
    if (selected) {
        const selectedHtml = selected.textContent;
        scoreCounter(scoreMap["question5"][selectedHtml]);
        question5.style.display = "none";
        recommendation.style.display = "block"
        let max = 0;
        let winningType = "";
        let winningFuel = "";
        for (const k of Object.keys(type)){
            if (type[k] > max){
                max = type[k];
                winningType = k;
            }
        }
        max = 0;
        for (const k of Object.keys(fuel)){
            if (fuel[k] > max){
                max = fuel[k];
                winningFuel = k;
            }
        }
        const car = recommendations[winningType][winningFuel][selectedPrice];
        recommendation.innerHTML = `<h1>We recommend you:<h1><p>${car}</p>`;
    }
})