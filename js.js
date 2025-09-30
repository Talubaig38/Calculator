  document.getElementById("box1").addEventListener("click", function() {
  document.getElementById("disabled").value += "1";
 });
 document.getElementById("box2").addEventListener("click", function() {
  document.getElementById("disabled").value += "2";
 });
 document.getElementById("box3").addEventListener("click", function() {
  document.getElementById("disabled").value += "3";
 });
 document.getElementById("box4").addEventListener("click", function() {
  document.getElementById("disabled").value += "4";
 });
 document.getElementById("box5").addEventListener("click", function() {
  document.getElementById("disabled").value += "5";
 });
 document.getElementById("box6").addEventListener("click", function() {
  document.getElementById("disabled").value += "6";
 });
 document.getElementById("box7").addEventListener("click", function() {
  document.getElementById("disabled").value += "7";
 });
 document.getElementById("box8").addEventListener("click", function() {
  document.getElementById("disabled").value += "8";
 });
 document.getElementById("box9").addEventListener("click", function() {
  document.getElementById("disabled").value += "9";
 });
 document.getElementById("box0").addEventListener("click", function() {
  document.getElementById("disabled").value += "0";
 });
 document.getElementById("box00").addEventListener("click", function() {
  document.getElementById("disabled").value += "00";
 });
 document.getElementById("boxadd").addEventListener("click", function() {
  document.getElementById("disabled").value += "+";
 });
 document.getElementById("boxsub").addEventListener("click", function() {
  document.getElementById("disabled").value += "-";
 });
 document.getElementById("boxmulti").addEventListener("click", function() {
  document.getElementById("disabled").value += "*";
 });
 document.getElementById("boxdivid").addEventListener("click", function() {
  document.getElementById("disabled").value += "/";
 });
 document.getElementById("boxdot").addEventListener("click", function() {
  document.getElementById("disabled").value += ".";
 });
 document.getElementById("boxper").addEventListener("click", function() {
  document.getElementById("disabled").value += "%";
 });
 document.getElementById("boxclear").addEventListener("click", function() {
  document.getElementById("disabled").value = "";
 });



 let disabled = document.getElementById("disabled");
 document.getElementById("boxequal").addEventListener("click", function() {
  result = eval(disabled.value);
  disabled.value = result;
})

document.getElementById("backsapace").addEventListener("click", function() {
  let inputField = document.getElementById("disabled");
  inputField.value = inputField.value.slice(0, -1); 
});