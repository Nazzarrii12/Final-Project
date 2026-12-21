/* === arrays === */
const slides = [
  {
    src: "images/gym.avif",
    caption: "Slide 1 of 3"
  },
  {
    src: "images/gym1.jpg",
    caption: "Slide 2 of 3"
  },
  {
    src: "images/gym-floor.jpg",
    caption: "Slide 3 of 3"
  }
];

const workouts = [
  { name: "5x5 Barbell Back Squats + 3x10 Walking Lunges", category: "strength" },
  { name: "4x8 Dumbbell Bench Press + 3x12 Bent-Over Rows", category: "strength" },
  { name: "20-Minute EMOM: Kettlebell Swings & Burpees", category: "cardio" },
  { name: "6x30s Sprint Intervals + 60s Active Recovery", category: "cardio" },
  { name: "15-Min Hip Mobility Flow & Thoracic Rotations", category: "mobility" },
  { name: "Foam Roll Quads, Calves & Upper Back (12 Minutes)", category: "mobility" }
];

const calendarEvents = {
  2: "6:00 PM – Foundations of Strength",
  5: "7:30 AM – Peak HIIT Conditioning",
  9: "6:30 PM – Small-Group Kettlebells",
  12: "10:00 AM – Saturday Community Circuit",
  16: "6:00 PM – Mobility & Recovery Lab",
  19: "9:00 AM – Open Lifting Clinic",
  23: "5:30 PM – Holiday Burnout HIIT"
};

function getPlanPrice(planKey) {
  switch (planKey) {
    case "basic":
      return "Selected: Basic Plan ($39/month)";
    case "student":
      return "Selected: Student Plan ($29/month with valid ID)";
    case "premium":
      return "Selected: Premium Plan ($69/month, classes & sauna)";
    case "family":
      return "Selected: Family Plan ($99/month, up to 4 members)";
    default:
      return "";
  }
}

/* === registration Form validation === */
const regForm = document.getElementById("registration-form");

if (regForm) {
  const planSelect = document.getElementById("membership-type");
  const planNote = document.getElementById("plan-price-note");
  const errorBox = document.getElementById("form-errors");
  const successBox = document.getElementById("form-success");

  planSelect.addEventListener("change", () => {
    planNote.textContent = getPlanPrice(planSelect.value);
  });

  regForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = [];

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const ageInput = document.getElementById("age");
    const startDateInput = document.getElementById("start-date");
    const goalsInput = document.getElementById("fitness-goals");
    const termsCheckbox = document.getElementById("terms");
    const selectedTime = document.querySelector('input[name="workoutTime"]:checked');

    // Clear past error styling
    const allFields = [nameInput, emailInput, phoneInput, ageInput, planSelect, startDateInput, goalsInput];
    for (let i = 0; i < allFields.length; i++) {
      allFields[i].classList.remove("invalid");
    }

    if (nameInput.value.trim().length < 2) {
      errors.push("Please enter your full name");
      nameInput.classList.add("invalid");
    }

    if (!emailInput.checkValidity()) {
      errors.push("Please enter a valid email address (example@example.com).");
      emailInput.classList.add("invalid");
    }

    const digitsOnly = phoneInput.value.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      errors.push("Please enter a valid phone number.");
      phoneInput.classList.add("invalid");
}

    const ageRaw = ageInput.value.trim();
    const ageNum = Number(ageRaw);
    if (ageRaw === "" || Number.isNaN(ageNum)) {
      errors.push("Age must be a valid number.");
      ageInput.classList.add("invalid");
    } else if (ageNum < 16 || ageNum > 99) {
      errors.push("Age must be between 16 and 99.");
      ageInput.classList.add("invalid");
    }

    if (planSelect.value === "") {
      errors.push("Please select a membership type.");
      planSelect.classList.add("invalid");
    }

    if (startDateInput.value === "") {
      errors.push("Please choose a preferred start date.");
      startDateInput.classList.add("invalid");
    }

    if (goalsInput.value.trim().length < 10) {
      errors.push("Please describe your fitness goals in at least 10 words");
      goalsInput.classList.add("invalid");
    }

    if (!selectedTime) {
      errors.push("Please choose a preferred workout time.");
    }

    if (!termsCheckbox.checked) {
      errors.push("You must agree to the Terms & Conditions.");
    }

    // show errors or confirmation message
    if (errors.length > 0) {
      successBox.hidden = true;
      errorBox.hidden = false;
      errorBox.innerHTML = "";
      const list = document.createElement("ul");
      for (let i = 0; i < errors.length; i++) {
        const item = document.createElement("li");
        item.textContent = errors[i];
        list.appendChild(item);
      }
      errorBox.appendChild(list);
    } else {
      errorBox.hidden = true;
      successBox.hidden = false;
      successBox.textContent = `Welcome to Anchor Fitness, ${nameInput.value.trim()}! Your ${planSelect.value} membership request has been sent.`;
      regForm.reset();
      planNote.textContent = "";
    }
  });
}

