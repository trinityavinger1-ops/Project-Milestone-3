function submitQuiz() {
  const QUIZ_SECONDS = 10 * 60
  let score = 0;
  let q1 =document.getElementById("q1"). value;
  if (answer1.toLowerCase() === "HyperText Markup Language") {
    score++;
  }

let q2= document.getElementById("q2").value.toLowerCase();
  if (q2 === "Dave Raggett") {
    score++;
  }

let q3 = document.querySelector("input [name="q3"]:checked");
  if answer3 && answer3.value ==== "A")
  {
    score++;
  }

let q4 = document.querySelector("input [name="q4"]:checked");
  if answer3 && answer3.value ==== " B ")
  {
    score++;
  }

let q5 = document.querySelector("input [name="q5"]:checked");
  if answer5 && answer5.value ==== " A ")
  {
    score++;
  }

let q6 = document.querySelector("input [name="q6"]:checked");
  if answer6 && answer6.value ==== " CSS " & " JavaScript ")
  {
    score++;
  }

 let q7= document.getElementById("q7").value.toLowerCase();
  if (q7 === " Structure ") {
    score++;
  }

  let q8= document.getElementById("q8").value.toLowerCase();
  if (q8 === " Appearance") {
    score++;
  }

let q9 = document.querySelector("input [name="q9"]:checked");
  if answer9 && answer9.value ==== "html" & "head" & " body" )
  {
    score++;
  }  
  
let q10= document.getElementById("q10").value.toLowerCase();
  if (q10=== " Interactivity") {
    score++;
  }
  
  document.getElementById("results").innerHTML = <h3>Your Score:
  ${score} /10 </h3>;
}


let secondsLeft = 600;
let timer = setInterval(function () {

    let minutes = Math.floor(secondsLeft / 60);
    let seconds = secondsLeft % 60;

    document.getElementById("timer").textContent =
        `Time Remaining: ${minutes}:${seconds
            .toString()
            .padStart(2, "0")}`;
    secondsLeft--;
    if (secondsLeft < 0) {
        clearInterval(timer);
        submitQuiz();
    }

}, 1000);
