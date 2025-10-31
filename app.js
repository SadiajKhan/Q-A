var firebaseConfig = {
  apiKey: "AIzaSyBr2fukSO08-UIVGAk8rWzImzTyT8064cM",
  authDomain: "quiz-app-827bc.firebaseapp.com",
  projectId: "quiz-app-827bc",
  storageBucket: "quiz-app-827bc.firebasestorage.app",
  messagingSenderId: "202111179783",
  appId: "1:202111179783:web:cff6a09d9a71bd8cd81ea2",
  measurementId: "G-N873F5FNJ3"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);

// Sign In 
function signup() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  console.log(name, email, password);

  firebase
    .auth()
    .createUserWithEmailAndPassword(email, password)
    .then(function (response) {
      console.log(response);

      var user_uid = response.user.uid;

      var user_obj = {
        user_name: name,
      };

      //   data save on database

      firebase
        .database()
        .ref("manage_users/" + user_uid)
        .set(user_obj);

      setTimeout(function () {
        window.location.href = "./login.html";
      }, 3000);
    })
    .catch(function (error) {
      console.log(error);
    });
}

// Login

function login() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  firebase
    .auth()
    .signInWithEmailAndPassword(email, password)
    .then(function (response) {
      console.log(response);

      var user_uid = response.user.uid;

      firebase
        .database()
        .ref("manage_users/" + user_uid)
        .on("child_added", function (data) {
          console.log(data.val());
          localStorage.setItem("username", data.val());
        });

      setTimeout(function () {
        window.location.href = "home.html";
      }, 3000);
    })
    .catch(function (err) {
      console.log(err);
    });
}
login();






// Questions

var questions = [
  {
    question: "Qno:01 HTML Stands for ? ",
    option1: "Hyper Text Markup Language",
    option2: "Hyper Tech Markup Language",
    option3: "Hyper Touch Markup Language",
    corrAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Qno:02 CSS Stands for ? ",
    option1: "Cascoding Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets",
  },
  {
    question: "Qno:03 Which tag is used for most large heading ? ",
    option1: "<h6>",
    option2: "<h2>",
    option3: "<h1>",
    corrAnswer: "<h1>",
  },
  {
    question: "Qno:04 Which tag is used to make element unique ? ",
    option1: "id",
    option2: "class  ",
    option3: "label",
    corrAnswer: "id",
  },
  {
    question: "Qno:05 Any element assigned with id, can be get in css ? ",
    option1: "by # tag",
    option2: "by @ tag",
    option3: "by & tag",
    corrAnswer: "by # tag",
  },
  {
    question: "Qno:06 CSS can be used with ______ methods ? ",
    option1: "8",
    option2: "3",
    option3: "4",
    corrAnswer: "3",
  },
  {
    question: "Qno:07 In JS variable types are ____________ ? ",
    option1: "6",
    option2: "3",
    option3: "8",
    corrAnswer: "8",
  },
  {
    question: "Qno:08 In array we can use key name and value ? ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
  {
    question: "Qno:09 toFixed() is used to define length of decimal ? ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "True",
  },
  {
    question: "Qno:10 push() method is used to add element in the start of array ? ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
];

// Functionality

var quesElement = document.getElementById("question");
var option1 = document.getElementById("option1");
var option2 = document.getElementById("option2");
var option3 = document.getElementById("option3");
var  nextBtn = document.getElementById("button");
var index = 0;
var score = 0;
var minutes = 1;
var seconds = 59;

function timer() {
  var pElement = document.getElementById("time");
  pElement.innerHTML = minutes + ":" + seconds;
  seconds--;
  if (seconds < 0) {
    minutes--;
    seconds = 59;
    if (minutes < 0) {
      minutes = 1;
      seconds = 59;
    }
    nextQuestion();
  }
}
timer();
  setInterval(timer, 100);
function nextQuestion() {
  var allInputs = document.getElementsByTagName("input");
  minutes = 1;
  seconds = 59;
  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      allInputs[i].checked = false;
      var userSelectedValue = allInputs[i].value;

      var selectedOption = questions[index - 1]["option" + userSelectedValue];

      var correctAnswer = questions[index - 1]["corrAnswer"];

      if (correctAnswer === selectedOption) {
        score++;
      }
      console.log(selectedOption);
    }
    nextBtn.disabled = true;
  };

if (index > questions.length - 1) {
    var percent = (score / questions.length) * 100;
  var icon = "success";
  var message = "Excellent!";
  
  if (percent < 70 && percent >= 40) {
      icon = "warning";
      message = "Average!";
  } else if (percent < 40) {
    icon = "error";
    message = "Fail!";
  }
  
  Swal.fire({
    title: message,
    text: "Score: " + score + "/" + questions.length +
          " (" + percent.toFixed(0) + "%)",
    icon: icon,
    confirmButtonText: "OK"
});

} else {
   quesElement.innerText = questions[index].question;
  option1.innerText = questions[index].option1;
  option2.innerText = questions[index].option2;
  option3.innerText = questions[index].option3;
  index++;
};
}

nextQuestion();

function trigger() {
  nextBtn.disabled = false;
}