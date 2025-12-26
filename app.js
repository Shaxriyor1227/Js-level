function checkGrade() {
  let score = document.getElementById("score").value;
  let result = document.getElementById("result");

  if (score >= 90) {
    result.textContent = "A baho";
  } else if (score >= 75) {
    result.textContent = "B baho";
  } else if (score >= 60) {
    result.textContent = "C baho";
  } else if (score >= 0) {
    result.textContent = "Fail";
  } else {
    result.textContent = "Noto‘g‘ri ball";
  }
}
