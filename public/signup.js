function signup() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.message) {
            msg.style.color = "green";
            msg.textContent = data.message;
        }
    })
    .catch(() => {
        msg.textContent = "Server error";
    });
}

document.getElementById("signupBtn").addEventListener("click", signup);