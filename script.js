// Get elements
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");
const bmiValue = document.getElementById("bmi-value");
const bmiCategory = document.getElementById("bmi-category");
const bmiInterpretation = document.getElementById("bmi-interpretation");

// Calculate BMI
document.getElementById("calculate-btn").addEventListener("click", function () {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);
    const age = parseInt(ageInput.value);
    const gender = genderInput.value;

    if (!weight || !height || !age) {
        alert("Please fill in all fields!");
        return;
    }

    // Convert height to meters if using metric units
    const heightM = height / 100;

    // Calculate BMI
    const bmi = (weight / (heightM * heightM)).toFixed(2);
    bmiValue.textContent = bmi;

    // Categorize BMI
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal weight";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obesity";

    bmiCategory.textContent = `Category: ${category}`;

    // Interpretation based on age and gender
    let interpretation = "";
    if (age < 18) {
        interpretation = "Your BMI may not be a clear indicator of health since you're still growing.";
    } else if (age >= 18 && age <= 30) {
        interpretation = "This is your adult BMI. Keep a balanced diet and exercise.";
    } else {
        interpretation = "For older adults, other health indicators are also important. Consult a healthcare provider for more detailed advice.";
    }

    if (gender === "female") {
        interpretation += " Women may have different BMI interpretations, especially during pregnancy.";
    } else {
        interpretation += " Men typically have a higher muscle mass, which might affect BMI interpretation.";
    }

    bmiInterpretation.textContent = interpretation;
});
