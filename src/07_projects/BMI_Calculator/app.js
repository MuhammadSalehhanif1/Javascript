const form = document.querySelector("form");
const resultDiv = document.querySelector("#Result");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Page ko reload hone se rokne ke liye

  const heightInput = document.querySelector("#height").value;
  const weightInput = document.querySelector("#weight").value;

  const height = parseFloat(heightInput);
  const weight = parseFloat(weightInput);

  // Check karein ke user ne sahi numbers dale hain ya nahi
  if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
    resultDiv.innerHTML = "<p style='color: red;'>Please enter valid height and weight!</p>";
    return;
  }

  // Height ko cm se meters mein convert karein aur BMI nikalein
  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

  // BMI ke hisab se category decide karein
  let category = "";
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Normal weight";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  // Final result screen par show karein
  resultDiv.innerHTML = `
    <h3>Your BMI is: ${bmi}</h3>
    <p>Category: <strong>${category}</strong></p>
  `;
});
