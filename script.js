$(function() {
  checkAndUpdatePetInfoInHtml();

  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.sleep-button').click(clickedSleepButton);

  // before() inserts a new heading before the pet message.
  // This identifies who is speaking to the player.
  $('.pet-message').before('<strong>Chimp says:</strong>');
});

// Initial pet information
var pet_info = {
  name: "Chimp",
  weight: 30,
  happiness: 50
};

// Feed the chimp
function clickedTreatButton() {
  pet_info.happiness += 5;
  pet_info.weight += 2;
  $('.pet-message').text("Yummy! More bananas please!");
  checkAndUpdatePetInfoInHtml();
  console.info("Chimp received a banana!", pet_info);
}

// Play with the chimp
function clickedPlayButton() {
  pet_info.happiness += 10;
  pet_info.weight -= 1;
  $('.pet-message').text("That was fun!");
  checkAndUpdatePetInfoInHtml();

  console.table([pet_info]);
}

// Exercise the chimp
function clickedExerciseButton() {
  pet_info.happiness -= 5;
  pet_info.weight -= 2;
  $('.pet-message').text("I'm tired now!");
  checkAndUpdatePetInfoInHtml();

  if (pet_info.happiness <= 30) {
    console.warn("Warning: Chimp happiness is low!");
  }

  if (pet_info.happiness === 0) {
    console.error("Error: Chimp happiness reached zero!");
  }
}

// Let the chimp rest
function clickedSleepButton() {
  pet_info.happiness += 15;
  $('.pet-message').text("Goodnight! Zzz...");
  checkAndUpdatePetInfoInHtml();

  console.group("Chimp Sleep Report");
  console.log("Weight:", pet_info.weight);
  console.log("Happiness:", pet_info.happiness);
  console.groupEnd();

  console.log("%cChimp is sleeping!",
    "color: green; font-size: 18px; font-weight: bold;");
}

// Validate and update pet information
function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

// Keep values within valid limits
function checkWeightAndHappinessBeforeUpdating() {
  if (pet_info.weight < 0) {
    pet_info.weight = 0;
  }

  if (pet_info.happiness < 0) {
    pet_info.happiness = 0;
  }

  if (pet_info.happiness > 100) {
    pet_info.happiness = 100;
  }
}

// Display current pet information
function updatePetInfoInHtml() {
  $('.name').text(pet_info.name);
  $('.weight').text(pet_info.weight);
  $('.happiness').text(pet_info.happiness);

  // width() changes the width of the happiness bar.
  // The percentage represents the chimp's current happiness.
  $('.happiness-bar').width(pet_info.happiness + '%');
}

// Project 3: Browser error demonstrations

// Request a nonexistent image
function testNetworkError() {
  var image = new Image();
  image.src = "images/missing-chimp.jpg";
}

// Intentionally trigger a TypeError
function testTypeError() {
  var missingPet = null;
  console.log(missingPet.name);
}

// Intentionally cause a performance violation
document.querySelector(".exercise-button")
  .addEventListener("click", function() {
    var start = performance.now();
    while (performance.now() - start < 300) {
      // Intentionally delay execution for 300ms
    }
  });
  // Project 4: Load JSON data
document.querySelector('#load-data').addEventListener('click', async () => {
  const output = document.querySelector('#data-output');

  try {
    const response = await fetch('data.json');
    const data = await response.json();
    output.textContent = data.message;
  } catch (error) {
    output.textContent = 'Sorry, the data could not be loaded.';
  }
});