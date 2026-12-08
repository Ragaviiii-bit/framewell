// ===== MEMBER 1: subscribe form validation =====
var subForm = document.getElementById("subForm");
var emailEl = document.getElementById("email");
var subMsg  = document.getElementById("subMsg");

subForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var value = emailEl.value.trim();
  var valid = /^\S+@\S+\.\S+$/.test(value);
  if (valid) {
    subMsg.textContent = "Subscribed. Check your inbox for your 10% code.";
    subMsg.className = "msg ok";
    emailEl.value = "";
  } else {
    subMsg.textContent = "Enter a valid email address, like you@example.com.";
    subMsg.className = "msg err";
    emailEl.focus();
  }
});