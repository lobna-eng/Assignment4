// localStorage.clear()
var currentIndex;
var formInput = document.querySelectorAll("form");
var signUp = document.getElementById("signUp");
var signIn = document.getElementById("logIn");
var logInBtn = document.getElementById("logInBtn");
var signUpBtn = document.getElementById("signUpBtn");
var logOutBtn = document.getElementById("logOutBtn");
var signUpPage = document.getElementById("signUpPage");
var loginPage = document.getElementById("loginPage");
var welcomePage = document.getElementById("welcomePage");
var logAndSignPage = document.getElementById("logAndSign");
var exampleInputEmail2 = document.getElementById("exampleInputEmail2");
var exampleInputEmail = document.getElementById("exampleInputEmail");
var exampleInputName = document.getElementById("exampleInputName");
var exampleInputPassword2 = document.getElementById("exampleInputPassword2");
var exampleInputPassword = document.getElementById("exampleInputPassword");
var userList = [];
if (localStorage.getItem("users")) {
  userList = JSON.parse(localStorage.getItem("users"));
}
for (var i = 0; i < formInput.length; i++) {
  formInput[i].addEventListener("submit", function (e) {
    e.preventDefault();
  });
}
function userLogin() {
  var user = {
    email: exampleInputEmail2.value,
    password: exampleInputPassword2.value,
  };
  if (exampleInputEmail2.value == "" || exampleInputPassword2.value == "") {
    document.getElementById("NotEmpty2").classList.remove("d-none");
    document.querySelector("#nonExist").classList.add("d-none");
    return;
  }
  var exist = false;
  for (var i = 0; i < userList.length; i++) {
    if (
      user.email == userList[i].email &&
      user.password == userList[i].password
    ) {
      exist = true;
      currentIndex = i;
      break;
    }
  }

  if (exist) {
    console.log("Login successful");
    document.getElementById("nonExist").classList.add("d-none");
    welcomePage.classList.remove("d-none");
    signUpPage.classList.add("d-none");
    loginPage.classList.add("d-none");
    logAndSignPage.classList.add("d-none");
    document.getElementById("userName").textContent =
      userList[currentIndex].name;
    clearInputs();
  } else {
    document.getElementById("nonExist").classList.remove("d-none");
    document.getElementById("NotEmpty2").classList.add("d-none");
  }
}

function newUserSignUp() {
  var user = {
    name: exampleInputName.value,
    email: exampleInputEmail.value,
    password: exampleInputPassword.value,
  };
  if (
    exampleInputName.value == "" ||
    exampleInputEmail.value == "" ||
    exampleInputPassword.value == ""
  ) {
    document.getElementById("NotEmpty").classList.remove("d-none");

    document.querySelector("#Notsuccess").classList.add("d-none");
    document.getElementById("success").classList.add("d-none");
    return;
  }
  var exist = false;
  for (var i = 0; i < userList.length; i++) {
    if (user.email == userList[i].email) {
      exist = true;
      break;
    }
  }
  if (exist) {
    document.getElementById("NotEmpty").classList.add("d-none");
    document.querySelector("#Notsuccess").classList.remove("d-none");
    document.getElementById("success").classList.add("d-none");
  } else {
    document.getElementById("success").classList.remove("d-none");
    document.querySelector("#Notsuccess").classList.add("d-none");
    document.getElementById("NotEmpty").classList.add("d-none");
    userList.push(user);
    localStorage.setItem("users", JSON.stringify(userList));
    console.log(userList);
    clearInputs();
  }
}
logInBtn.addEventListener("click", function (e) {
  userLogin();
});

signUpBtn.addEventListener("click", function (e) {
  newUserSignUp();
});

function clearInputs() {
  exampleInputEmail2.value = null;
  exampleInputEmail.value = null;
  exampleInputPassword2.value = null;
  exampleInputPassword.value = null;
  exampleInputName.value = null;
}

signUp.addEventListener("click", function (e) {
  clearInputs();
  loginPage.classList.add("d-none");
  signUpPage.classList.remove("d-none");
  welcomePage.classList.add("d-none");
  document.getElementById("nonExist").classList.add("d-none");
  document.getElementById("Notsuccess").classList.add("d-none");
  document.getElementById("success").classList.add("d-none");
  document.getElementById("NotEmpty").classList.add("d-none");
});
signIn.addEventListener("click", function (e) {
  loginPage.classList.remove("d-none");
  signUpPage.classList.add("d-none");
  welcomePage.classList.add("d-none");
  document.getElementById("nonExist").classList.add("d-none");
  document.getElementById("NotEmpty2").classList.add("d-none");
});
logOutBtn.addEventListener("click", function (e) {
  welcomePage.classList.add("d-none");
  signUpPage.classList.add("d-none");
  loginPage.classList.remove("d-none");
  logAndSignPage.classList.remove("d-none");
});
