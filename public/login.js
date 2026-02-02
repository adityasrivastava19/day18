function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.token) {
            msg.style.color = "green";
            msg.textContent = "Login successful";

            // Store token (for protected routes later)
            localStorage.setItem("authToken", data.token);

            console.log("Token:", data.token);
             window.location.href = "me.html";
        } else {
            msg.textContent = data.message;
        }
    })
    .catch(() => {
        msg.textContent = "Server error";
    });
}
document.getElementById("loginBtn").addEventListener("click", login);

