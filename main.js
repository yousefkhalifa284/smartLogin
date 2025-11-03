

var nameSignup = document.getElementById("nameSignup");
var emailSignup = document.getElementById("emailSignup");
var passwordSignup = document.getElementById("passwordSignup");
var signBtn = document.getElementById("signBtn");
alertSignup = document.getElementById("alertSignup");
success = document.getElementById("success");

var users = [];

    if (localStorage.getItem("users")) {
      users = JSON.parse(localStorage.getItem("users"));
    }



signBtn.addEventListener("click", function () {
  if (nameSignup.value === "" || emailSignup.value === "" || passwordSignup.value === "") {
    alertSignup.innerHTML = "All inputs are required";
    alertSignup.style.display = "block";
    success.style.display = "none";
    return;
  }

  var emailExist = users.some(function(user) {
  return user.email === emailSignup.value;
});
if (emailExist) {
    alertSignup.innerHTML = "email already exists";
    alertSignup.style.display = "block";
    success.style.display = "none";
    return;
  }
    alertSignup.style.display = "none";
    var user = {
      name: nameSignup.value,
      email: emailSignup.value,
      password: passwordSignup.value,
    };


    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    success.style.display = "block";
  }

);






