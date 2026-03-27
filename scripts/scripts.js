/****** YOUR NAME: 
kibria Alam
******/

/****** create variables ******/

let currentModel = "XYZ";
let rentalDays = 0;


/****** helper function ******/

function updateCost() {
    const costElement = document.getElementById("calculated-cost");
    let pricePerDay = 0;

    if (currentModel === "XYZ") {
        pricePerDay = 100;
    } else {
        pricePerDay = 213;
    }

    let total = rentalDays * pricePerDay;
    costElement.textContent = total.toFixed(2);
}


/****** model button logic ******/

const modelBtn = document.getElementById("model-button");

function switchModel() {
    const modelDisplay = document.getElementById("model-text");

    if (currentModel === "XYZ") {
        currentModel = "CPRG";
        modelDisplay.textContent = "Model CPRG";
    } else {
        currentModel = "XYZ";
        modelDisplay.textContent = "Model XYZ";
    }

    updateCost();
}

modelBtn.addEventListener("click", switchModel);


/****** duration button logic ******/

const durationBtn = document.getElementById("duration-button");

function updateDuration() {
    const durationDisplay = document.getElementById("duration-text");
    let input = prompt("Enter number of days:");

    if (input !== null && input !== "" && !isNaN(input)) {
        rentalDays = parseInt(input);
        durationDisplay.textContent = rentalDays;
        updateCost();
    }
}

durationBtn.addEventListener("click", updateDuration);