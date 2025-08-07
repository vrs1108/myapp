
let person = prompt("Please enter your name", "Harry Potter");

if (person != null) {
  document.getElementsByClassName("demo")[1].innerText =
  "Hello " + person + "! How are you today?";
}