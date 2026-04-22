
// then in here we are defining the array of car makes and the array of car objects. Each car object has a name, type, make, and image property. We also have variables to keep track of the current car, the number of correct guesses, and the total number of guesses.
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];
// this array contains 6 cars, you need to add 2 more to meet the requirement of 8 cars total
const carsArray = [
    { name: "Beetle", type: "Classic", make: "VW", image: "image/mycar .jpg" },
    { name: "3 Series", type: "Sedan", make: "BMW", image: "image/mycar .jpg" },
    { name: "E-Class", type: "Luxury", make: "Benz", image: "image/mycar .jpg" },
    { name: "A4", type: "Compact", make: "Audi", image: "image/mycar .jpg" },
    { name: "Mustang", type: "Muscle", make: "Ford", image: "image/mycar .jpg" },
    { name: "Corolla", type: "Sedan", make: "Toyota", image: "image/mycar .jpg" },

    
    { name: "Golf GTI", type: "Hatchback", make: "VW", image: "image/mycar .jpg" },
    { name: "M4", type: "Sports", make: "BMW", image: "image/mycar .jpg" }
];
// this block of code is responsible for initializing the game when the DOM content is loaded. It populates the dropdown with car makes, selects a random car to display, shows the car image, enables the guess button, and sets up the click event listener for the guess button. It also initializes the correct and total guess counters.
let currentCar = null;
let correctCount = 0;
let totalCount = 0;

document.addEventListener("DOMContentLoaded", function () {

    const makeSelect = document.getElementById("make-list");

    // Populate dropdown
    carMakes.forEach(make => {
        const option = document.createElement("option");
        option.value = make;
        option.textContent = make;
        makeSelect.appendChild(option);
    });

    //this code Shows the  first random car
    selectRandomCar();

    
    const carImg = document.getElementById("car-img");
    carImg.classList.remove("hidden");

    // this code enables the guess button and removes the disabled class, allowing the user to make their first guess.
    const guessBtn = document.getElementById("guess-btn");
    guessBtn.disabled = false;
    guessBtn.classList.remove("disabled");

    // this code adds an event listener to the guess button, which calls the handleGuess function when clicked. The handleGuess function checks if the user's guess is correct, updates the counters, and loads the next random car.
    guessBtn.addEventListener("click", handleGuess);

    //here we are initializing the correct and total guess counters to 0 and updating the display to show these initial values.
    document.getElementById("correct").textContent = correctCount;
    document.getElementById("total").textContent = totalCount;
});
// this function selects a random car from the carsArray and updates the displayed car name, type, and image accordingly. It uses Math.random() to generate a random index to select a car from the array.
function selectRandomCar() {
    const randomIndex = Math.floor(Math.random() * carsArray.length);
    currentCar = carsArray[randomIndex];

    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;
    document.getElementById("car-img").src = currentCar.image;
}

function handleGuess() {

    const guessBtn = document.getElementById("guess-btn");
    guessBtn.disabled = true;
    guessBtn.classList.add("disabled");

    const selectedMake = document.getElementById("make-list").value;

    if (selectedMake === currentCar.make) {
        correctCount++;
    }

    totalCount++;

    document.getElementById("correct").textContent = correctCount;
    document.getElementById("total").textContent = totalCount;

    // Load next car
    selectRandomCar();

    // Enable button again
    guessBtn.disabled = false;
    guessBtn.classList.remove("disabled");
}
