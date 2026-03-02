document.addEventListener("DOMContentLoaded", function () {

  var form = document.getElementById("myForm");

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    var validName = validateName();
    var validEmail = validateEmail();
    var validPassword = validatePassword();
    var validMobile = validateMobile();

    if (validName && validEmail && validPassword && validMobile) {
      document.getElementById("successMsg").style.display = "block";
      form.reset();
      clearBorders();
    }

  });

});


function validateName() {
  var name = document.getElementById("name");
  var error = document.getElementById("nameError");

  if (name.value.trim() === "") {
    name.classList.add("error-border");
    error.style.display = "block";
    return false;
  } else {
    name.classList.remove("error-border");
    name.classList.add("success-border");
    error.style.display = "none";
    return true;
  }
}


function validateEmail() {
  var email = document.getElementById("email");
  var error = document.getElementById("emailError");

  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(email.value.trim())) {
    email.classList.add("error-border");
    error.style.display = "block";
    return false;
  } else {
    email.classList.remove("error-border");
    email.classList.add("success-border");
    error.style.display = "none";
    return true;
  }
}


function validatePassword() {
  var password = document.getElementById("password");
  var error = document.getElementById("passwordError");

  if (password.value.length < 6) {
    password.classList.add("error-border");
    error.style.display = "block";
    return false;
  } else {
    password.classList.remove("error-border");
    password.classList.add("success-border");
    error.style.display = "none";
    return true;
  }
}


function validateMobile() {
  var mobile = document.getElementById("mobile");
  var error = document.getElementById("mobileError");

  var pattern = /^[0-9]{10}$/;

  if (!pattern.test(mobile.value.trim())) {
    mobile.classList.add("error-border");
    error.style.display = "block";
    return false;
  } else {
    mobile.classList.remove("error-border");
    mobile.classList.add("success-border");
    error.style.display = "none";
    return true;
  }
}


function clearBorders() {
  var inputs = document.querySelectorAll("input");
  inputs.forEach(function (input) {
    input.classList.remove("error-border");
    input.classList.remove("success-border");
  });
}