function changeUnit() {
    let unit = document.getElementById("unit").value;

    if (unit === "feet") {
        document.getElementById("feetSection").style.display = "block";
        document.getElementById("inchesSection").style.display = "none";
    }
    else {
        document.getElementById("feetSection").style.display = "none";
        document.getElementById("inchesSection").style.display = "block";
    }
}

function calculateBMI() {

    let weight = parseFloat(document.getElementById("weight").value);
    let unit = document.getElementById("unit").value;
    let totalInches;

    if (unit === "feet") {
        let feet = parseFloat(document.getElementById("feet").value);
        let inches = parseFloat(document.getElementById("inches").value);

        totalInches = (feet * 12) + inches;
    }
    else {
        totalInches = parseFloat(document.getElementById("totalInches").value);
    }

    let heightMeters = totalInches * 0.0254;
    let bmi = weight / (heightMeters * heightMeters);

    let category = "";

    if (bmi < 18.5)
        category = "Underweight";
    else if (bmi < 25)
        category = "Normal Weight";
    else if (bmi < 30)
        category = "Overweight";
    else
        category = "Obese";

    document.getElementById("result").innerHTML =
        `BMI = ${bmi.toFixed(2)}<br>${category}`;
}