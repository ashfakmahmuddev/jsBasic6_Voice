let results = document.getElementById("results");
let age = document.getElementById("age");
let submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", () => {
  console.log();
  if (age.value >= 18) {
    results.removeAttribute("hidden")
    results.innerHTML = "You Can Play The Game..!";
    results.style.color = "green";
    age.value = "";
    let utterance = new SpeechSynthesisUtterance("You Can Play The Game..!");
    speechSynthesis.speak(utterance);
  } else {
    results.removeAttribute("hidden")
    results.innerHTML = "You Are Child. Wait For 18..!";
    results.style.color = "red";
    age.value = "";
    let utterance = new SpeechSynthesisUtterance("You Are Child. Wait For 18..!");
    speechSynthesis.speak(utterance);
  }
});
