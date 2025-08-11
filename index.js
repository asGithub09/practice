setTimeout(function () {
    document.getElementById("message").style.display = "none";

    const newMessage = document.createElement("div");
    newMessage.textContent = "Time's up!";
    newMessage.style.color = "red";
    newMessage.style.fontSize = "24px";
    document.body.appendChild(newMessage);
}, 5000);
