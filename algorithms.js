const quiz = document.querySelector("#algorithm-quiz");
const result = document.querySelector("#quiz-result");
const answers = ["b", "a", "c", "b", "a"];

quiz.addEventListener("submit", (event) => {
    event.preventDefault();

    const score = answers.reduce((total, answer, index) => {
        const selected = quiz.querySelector(`input[name="q${index + 1}"]:checked`);
        return total + Number(selected.value === answer);
    }, 0);

    result.textContent = `Správně: ${score} z ${answers.length}. ${
        score === answers.length
            ? "Výborně, zvládli jste všechny otázky!"
            : score >= 3
                ? "Dobrá práce! Zkuste si projít otázky, které vám nevyšly."
                : "Zkuste si znovu projít přehled a test zopakovat."
    }`;
    result.hidden = false;
});

quiz.addEventListener("reset", () => {
    result.hidden = true;
    result.textContent = "";
});
