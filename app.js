"use strict";
const form = document.getElementById("grade-form");
const resultElement = document.getElementById("result");
function formatNumber(value) {
    return Number.isInteger(value) ? value.toString() : value.toFixed(2);
}
function calculateRequiredExam(sum) {
    const required = (14 - sum) * 2;
    return Number(required.toFixed(2));
}
function showResult(message, status = "default") {
    if (!resultElement)
        return;
    resultElement.textContent = message;
    resultElement.className = `result ${status}`;
}
function validateGrade(value) {
    return !Number.isNaN(value) && value >= 0 && value <= 10;
}
if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const bim1Input = document.getElementById("bim1");
        const bim2Input = document.getElementById("bim2");
        if (!bim1Input || !bim2Input)
            return;
        const bim1 = Number(bim1Input.value);
        const bim2 = Number(bim2Input.value);
        if (!validateGrade(bim1) || !validateGrade(bim2)) {
            showResult("Por favor ingresa valores numéricos entre 0 y 10 para ambos bimestres.", "warning");
            return;
        }
        const total = Number((bim1 + bim2).toFixed(2));
        if (total >= 14) {
            showResult(`Aprobado. Suma: ${formatNumber(total)} / 20. ¡Felicidades!`, "approved");
            return;
        }
        if (total < 9) {
            showResult(`Reprobado. Suma: ${formatNumber(total)} / 20. No qualifies para supletorio.`, "warning");
            return;
        }
        const requiredExam = calculateRequiredExam(total);
        if (requiredExam > 20) {
            showResult(`Necesitas ${formatNumber(requiredExam)} / 20 en supletorio. Suma actual: ${formatNumber(total)} / 20. Es muy difícil aprobar.`, "warning");
            return;
        }
        showResult(`Suma actual: ${formatNumber(total)} / 20. Necesitas mínimo ${formatNumber(requiredExam)} / 20 en el supletorio para aprobar.`, "warning");
    });
}
