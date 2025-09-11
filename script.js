// script.js

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {

  greeting.textContent = "Good morning! Welcome to my profile.";

} else if (hour < 18) {

  greeting.textContent = "Good afternoon! Thanks for visiting.";

} else {

  greeting.textContent = "Good evening! Glad you're here.";

}