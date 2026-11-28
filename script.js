function toggleNav() {
  var links = document.getElementById("navLinks");
  if (links.style.display === "block") {
    links.style.display = "none";
  } else {
    links.style.display = "block";
  }
}

var darkModeOn = false;

function toggleDarkMode() {
  if (darkModeOn === false) {
    document.body.style.backgroundColor = "#1b1e24";
    document.body.style.color = "#e8e8e8";
    document.getElementById("themeToggle").innerHTML = "Light Mode";
    darkModeOn = true;
  } else {
    document.body.style.backgroundColor = "";
    document.body.style.color = "";
    document.getElementById("themeToggle").innerHTML = "Dark Mode";
    darkModeOn = false;
  }
}

function showCurrentDate() {
  var today = new Date();
  var day = today.getDate();
  var month = today.getMonth() + 1;
  var year = today.getFullYear();
  document.getElementById("current-date").innerHTML = month + "/" + day + "/" + year;
}

function showFooterYear() {
  var today = new Date();
  document.getElementById("footer-year").innerHTML = today.getFullYear();
}

function toggleFAQ(bodyId) {
  var body = document.getElementById(bodyId);
  if (body.style.display === "block") {
    body.style.display = "none";
  } else {
    body.style.display = "block";
  }
}

function validateContactForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var subject = document.getElementById("subject").value;
  var message = document.getElementById("message").value;

  if (name === "") {
    alert("Please enter your name.");
    return false;
  }

  if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (subject === "") {
    alert("Please choose a subject.");
    return false;
  }

  if (message === "") {
    alert("Please enter a message.");
    return false;
  }

  document.getElementById("form-result").innerHTML =
    "<strong>Thanks, " + name + "!</strong> Your message has been received.<br>" +
    "Subject: " + subject + " - " + message.length + " characters written.";
  document.getElementById("form-result").style.display = "block";

  alert("Message submitted successfully. We will reply to " + email + " soon.");

  return false;
}

function updateCharCount() {
  var message = document.getElementById("message").value;
  document.getElementById("char-count").innerHTML = message.length + " characters";
}

function estimateCost() {
  var type = document.getElementById("project-type").value;
  var hours = Number(document.getElementById("project-hours").value);

  if (hours <= 0 || isNaN(hours)) {
    document.getElementById("calc-output").innerHTML = "Please enter a valid number of hours.";
    return;
  }

  var hourlyRate = 25;
  var multiplier;

  if (type === "landing") {
    multiplier = 1;
  } else if (type === "portfolio") {
    multiplier = 1.2;
  } else if (type === "ecommerce") {
    multiplier = 1.6;
  } else {
    multiplier = 2;
  }

  var total = hours * hourlyRate * multiplier;
  document.getElementById("calc-output").innerHTML = "Estimated cost: SAR " + total.toFixed(2);
}
