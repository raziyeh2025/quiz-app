const btnStart = document.getElementById("btn-start");
const btnNext = document.getElementById("btn-next");
const divMain = document.getElementById("div-main");
const divQues = document.getElementById("div-ques");
const divRes = document.getElementById("div-result");
const divOption = document.getElementById("div-options");
const timer = document.getElementById("timer");
const spanScore = document.getElementById("score");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");
const apiURL = "https://opentdb.com/api.php?amount=10&category=17";
var questions = [];
var index = 0;
var score = 0;
var myTimer;
function StartTimer() {
  var time = -1;
  myTimer = setInterval(() => {
    time++;
    var h =
      Math.trunc(time / 60) < 10
        ? "0" + Math.trunc(time / 60)
        : Math.trunc(time / 60) + "";
    var m = time % 60 < 10 ? "0" + (time % 60) : (time % 60) + "";
    timer.textContent = "Time: " + h + ":" + m;
  }, 1000);
}
async function LoadQuestion() {
  try {
    questions = [];
    divRes.textContent = "Please wait ...";
    const response = await fetch(apiURL);
    const data = await response.json();
    divRes.textContent = "";
    data.results.forEach((element) => {
      var newQuestion = {
        question: element.question,
        answer: element.correct_answer,
        options: [
          element.incorrect_answers[0],
          element.incorrect_answers[1],
          element.incorrect_answers[2],
          element.correct_answer,
        ],
      };
      questions.push(newQuestion);
    });
    divOption.style.visibility = "visible";
    NextQuestion();
  } catch (error) {}
}
function NextQuestion() {
  if (index == 10) {
    Finish();
    return;
  }
  try {
    options = document.querySelectorAll(".option");
    for (let i = 0; i < 4; i++) {
      options[i].checked = false;
    }
    divQues.innerText = index + 1 + "-" + questions[index].question;
    var rand = Math.trunc(100 * Math.random()) % 4;
    option1.textContent = questions[index].options[rand];
    option2.textContent = questions[index].options[(rand + 1) % 4];
    option3.textContent = questions[index].options[(rand + 2) % 4];
    option4.textContent = questions[index].options[(rand + 3) % 4];
    index++;
  } catch (error) {}
}

btnStart.addEventListener("click", () => {
  time = -1;
  index = 0;
  score = 0;
  spanScore.textContent = "Your Score: " + score;
  btnStart.disabled = true;
  btnNext.disabled = false;
  LoadQuestion();
  StartTimer();
});
btnNext.addEventListener("click", () => {
  CheckAnswer();
  NextQuestion();
});
function Finish() {
  divRes.textContent = "Your Score is " + score;
  btnNext.disabled = true;
  btnStart.disabled = false;
  btnStart.textContent = "Restart";
  clearInterval(myTimer);
}
function CheckAnswer() {
  options = document.querySelectorAll(".option");
  console.log(options.length);
  for (let i = 0; i < 4; i++) {
    options[i].parentElement.classList.remove("correct");
    options[i].parentElement.classList.remove("incorrect");
    let ans;
    if (options[i].checked) {
      ans = options[i].nextElementSibling.textContent;
      if (ans == questions[index - 1].answer) {
        score++;
        options[i].parentElement.classList.add("correct");
      } else {
        options[i].parentElement.classList.add("incorrect");
      }
    }
  }
  spanScore.textContent = "Your Score: " + score;
}
