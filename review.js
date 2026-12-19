for (const form of document.querySelectorAll(".quiz")) {
  const feedback = form.querySelector(".feedback");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = new FormData(form).get("answer");
    feedback.hidden = false;
    if (selected === null) {
      feedback.dataset.result = "retry";
      feedback.textContent = "請先選一個答案。";
      return;
    }
    const correct = selected === form.dataset.correct;
    feedback.dataset.result = correct ? "correct" : "retry";
    feedback.textContent = correct
      ? "答對了！" + form.dataset.explanation
      : "再試一次。先讀上方的重點，找找題目裡的線索。";
  });
  form.addEventListener("reset", () => {
    feedback.hidden = true;
    feedback.textContent = "";
    delete feedback.dataset.result;
  });
}
