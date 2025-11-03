
var emailLogin = document.getElementById("emailLogin");
var passwordLogni = document.getElementById("passwordLogni");
var loginBtn = document.getElementById("loginBtn");
var alertLogin = document.getElementById("alertLogin");


console.log(emailLogin);


alertLogin.style.display = "none";
loginBtn.addEventListener("click", function(){
var email = emailLogin.value;
var password = passwordLogni.value;
if(email === "" || password === ""){
    alertLogin.innerHTML = "All inputs are required";
    alertLogin.style.display = "block";
    return;
}

if (localStorage.getItem("users")) {
      users = JSON.parse(localStorage.getItem("users"));
    }
var userExist = users.find(function(user){
    return user.email === email && user.password === password;
});



if(userExist){
    alertLogin.style.display = "block";
    alertLogin.style.color = "green";
    alertLogin.innerHTML = "success";
    localStorage.setItem("currentUser", JSON.stringify(userExist));
    window.location.href = "pages/welcome.html";

}
else{
  alertLogin.style.display = "block";
    alertLogin.style.color = "red";
    alertLogin.innerHTML = "incorrect email or password";
}

});