/* === Carousel, Workout Generator and Calendar === */
const carouselImg = document.getElementById("carousel-img");

if (carouselImg) {
  let currentSlideIndex = 0;
  const captionEl = document.getElementById("carousel-caption");
  const prevSlideBtn = document.getElementById("prev-slide-btn");
  const nextSlideBtn = document.getElementById("next-slide-btn");

  const workoutDisplay = document.getElementById("current-workout");
  const filterSelect = document.getElementById("exercise-filter");
  const generateWorkoutBtn = document.getElementById("generate-workout-btn");
  const clearWorkoutBtn = document.getElementById("clear-workout-btn");

  function renderSlide(index) {
    const slide = slides[index];
    carouselImg.src = slide.src;
    carouselImg.alt = slide.alt;
    captionEl.textContent = slide.caption;
  }

  function pickWorkout(category) {
    const pool = category === "all"
      ? workouts
      : workouts.filter((w) => w.category === category);
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex].name;
  }

  // Carousel controls
  nextSlideBtn.addEventListener("click", () => {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    renderSlide(currentSlideIndex);
  });

  prevSlideBtn.addEventListener("click", () => {
    currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    renderSlide(currentSlideIndex);
  });

  // Workout generator controls
  generateWorkoutBtn.addEventListener("click", () => {
    workoutDisplay.textContent = pickWorkout(filterSelect.value);
  });

  clearWorkoutBtn.addEventListener("click", () => {
    workoutDisplay.textContent = "Press \u201CGenerate Workout\u201D to load today\u2019s session.";
    filterSelect.value = "all";
  });

  // Interactive calendar 
  const calendarGrid = document.getElementById("calendar-grid");
  const calendarDetails = document.getElementById("calendar-details");

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  weekdays.forEach((dayName) => {
    const header = document.createElement("div");
    header.className = "calendar-weekday";
    header.textContent = dayName;
    calendarGrid.appendChild(header);
  });

  for (let i = 0; i < 2; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-empty";
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-day";
    cell.textContent = day;

    if (calendarEvents[day]) {
      cell.classList.add("has-event");
    }

    cell.addEventListener("click", () => {
      const prevSelected = calendarGrid.querySelector(".selected-day");
      if (prevSelected) {
        prevSelected.classList.remove("selected-day");
      }
      cell.classList.add("selected-day");
      const dayOfWeek = new Date(2026, 11, day).getDay();
      let hours = "5:30 AM – 10:00 PM";
      if (dayOfWeek === 6) hours = "7:00 AM – 8:00 PM";
      if (dayOfWeek === 0) hours = "8:00 AM – 6:00 PM";

      calendarDetails.textContent = calendarEvents[day]
        ? `December ${day}: ${calendarEvents[day]} (Open ${hours})`
        : `December ${day}: Open Gym (${hours})`;
      });

    calendarGrid.appendChild(cell);
  }
}