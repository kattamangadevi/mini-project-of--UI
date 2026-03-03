function submitForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var msg = document.getElementById("msg");

  if (name === "" || email === "") {
    msg.innerText = "Please fill all fields";
    msg.style.color = "red";
  } else {
    msg.innerText = "Thank you for contacting me!";
    msg.style.color = "green";
  }
}

