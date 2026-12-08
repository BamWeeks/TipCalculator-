const mealInput = prompt("Enter the meal cost:");
const tipInput = prompt("Enter the tip percent:");

const mealCost = Number(mealInput);
const tipPercent = Number(tipInput);

if (
    mealInput === null || tipInput === null ||
    mealInput.trim() === "" || tipInput.trim() === "" ||
    !Number.isFinite(mealCost) || !Number.isFinite(tipPercent) ||
    mealCost < 0 || tipPercent < 0
) {
    alert("Please enter valid numbers.");
} else {
    const tipAmount = mealCost * (tipPercent / 100);
    const totalCost = mealCost + tipAmount;

    alert(
        "Meal cost: $" + mealCost.toFixed(2) +
        "\nTip percent: " + tipPercent + "%" +
        "\nTip amount: $" + tipAmount.toFixed(2) +
        "\nTotal cost: $" + totalCost.toFixed(2)
    );
}