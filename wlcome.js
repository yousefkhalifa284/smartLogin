var currentUser = localStorage.getItem("currentUser");
var Name = "";
if(currentUser){
    var username = JSON.parse(currentUser);
    Name = username.name; 
}
document.getElementById("welcomeMessage").innerHTML = "welcome " + Name;

document.querySelector(".logout-btn").addEventListener("click", function(){
    localStorage.removeItem("currentUser");
    window.location.href = "../index.html";
});